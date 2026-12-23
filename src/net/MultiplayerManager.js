import { Peer } from 'peerjs';

const ROOM_PREFIX = 'alpine-surf-room-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 4;
const JOIN_TIMEOUT_MS = 12000;
const SEND_INTERVAL_MS = 48; // ~20 Hz
const RELAY_MIN_INTERVAL_MS = 35; // safeguard against flooding
const VALID_STAGES = new Set([2, 3, 4]);

const PEER_CONFIG = {
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
    ],
  },
};

function generateRoomCode() {
  let out = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return out;
}

function normalizeRoomCode(code) {
  return String(code ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, CODE_LENGTH);
}

function sanitizeStageCount(n, fallback = 3) {
  const num = Number(n);
  return VALID_STAGES.has(num) ? num : fallback;
}

function sanitizeName(name) {
  const trimmed = String(name ?? '').trim().slice(0, 18);
  return trimmed || 'RIDER';
}

function sanitizeRider(rider) {
  return rider === 'skier' ? 'skier' : 'snowboard';
}

function sanitizeColor(color) {
  const str = String(color ?? '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(str)) return str;
  if (/^#[0-9a-fA-F]{3}$/.test(str)) return str;
  return '#38e8ff';
}

function num(v, fallback = 0) {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function sanitizeSnapshot(s, fallbackPlayer) {
  return {
    x: num(s?.x),
    y: num(s?.y),
    z: num(s?.z),
    vx: num(s?.vx),
    vy: num(s?.vy),
    vz: num(s?.vz),
    yaw: num(s?.yaw),
    railYaw: num(s?.railYaw),
    state: typeof s?.state === 'string' ? s.state : 'RIDING',
    carveLean: num(s?.carveLean),
    tuckAmount: num(s?.tuckAmount),
    flipAngle: num(s?.flipAngle),
    isGrabbing: Boolean(s?.isGrabbing),
    rider: sanitizeRider(s?.rider ?? fallbackPlayer?.rider),
    color: sanitizeColor(s?.color ?? fallbackPlayer?.color),
    name: sanitizeName(s?.name ?? fallbackPlayer?.name),
    crashed: Boolean(s?.crashed),
    progress: Math.max(0, Math.min(1, num(s?.progress, fallbackPlayer?.progress ?? 0))),
    distance: Math.max(0, num(s?.distance, fallbackPlayer?.distance ?? 0)),
    finished: Boolean(s?.finished ?? fallbackPlayer?.finished),
    finishTimeMs:
      s?.finishTimeMs != null && Number.isFinite(Number(s.finishTimeMs))
        ? Math.max(0, Math.round(Number(s.finishTimeMs)))
        : fallbackPlayer?.finishTimeMs ?? null,
  };
}

function clonePlayer(p) {
  return {
    id: p.id,
    name: p.name,
    rider: p.rider,
    color: p.color,
    isHost: Boolean(p.isHost),
    finished: Boolean(p.finished),
    finishTimeMs: p.finishTimeMs ?? null,
    progress: num(p.progress, 0),
    distance: num(p.distance, 0),
  };
}

/**
 * Zero-backend PeerJS WebRTC room manager (star topology: host relays lobby & ~20 Hz state).
 * Supports optional callbacks: onItemEvent(fromId, payload), onItemHit(fromId, payload).
 */
export class MultiplayerManager {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;

    this.roomCode = null;
    this.isHost = false;
    this.inRoom = false;
    this.selfId = null;
    this.players = new Map();
    this.totalStages = 3;

    this.seed = null;
    this.racing = false;

    this.peer = null;
    this.connections = new Map(); // host: peerId -> DataConnection
    this.hostConn = null; // guest: DataConnection to host

    this._localProfile = { name: 'RIDER', rider: 'snowboard', color: '#38e8ff' };
    this._lastSendMs = 0;
    this._lastRelayMs = new Map();
    this._joinTimer = null;
    this._leaving = false;
  }

  _emitStatus(text, isError = false) {
    this.callbacks.onStatus?.(text, Boolean(isError));
  }

  _getPlayersArray() {
    return Array.from(this.players.values(), clonePlayer);
  }

  _getMeta() {
    return {
      roomCode: this.roomCode,
      isHost: this.isHost,
      totalStages: this.totalStages,
      seed: this.seed,
      racing: this.racing,
    };
  }

  _emitLobby() {
    this.callbacks.onLobbyUpdate?.(this._getPlayersArray(), this._getMeta());
  }

  _broadcast(msg, excludeId = null) {
    if (!this.isHost) return;
    for (const [peerId, conn] of this.connections) {
      if (excludeId && peerId === excludeId) continue;
      if (conn && conn.open) {
        try {
          conn.send(msg);
        } catch {
          // Ignore transient send failures on closing channels
        }
      }
    }
  }

  _broadcastLobby() {
    if (!this.isHost) return;
    this._broadcast({
      type: 'lobby',
      players: this._getPlayersArray(),
      meta: this._getMeta(),
    });
  }

  _sendToHost(msg) {
    if (this.hostConn && this.hostConn.open) {
      try {
        this.hostConn.send(msg);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }

  _makePlayer(id, profile, isHost = false) {
    return {
      id,
      name: sanitizeName(profile?.name),
      rider: sanitizeRider(profile?.rider),
      color: sanitizeColor(profile?.color),
      isHost: Boolean(isHost),
      finished: false,
      finishTimeMs: null,
      progress: 0,
      distance: 0,
    };
  }

  /**
   * Host a new WebRTC room. Generates a 4-char code and retries once if taken.
   */
  async hostRoom({ name, rider, color, totalStages = 3 } = {}) {
    this.leave();

    this._localProfile = {
      name: sanitizeName(name),
      rider: sanitizeRider(rider),
      color: sanitizeColor(color),
    };
    this.totalStages = sanitizeStageCount(totalStages, 3);
    this._emitStatus('Creating room...');

    const tryHost = (attempt) =>
      new Promise((resolve, reject) => {
        const code = generateRoomCode();
        const peerId = `${ROOM_PREFIX}${code}`;
        let settled = false;

        let peer;
        try {
          peer = new Peer(peerId, PEER_CONFIG);
        } catch (err) {
          reject(new Error(`Failed to initialize WebRTC: ${err?.message || err}`));
          return;
        }

        this.peer = peer;

        peer.on('open', (id) => {
          if (settled) return;
          settled = true;

          this.selfId = id;
          this.roomCode = code;
          this.isHost = true;
          this.inRoom = true;
          this.seed = null;
          this.racing = false;

          this.players.clear();
          this.players.set(id, this._makePlayer(id, this._localProfile, true));

          this._attachHostListeners(peer);
          this._emitStatus(`Room ${code} ready`);
          this._emitLobby();
          resolve(code);
        });

        peer.on('error', (err) => {
          if (!settled) {
            settled = true;
            try {
              peer.destroy();
            } catch {
              // noop
            }
            if (this.peer === peer) this.peer = null;

            if (err?.type === 'unavailable-id' && attempt === 0) {
              this._emitStatus('Room code taken, retrying...');
              resolve(tryHost(1));
              return;
            }

            const msg =
              err?.type === 'unavailable-id'
                ? 'Could not reserve a unique room code. Try again.'
                : `Host error: ${err?.message || err?.type || 'WebRTC failed'}`;
            this._emitStatus(msg, true);
            reject(new Error(msg));
            return;
          }

          if (!this._leaving) {
            this._emitStatus(`Network error: ${err?.message || err?.type || 'unknown'}`, true);
          }
        });
      });

    return tryHost(0);
  }

  _attachHostListeners(peer) {
    peer.on('connection', (conn) => {
      if (!this.inRoom || !this.isHost) {
        try {
          conn.close();
        } catch {
          // noop
        }
        return;
      }

      const peerId = conn.peer;
      this.connections.set(peerId, conn);

      conn.on('open', () => {
        // Send current lobby snapshot once channel opens; guest replies with hello
        if (conn.open) {
          try {
            conn.send({
              type: 'lobby',
              players: this._getPlayersArray(),
              meta: this._getMeta(),
            });
          } catch {
            // noop
          }
        }
      });

      conn.on('data', (msg) => {
        this._handleHostData(peerId, conn, msg);
      });

      const handleDisconnect = () => {
        if (this.connections.get(peerId) !== conn) return;
        this.connections.delete(peerId);
        this._lastRelayMs.delete(peerId);

        const existing = this.players.get(peerId);
        if (existing) {
          this.players.delete(peerId);
          this._broadcast({ type: 'player_left', id: peerId, name: existing.name });
          this._broadcastLobby();
          this.callbacks.onPlayerLeft?.(peerId, existing.name);
          this._emitLobby();
        }
      };

      conn.on('close', handleDisconnect);
      conn.on('error', handleDisconnect);
    });

    peer.on('disconnected', () => {
      if (this._leaving || !this.inRoom || peer.destroyed) return;
      this._emitStatus('Signaling disconnected, reconnecting...');
      try {
        peer.reconnect();
      } catch {
        // noop
      }
    });
  }

  _handleHostData(peerId, _conn, msg) {
    if (!msg || typeof msg !== 'object' || !this.inRoom) return;

    switch (msg.type) {
      case 'hello': {
        const player = this._makePlayer(peerId, msg, false);
        this.players.set(peerId, player);
        this._emitStatus(`${player.name} joined room ${this.roomCode}`);
        this._broadcastLobby();
        this._emitLobby();
        break;
      }

      case 'profile': {
        const player = this.players.get(peerId);
        if (!player) return;
        player.name = sanitizeName(msg.name ?? player.name);
        player.rider = sanitizeRider(msg.rider ?? player.rider);
        player.color = sanitizeColor(msg.color ?? player.color);
        this._broadcastLobby();
        this._emitLobby();
        break;
      }

      case 'state': {
        const player = this.players.get(peerId);
        if (!player || !msg.snapshot) return;

        const now = performance.now();
        const prev = this._lastRelayMs.get(peerId) ?? 0;
        if (now - prev < RELAY_MIN_INTERVAL_MS) return;
        this._lastRelayMs.set(peerId, now);

        const clean = sanitizeSnapshot(msg.snapshot, player);
        player.progress = clean.progress;
        player.distance = clean.distance;
        player.name = clean.name;
        player.rider = clean.rider;
        player.color = clean.color;

        this.callbacks.onRemoteState?.(peerId, clean);
        this._broadcast({ type: 'state', id: peerId, snapshot: clean }, peerId);
        break;
      }

      case 'finished': {
        const player = this.players.get(peerId);
        if (!player || player.finished) return;

        const finishTimeMs = Math.max(0, Math.round(num(msg.finishTimeMs, 0)));
        player.finished = true;
        player.finishTimeMs = finishTimeMs;
        player.progress = 1;

        const payload = {
          type: 'finished',
          id: peerId,
          name: player.name,
          color: player.color,
          finishTimeMs,
        };
        this._broadcast(payload);
        this._broadcastLobby();
        this.callbacks.onPlayerFinished?.(peerId, {
          name: player.name,
          color: player.color,
          finishTimeMs,
        });
        this._emitLobby();
        break;
      }

      case 'item_event': {
        const fromId = msg.fromId || peerId;
        const payload = msg.payload ?? null;
        this._broadcast({ type: 'item_event', fromId, payload }, peerId);
        this.callbacks.onItemEvent?.(fromId, payload);
        break;
      }

      case 'item_hit': {
        const fromId = msg.fromId || peerId;
        const payload = msg.payload ?? null;
        const targetId = msg.targetId;
        if (targetId === this.selfId) {
          this.callbacks.onItemHit?.(fromId, payload);
        } else {
          const packet = { type: 'item_hit', fromId, targetId, payload };
          const targetConn = targetId ? this.connections.get(targetId) : null;
          if (targetConn && targetConn.open) {
            try {
              targetConn.send(packet);
            } catch {
              // Ignore transient send failures on closing channels
            }
          } else {
            this._broadcast(packet, peerId);
          }
        }
        break;
      }

      default:
        break;
    }
  }

  /**
   * Join an existing host room by 4-character code with a 12s timeout.
   */
  async joinRoom(code, { name, rider, color } = {}) {
    const normalized = normalizeRoomCode(code);
    if (normalized.length !== CODE_LENGTH) {
      const msg = 'Enter a valid 4-character room code.';
      this._emitStatus(msg, true);
      throw new Error(msg);
    }

    this.leave();

    this._localProfile = {
      name: sanitizeName(name),
      rider: sanitizeRider(rider),
      color: sanitizeColor(color),
    };
    this._emitStatus(`Joining room ${normalized}...`);

    return new Promise((resolve, reject) => {
      let settled = false;
      const fail = (message) => {
        if (settled) return;
        settled = true;
        if (this._joinTimer) {
          clearTimeout(this._joinTimer);
          this._joinTimer = null;
        }
        this._emitStatus(message, true);
        this.leave();
        reject(new Error(message));
      };

      this._joinTimer = setTimeout(() => {
        fail(
          `Timed out connecting to room ${normalized}. Check the code or firewall/NAT settings.`
        );
      }, JOIN_TIMEOUT_MS);

      let peer;
      try {
        peer = new Peer(PEER_CONFIG);
      } catch (err) {
        fail(`Failed to initialize WebRTC: ${err?.message || err}`);
        return;
      }

      this.peer = peer;

      peer.on('open', (id) => {
        if (settled) return;
        this.selfId = id;

        const conn = peer.connect(`${ROOM_PREFIX}${normalized}`, {
          reliable: true,
          serialization: 'json',
        });
        this.hostConn = conn;

        conn.on('open', () => {
          if (settled) return;
          settled = true;
          if (this._joinTimer) {
            clearTimeout(this._joinTimer);
            this._joinTimer = null;
          }

          this.roomCode = normalized;
          this.isHost = false;
          this.inRoom = true;
          this.players.clear();
          this.players.set(id, this._makePlayer(id, this._localProfile, false));

          this._sendToHost({
            type: 'hello',
            name: this._localProfile.name,
            rider: this._localProfile.rider,
            color: this._localProfile.color,
          });

          this._emitStatus(`Connected to room ${normalized}`);
          this._emitLobby();
          resolve(normalized);
        });

        conn.on('data', (msg) => {
          this._handleGuestData(msg);
        });

        conn.on('close', () => {
          if (!settled) {
            fail(`Connection to room ${normalized} was closed before joining.`);
            return;
          }
          if (!this._leaving && this.inRoom) {
            this._emitStatus('Host left the room.', true);
            const onHostLeft = this.callbacks.onHostLeft;
            this.leave();
            onHostLeft?.();
          }
        });

        conn.on('error', (err) => {
          if (!settled) {
            fail(`Could not connect to room ${normalized}: ${err?.message || err?.type || 'NAT error'}`);
            return;
          }
          if (!this._leaving) {
            this._emitStatus(`Connection error: ${err?.message || err?.type || 'unknown'}`, true);
          }
        });
      });

      peer.on('error', (err) => {
        if (!settled) {
          if (err?.type === 'peer-unavailable') {
            fail(`Room ${normalized} not found. Verify the code and confirm the host is online.`);
          } else {
            fail(`Join failed: ${err?.message || err?.type || 'WebRTC error'}`);
          }
          return;
        }
        if (!this._leaving) {
          this._emitStatus(`Network error: ${err?.message || err?.type || 'unknown'}`, true);
        }
      });

      peer.on('disconnected', () => {
        if (this._leaving || !this.inRoom || peer.destroyed) return;
        this._emitStatus('Signaling disconnected, reconnecting...');
        try {
          peer.reconnect();
        } catch {
          // noop
        }
      });
    });
  }

  _handleGuestData(msg) {
    if (!msg || typeof msg !== 'object') return;

    switch (msg.type) {
      case 'lobby': {
        if (Array.isArray(msg.players)) {
          this.players.clear();
          for (const p of msg.players) {
            if (p && p.id) {
              this.players.set(p.id, clonePlayer(p));
            }
          }
        }
        if (msg.meta) {
          if (msg.meta.roomCode) this.roomCode = msg.meta.roomCode;
          if (msg.meta.totalStages != null) {
            this.totalStages = sanitizeStageCount(msg.meta.totalStages, this.totalStages);
          }
          this.seed = msg.meta.seed ?? this.seed;
          this.racing = Boolean(msg.meta.racing);
        }
        this._emitLobby();
        break;
      }

      case 'race_start': {
        this.seed = msg.seed;
        this.totalStages = sanitizeStageCount(msg.totalStages, this.totalStages);
        this.racing = true;
        if (Array.isArray(msg.players)) {
          this.players.clear();
          for (const p of msg.players) {
            if (p && p.id) {
              this.players.set(p.id, clonePlayer(p));
            }
          }
        }
        this.callbacks.onRaceStart?.({
          seed: msg.seed,
          totalStages: this.totalStages,
          startAtMs: msg.startAtMs,
          players: this._getPlayersArray(),
        });
        this._emitLobby();
        break;
      }

      case 'state': {
        if (!msg.id || msg.id === this.selfId || !msg.snapshot) return;
        const player = this.players.get(msg.id);
        const clean = sanitizeSnapshot(msg.snapshot, player);
        if (player) {
          player.progress = clean.progress;
          player.distance = clean.distance;
          player.name = clean.name;
          player.rider = clean.rider;
          player.color = clean.color;
        }
        this.callbacks.onRemoteState?.(msg.id, clean);
        break;
      }

      case 'finished': {
        if (!msg.id) return;
        const player = this.players.get(msg.id);
        const alreadyFinished = Boolean(player?.finished);
        const finishTimeMs = Math.max(0, Math.round(num(msg.finishTimeMs, 0)));
        if (player) {
          player.finished = true;
          player.finishTimeMs = finishTimeMs;
          player.progress = 1;
        }
        if (!alreadyFinished) {
          this.callbacks.onPlayerFinished?.(msg.id, {
            name: msg.name ?? player?.name ?? 'RIDER',
            color: msg.color ?? player?.color ?? '#38e8ff',
            finishTimeMs,
          });
        }
        this._emitLobby();
        break;
      }

      case 'player_left': {
        if (!msg.id) return;
        const existing = this.players.get(msg.id);
        const name = msg.name ?? existing?.name ?? 'RIDER';
        this.players.delete(msg.id);
        this.callbacks.onPlayerLeft?.(msg.id, name);
        this._emitLobby();
        break;
      }

      case 'host_left': {
        if (!this._leaving && this.inRoom) {
          this._emitStatus('Host left the room.', true);
          const onHostLeft = this.callbacks.onHostLeft;
          this.leave();
          onHostLeft?.();
        }
        break;
      }

      case 'item_event': {
        if (msg.fromId && msg.fromId === this.selfId) return;
        this.callbacks.onItemEvent?.(msg.fromId, msg.payload ?? null);
        break;
      }

      case 'item_hit': {
        if (msg.targetId && msg.targetId !== this.selfId) return;
        this.callbacks.onItemHit?.(msg.fromId, msg.payload ?? null);
        break;
      }

      default:
        break;
    }
  }

  /**
   * Update local player profile and broadcast to room.
   */
  setLocalProfile({ name, rider, color } = {}) {
    this._localProfile = {
      name: sanitizeName(name ?? this._localProfile.name),
      rider: sanitizeRider(rider ?? this._localProfile.rider),
      color: sanitizeColor(color ?? this._localProfile.color),
    };

    if (!this.inRoom) return;

    const self = this.players.get(this.selfId);
    if (self) {
      self.name = this._localProfile.name;
      self.rider = this._localProfile.rider;
      self.color = this._localProfile.color;
    }

    if (this.isHost) {
      this._broadcastLobby();
      this._emitLobby();
    } else {
      this._sendToHost({
        type: 'profile',
        name: this._localProfile.name,
        rider: this._localProfile.rider,
        color: this._localProfile.color,
      });
    }
  }

  /**
   * Host sets race stage count (2 | 3 | 4) and broadcasts lobby.
   */
  setTotalStages(n) {
    if (!this.inRoom || !this.isHost) return;
    this.totalStages = sanitizeStageCount(n, this.totalStages);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host triggers a synchronized race start with shared seed & 3.4s countdown.
   */
  startRace() {
    if (!this.inRoom || !this.isHost) return;

    const seed = Math.floor(Math.random() * 1000000);
    const startAtMs = Date.now() + 3400;
    this.seed = seed;
    this.racing = true;

    for (const p of this.players.values()) {
      p.finished = false;
      p.finishTimeMs = null;
      p.progress = 0;
      p.distance = 0;
    }

    const players = this._getPlayersArray();
    this._broadcast({
      type: 'race_start',
      seed,
      totalStages: this.totalStages,
      startAtMs,
      players,
    });
    this._broadcastLobby();

    this._emitLobby();
    this.callbacks.onRaceStart?.({
      seed,
      totalStages: this.totalStages,
      startAtMs,
      players,
    });
  }

  /**
   * Send local rider state snapshot, internally throttled to ~20 Hz.
   */
  sendState(snapshot) {
    if (!this.inRoom || !snapshot) return;

    const now = performance.now();
    if (now - this._lastSendMs < SEND_INTERVAL_MS) return;
    this._lastSendMs = now;

    const self = this.players.get(this.selfId);
    const clean = sanitizeSnapshot(snapshot, self ?? this._localProfile);
    if (self) {
      self.progress = clean.progress;
      self.distance = clean.distance;
      self.name = clean.name;
      self.rider = clean.rider;
      self.color = clean.color;
    }

    const packet = { type: 'state', id: this.selfId, snapshot: clean };
    if (this.isHost) {
      this._broadcast(packet);
    } else {
      this._sendToHost(packet);
    }
  }

  /**
   * Report local player finish time, broadcast to room, and update local lobby/podium.
   */
  sendFinished(finishTimeMs) {
    if (!this.inRoom) return;

    const timeMs = Math.max(0, Math.round(num(finishTimeMs, 0)));
    const self = this.players.get(this.selfId);
    if (self && self.finished) return;

    if (self) {
      self.finished = true;
      self.finishTimeMs = timeMs;
      self.progress = 1;
    }

    const name = self?.name ?? this._localProfile.name;
    const color = self?.color ?? this._localProfile.color;

    if (this.isHost) {
      this._broadcast({ type: 'finished', id: this.selfId, name, color, finishTimeMs: timeMs });
      this._broadcastLobby();
    } else {
      this._sendToHost({ type: 'finished', finishTimeMs: timeMs });
    }

    this.callbacks.onPlayerFinished?.(this.selfId, { name, color, finishTimeMs: timeMs });
    this._emitLobby();
  }

  /**
   * Broadcast a multiplayer item usage/world event (host broadcasts, guest sends to host).
   */
  sendItemEvent(payload) {
    if (!this.inRoom) return;
    const packet = { type: 'item_event', fromId: this.selfId, payload };
    if (this.isHost) {
      this._broadcast(packet);
    } else {
      this._sendToHost(packet);
    }
  }

  /**
   * Send a targeted item hit notification to another player.
   */
  sendItemHit(targetId, kind, senderName) {
    if (!this.inRoom || !targetId) return;
    const payload = { kind, senderName };
    if (targetId === this.selfId) {
      this.callbacks.onItemHit?.(this.selfId, payload);
      return;
    }
    const packet = {
      type: 'item_hit',
      fromId: this.selfId,
      targetId,
      payload,
    };
    if (this.isHost) {
      const targetConn = this.connections.get(targetId);
      if (targetConn && targetConn.open) {
        try {
          targetConn.send(packet);
        } catch {
          // Ignore transient send failures on closing channels
        }
      } else {
        this._broadcast(packet);
      }
    } else {
      this._sendToHost(packet);
    }
  }

  /**
   * Cleanly close all WebRTC connections, destroy Peer, and reset manager state.
   */
  leave() {
    if (this._leaving) return;
    this._leaving = true;

    if (this._joinTimer) {
      clearTimeout(this._joinTimer);
      this._joinTimer = null;
    }

    if (this.isHost && this.connections.size > 0) {
      this._broadcast({ type: 'host_left' });
    }

    for (const conn of this.connections.values()) {
      try {
        conn.close();
      } catch {
        // noop
      }
    }
    this.connections.clear();

    if (this.hostConn) {
      try {
        this.hostConn.close();
      } catch {
        // noop
      }
      this.hostConn = null;
    }

    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // noop
      }
      this.peer = null;
    }

    this.roomCode = null;
    this.isHost = false;
    this.inRoom = false;
    this.selfId = null;
    this.seed = null;
    this.racing = false;
    this.players.clear();
    this._lastSendMs = 0;
    this._lastRelayMs.clear();
    this._leaving = false;
  }
}
