import { Peer } from 'peerjs';
import { GAUNTLET_CHUNKS } from '../config.js';

const ROOM_PREFIX = 'alpine-surf-room-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 4;
const JOIN_TIMEOUT_MS = 12000;
const SEND_INTERVAL_MS = 40; // ~25 Hz
const BOT_SEND_INTERVAL_MS = 48; // ~20 Hz per bot
const RELAY_MIN_INTERVAL_MS = 28; // safeguard against flooding without dropping 25 Hz jitter
const PING_INTERVAL_MS = 2500;
const MAX_BOTS = 5;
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

function defaultStageChunks(totalStages) {
  const count = sanitizeStageCount(totalStages, 3);
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({ downhill: null, surf: null });
  }
  return arr;
}

function sanitizeChunkSlot(val) {
  if (val === null || val === undefined || val === '' || val === 'random') return null;
  const n = Number(val);
  return Number.isInteger(n) ? Math.max(0, Math.min(64, n)) : null;
}

function sanitizeStageChunks(raw, totalStages) {
  const count = sanitizeStageCount(totalStages, 3);
  const src = Array.isArray(raw) ? raw : [];
  const out = [];
  for (let i = 0; i < count; i++) {
    const entry = src[i];
    out.push({
      downhill: sanitizeChunkSlot(entry?.downhill),
      surf: sanitizeChunkSlot(entry?.surf),
    });
  }
  return out;
}

function shuffleIndices(len) {
  const arr = [];
  for (let i = 0; i < len; i++) arr.push(i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickUniqueFromPool(count, fixedSlots) {
  const counts = new Array(count).fill(0);
  for (const val of fixedSlots) {
    if (val !== null) counts[val % count]++;
  }
  const pool = shuffleIndices(count);
  return fixedSlots.map((val) => {
    if (val !== null) return val % count;
    // Strictly prefer chunks not yet used anywhere in this race (count === 0).
    // If a race ever exceeds the total pool size, pick from the least-used tier.
    let bestCount = Infinity;
    for (let i = 0; i < count; i++) {
      if (counts[i] < bestCount) bestCount = counts[i];
    }
    const choice = pool.find((idx) => counts[idx] === bestCount) ?? 0;
    counts[choice]++;
    return choice;
  });
}

function resolveRaceStageChunks(raw, totalStages) {
  const cfg = sanitizeStageChunks(raw, totalStages);
  const hillCount = Math.max(1, GAUNTLET_CHUNKS.downhill.length);
  const surfCount = Math.max(1, GAUNTLET_CHUNKS.surf.length);

  const hills = pickUniqueFromPool(hillCount, cfg.map((c) => c.downhill));
  const surfs = pickUniqueFromPool(surfCount, cfg.map((c) => c.surf));

  return cfg.map((_, i) => ({
    downhill: hills[i],
    surf: surfs[i],
  }));
}

function sanitizeBotCount(n, fallback = 0) {
  const v = Number(n);
  if (!Number.isFinite(v)) return fallback;
  return Math.max(0, Math.min(MAX_BOTS, Math.round(v)));
}

function sanitizeFinishThemeIdx(idx) {
  if (idx === null || idx === undefined || idx === '' || idx === 'random') return null;
  const v = Number(idx);
  if (!Number.isInteger(v)) return null;
  return v >= 0 && v <= 3 ? v : null;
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
    shielded: Boolean(s?.shielded),
    starActive: Boolean(s?.starActive),
    rocketActive: Boolean(s?.rocketActive),
    boosting: Boolean(s?.boosting),
    spinout: Boolean(s?.spinout),
    isBot: Boolean(s?.isBot ?? fallbackPlayer?.isBot),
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
    isBot: Boolean(p.isBot),
    finished: Boolean(p.finished),
    finishTimeMs: p.finishTimeMs ?? null,
    progress: num(p.progress, 0),
    distance: num(p.distance, 0),
  };
}

/**
 * Zero-backend PeerJS WebRTC room manager (star topology: host relays lobby & ~25 Hz state).
 * Supports optional callbacks: onItemEvent(fromId, payload), onItemHit(fromId, payload, targetId),
 * onItemFeedback(fromId, payload, targetId), onBoxPickup(boxIdx, fromId).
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
    this.botCount = 0;
    this.stageChunks = defaultStageChunks(3);
    this.finishThemeIdx = null;
    this.skiOnly = false;
    this.disableRings = false;
    this.disableItems = false;

    this.seed = null;
    this.racing = false;

    this.rttMs = 0;
    this.clockOffsetMs = 0;
    this._hasClockSync = false;

    this.peer = null;
    this.connections = new Map(); // host: peerId -> DataConnection
    this.hostConn = null; // guest: DataConnection to host

    this._localProfile = { name: 'RIDER', rider: 'snowboard', color: '#38e8ff' };
    this._lastSendMs = 0;
    this._seq = 0;
    this._lastRelayMs = new Map();
    this._lastSeqById = new Map();
    this._botSeqById = new Map();
    this._botLastSendMs = new Map();
    this._pingTimer = null;
    this._joinTimer = null;
    this._leaving = false;
  }

  getPingMs() {
    return Math.round(this.rttMs);
  }

  getSyncedNowMs() {
    return Date.now() + (this.isHost ? 0 : Math.round(this.clockOffsetMs));
  }

  _isStaleSeq(id, seq) {
    if (typeof seq !== 'number' || !Number.isFinite(seq)) return false;
    const prev = this._lastSeqById.get(id);
    if (prev !== undefined && seq <= prev) return true;
    this._lastSeqById.set(id, seq);
    return false;
  }

  _sendPing() {
    if (!this.inRoom || this.isHost) return;
    this._sendToHost({ type: 'ping', t0: Date.now() });
  }

  _startPingLoop() {
    this._stopPingLoop();
    this._sendPing();
    this._pingTimer = setInterval(() => {
      this._sendPing();
    }, PING_INTERVAL_MS);
  }

  _stopPingLoop() {
    if (this._pingTimer) {
      clearInterval(this._pingTimer);
      this._pingTimer = null;
    }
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
      botCount: this.botCount,
      stageChunks: sanitizeStageChunks(this.stageChunks, this.totalStages),
      finishThemeIdx: this.finishThemeIdx,
      skiOnly: Boolean(this.skiOnly),
      disableRings: Boolean(this.disableRings),
      disableItems: Boolean(this.disableItems),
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

  _makePlayer(id, profile, isHost = false, isBot = false) {
    return {
      id,
      name: sanitizeName(profile?.name),
      rider: sanitizeRider(profile?.rider),
      color: sanitizeColor(profile?.color),
      isHost: Boolean(isHost),
      isBot: Boolean(isBot ?? profile?.isBot),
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
    this.stageChunks = defaultStageChunks(this.totalStages);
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
        this._lastSeqById.delete(peerId);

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

      case 'ping': {
        if (_conn && _conn.open) {
          try {
            _conn.send({ type: 'pong', t0: msg.t0, serverNow: Date.now() });
          } catch {
            // Ignore transient send failures on closing channels
          }
        }
        break;
      }

      case 'state': {
        const player = this.players.get(peerId);
        if (!player || !msg.snapshot) return;

        if (this._isStaleSeq(peerId, msg.seq)) return;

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

        const ts = Number.isFinite(msg.ts) ? msg.ts : Date.now();
        this.callbacks.onRemoteState?.(peerId, clean, ts);
        const packet = { type: 'state', id: peerId, snapshot: clean, ts };
        if (typeof msg.seq === 'number' && Number.isFinite(msg.seq)) {
          packet.seq = msg.seq;
        }
        this._broadcast(packet, peerId);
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
        } else if (targetId && this.players.get(targetId)?.isBot) {
          this.callbacks.onItemHit?.(fromId, payload, targetId);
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

      case 'item_feedback': {
        const fromId = msg.fromId || peerId;
        const targetId = msg.targetId ?? null;
        const payload = msg.payload ?? null;
        const packet = { type: 'item_feedback', fromId, targetId, payload };
        if (!targetId) {
          this._broadcast(packet, peerId);
          this.callbacks.onItemFeedback?.(fromId, payload);
        } else if (targetId === this.selfId) {
          this.callbacks.onItemFeedback?.(fromId, payload);
        } else if (this.players.get(targetId)?.isBot) {
          this.callbacks.onItemFeedback?.(fromId, payload, targetId);
        } else {
          const targetConn = this.connections.get(targetId);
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

      case 'box_pickup': {
        const boxIdx = Math.round(num(msg.boxIdx, -1));
        if (boxIdx < 0) return;
        const fromId = msg.fromId || peerId;
        this._broadcast({ type: 'box_pickup', fromId, boxIdx }, peerId);
        this.callbacks.onBoxPickup?.(boxIdx, fromId);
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

          this._startPingLoop();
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
          if (msg.meta.botCount != null) {
            this.botCount = sanitizeBotCount(msg.meta.botCount, this.botCount);
          }
          if (Array.isArray(msg.meta.stageChunks)) {
            this.stageChunks = sanitizeStageChunks(msg.meta.stageChunks, this.totalStages);
          } else {
            this.stageChunks = sanitizeStageChunks(this.stageChunks, this.totalStages);
          }
          if ('finishThemeIdx' in msg.meta) {
            this.finishThemeIdx = sanitizeFinishThemeIdx(msg.meta.finishThemeIdx);
          }
          if ('skiOnly' in msg.meta) {
            this.skiOnly = Boolean(msg.meta.skiOnly);
          }
          if ('disableRings' in msg.meta) {
            this.disableRings = Boolean(msg.meta.disableRings);
          }
          if ('disableItems' in msg.meta) {
            this.disableItems = Boolean(msg.meta.disableItems);
          }
          this.seed = msg.meta.seed ?? this.seed;
          this.racing = Boolean(msg.meta.racing);
        }
        this._emitLobby();
        break;
      }

      case 'pong': {
        const t0 = num(msg.t0, NaN);
        const serverNow = num(msg.serverNow, NaN);
        if (Number.isFinite(t0) && Number.isFinite(serverNow)) {
          const sampleRtt = Math.max(0, Date.now() - t0);
          const sampleOffset = serverNow - (t0 + sampleRtt * 0.5);
          if (!this._hasClockSync) {
            this.rttMs = sampleRtt;
            this.clockOffsetMs = sampleOffset;
            this._hasClockSync = true;
          } else {
            this.rttMs = this.rttMs * 0.7 + sampleRtt * 0.3;
            this.clockOffsetMs = this.clockOffsetMs * 0.7 + sampleOffset * 0.3;
          }
        }
        break;
      }

      case 'race_start': {
        this.seed = msg.seed;
        this.totalStages = sanitizeStageCount(msg.totalStages, this.totalStages);
        if (msg.botCount != null) {
          this.botCount = sanitizeBotCount(msg.botCount, this.botCount);
        }
        const raceStageChunks = Array.isArray(msg.stageChunks)
          ? resolveRaceStageChunks(msg.stageChunks, this.totalStages)
          : resolveRaceStageChunks(this.stageChunks, this.totalStages);
        if ('finishThemeIdx' in msg) {
          this.finishThemeIdx = sanitizeFinishThemeIdx(msg.finishThemeIdx);
        }
        if ('skiOnly' in msg) {
          this.skiOnly = Boolean(msg.skiOnly);
        }
        if ('disableRings' in msg) {
          this.disableRings = Boolean(msg.disableRings);
        }
        if ('disableItems' in msg) {
          this.disableItems = Boolean(msg.disableItems);
        }
        this.racing = true;
        this._lastSeqById.clear();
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
          botCount: this.botCount,
          stageChunks: raceStageChunks,
          finishThemeIdx: this.finishThemeIdx,
          skiOnly: Boolean(this.skiOnly),
          disableRings: Boolean(this.disableRings),
          disableItems: Boolean(this.disableItems),
          startAtMs: msg.startAtMs,
          players: this._getPlayersArray(),
        });
        this._emitLobby();
        break;
      }

      case 'state': {
        if (!msg.id || msg.id === this.selfId || !msg.snapshot) return;
        if (this._isStaleSeq(msg.id, msg.seq)) return;
        const player = this.players.get(msg.id);
        const clean = sanitizeSnapshot(msg.snapshot, player);
        if (player) {
          player.progress = clean.progress;
          player.distance = clean.distance;
          player.name = clean.name;
          player.rider = clean.rider;
          player.color = clean.color;
        }
        const ts = Number.isFinite(msg.ts) ? msg.ts : null;
        this.callbacks.onRemoteState?.(msg.id, clean, ts);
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
        this._lastSeqById.delete(msg.id);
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

      case 'item_feedback': {
        if (msg.targetId && msg.targetId !== this.selfId) return;
        if (msg.fromId && msg.fromId === this.selfId) return;
        this.callbacks.onItemFeedback?.(msg.fromId, msg.payload ?? null);
        break;
      }

      case 'box_pickup': {
        if (msg.fromId && msg.fromId === this.selfId) return;
        const boxIdx = Math.round(num(msg.boxIdx, -1));
        if (boxIdx < 0) return;
        this.callbacks.onBoxPickup?.(boxIdx, msg.fromId);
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
    this.stageChunks = sanitizeStageChunks(this.stageChunks, this.totalStages);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host configures custom hill/surf chunk indices per race stage and broadcasts lobby.
   */
  setStageChunks(chunks) {
    if (!this.inRoom || !this.isHost) return;
    this.stageChunks = sanitizeStageChunks(chunks, this.totalStages);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host sets finish arena theme (null = random by seed, or 0..3) and broadcasts lobby.
   */
  setFinishTheme(idx) {
    if (!this.inRoom || !this.isHost) return;
    this.finishThemeIdx = sanitizeFinishThemeIdx(idx);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host toggles ski-chunks-only race mode (no surf chasms) and broadcasts lobby.
   */
  setSkiOnly(enabled) {
    if (!this.inRoom || !this.isHost) return;
    this.skiOnly = Boolean(enabled);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host toggles boost rings on/off for the race and broadcasts lobby.
   */
  setDisableRings(enabled) {
    if (!this.inRoom || !this.isHost) return;
    this.disableRings = Boolean(enabled);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host toggles item boxes (and items) on/off for the race and broadcasts lobby.
   */
  setDisableItems(enabled) {
    if (!this.inRoom || !this.isHost) return;
    this.disableItems = Boolean(enabled);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host sets AI bot count (0..5) and broadcasts lobby.
   */
  setBotCount(n) {
    if (!this.inRoom || !this.isHost) return;
    this.botCount = sanitizeBotCount(n, this.botCount);
    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host replaces any existing bot entries in `this.players` while preserving human players.
   */
  setBots(botPlayersArray = []) {
    if (!this.inRoom || !this.isHost) return;

    for (const [id, p] of this.players) {
      if (p.isBot) {
        this.players.delete(id);
        this._botLastSendMs.delete(id);
        this._botSeqById.delete(id);
        this._lastSeqById.delete(id);
      }
    }

    for (const bot of botPlayersArray || []) {
      if (!bot || !bot.id) continue;
      if (this.players.has(bot.id) && !this.players.get(bot.id).isBot) continue;
      this.players.set(bot.id, clonePlayer({ ...bot, isHost: false, isBot: true }));
    }

    this._broadcastLobby();
    this._emitLobby();
  }

  /**
   * Host updates a bot's progress/state and broadcasts throttled (~20 Hz per bot) state packets.
   */
  updateBotState(botId, snapshot) {
    if (!this.inRoom || !this.isHost || !botId || !snapshot) return;

    const now = performance.now();
    const prev = this._botLastSendMs.get(botId) ?? 0;
    if (now - prev < BOT_SEND_INTERVAL_MS) return;
    this._botLastSendMs.set(botId, now);

    const bot = this.players.get(botId);
    const clean = sanitizeSnapshot({ ...snapshot, isBot: true }, bot);
    if (bot) {
      bot.progress = clean.progress;
      bot.distance = clean.distance;
      bot.name = clean.name;
      bot.rider = clean.rider;
      bot.color = clean.color;
    }

    const seq = (this._botSeqById.get(botId) ?? 0) + 1;
    this._botSeqById.set(botId, seq);
    const ts = this.getSyncedNowMs();

    this._broadcast({ type: 'state', id: botId, seq, ts, snapshot: clean });
  }

  /**
   * Host marks an AI bot as finished so it appears cleanly on all podiums.
   */
  sendBotFinished(botId, finishTimeMs) {
    if (!this.inRoom || !this.isHost || !botId) return;

    const player = this.players.get(botId);
    if (!player || player.finished) return;

    const timeMs = Math.max(0, Math.round(num(finishTimeMs, 0)));
    player.finished = true;
    player.finishTimeMs = timeMs;
    player.progress = 1;

    this._broadcast({
      type: 'finished',
      id: botId,
      name: player.name,
      color: player.color,
      finishTimeMs: timeMs,
      isBot: true,
    });
    this._broadcastLobby();

    this.callbacks.onPlayerFinished?.(botId, {
      name: player.name,
      color: player.color,
      finishTimeMs: timeMs,
      isBot: true,
    });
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
    this._lastSeqById.clear();
    this._botSeqById.clear();
    this._botLastSendMs.clear();

    for (const p of this.players.values()) {
      p.finished = false;
      p.finishTimeMs = null;
      p.progress = 0;
      p.distance = 0;
    }

    const players = this._getPlayersArray();
    this.stageChunks = sanitizeStageChunks(this.stageChunks, this.totalStages);
    // Resolve any null ("RANDOM") slots into fresh non-repeating chunks for THIS race,
    // while keeping null slots intact in this.stageChunks so rematches roll fresh again!
    const raceStageChunks = resolveRaceStageChunks(this.stageChunks, this.totalStages);
    this._broadcast({
      type: 'race_start',
      seed,
      totalStages: this.totalStages,
      botCount: this.botCount,
      stageChunks: raceStageChunks,
      finishThemeIdx: this.finishThemeIdx,
      skiOnly: Boolean(this.skiOnly),
      disableRings: Boolean(this.disableRings),
      disableItems: Boolean(this.disableItems),
      startAtMs,
      players,
    });
    this._broadcastLobby();

    this._emitLobby();
    this.callbacks.onRaceStart?.({
      seed,
      totalStages: this.totalStages,
      botCount: this.botCount,
      stageChunks: raceStageChunks,
      finishThemeIdx: this.finishThemeIdx,
      skiOnly: Boolean(this.skiOnly),
      disableRings: Boolean(this.disableRings),
      disableItems: Boolean(this.disableItems),
      startAtMs,
      players,
    });
  }

  /**
   * Send local rider state snapshot, internally throttled to ~25 Hz with seq + synced timestamp.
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

    const seq = ++this._seq;
    const ts = this.getSyncedNowMs();
    const packet = { type: 'state', id: this.selfId, seq, ts, snapshot: clean };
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
   * Host may pass an explicit bot `fromId`.
   */
  sendItemEvent(payload, fromId = null) {
    if (!this.inRoom) return;
    const senderId = this.isHost && fromId ? fromId : this.selfId;
    const packet = { type: 'item_event', fromId: senderId, payload };
    if (this.isHost) {
      this._broadcast(packet);
    } else {
      this._sendToHost(packet);
    }
  }

  /**
   * Send a targeted item hit notification to another player or bot.
   * Optional `projId` is included in payload and host may pass a bot `fromId`.
   */
  sendItemHit(targetId, kind, senderName, projId = undefined, fromId = undefined) {
    if (!this.inRoom || !targetId) return;
    const senderId = this.isHost && fromId ? fromId : this.selfId;
    const payload = projId !== undefined ? { kind, senderName, projId } : { kind, senderName };
    if (targetId === this.selfId) {
      this.callbacks.onItemHit?.(senderId, payload);
      return;
    }
    if (this.isHost && this.players.get(targetId)?.isBot) {
      this.callbacks.onItemHit?.(senderId, payload, targetId);
      return;
    }
    const packet = {
      type: 'item_hit',
      fromId: senderId,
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
   * Broadcast a shared item box pickup event so all peers hide the box immediately.
   * Host may pass an explicit bot `fromId`.
   */
  sendBoxPickup(boxIdx, fromId = null) {
    if (!this.inRoom) return;
    const idx = Math.round(num(boxIdx, -1));
    if (idx < 0) return;
    const senderId = this.isHost && fromId ? fromId : this.selfId;
    const packet = { type: 'box_pickup', fromId: senderId, boxIdx: idx };
    if (this.isHost) {
      this._broadcast(packet);
    } else {
      this._sendToHost(packet);
    }
  }

  /**
   * Send item feedback (e.g. `shield_blocked`, `star_deflected`, `hit_confirmed`) to a peer.
   * Host may pass an explicit bot `fromId`.
   */
  sendItemFeedback(targetId, payload, fromId = null) {
    if (!this.inRoom) return;
    const senderId = this.isHost && fromId ? fromId : this.selfId;
    if (targetId === this.selfId) {
      this.callbacks.onItemFeedback?.(senderId, payload ?? null);
      return;
    }
    if (this.isHost && targetId && this.players.get(targetId)?.isBot) {
      this.callbacks.onItemFeedback?.(senderId, payload ?? null, targetId);
      return;
    }
    const packet = {
      type: 'item_feedback',
      fromId: senderId,
      targetId: targetId ?? null,
      payload: payload ?? null,
    };
    if (this.isHost) {
      if (!targetId) {
        this._broadcast(packet);
      } else {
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

    this._stopPingLoop();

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
    this.botCount = 0;
    this.finishThemeIdx = null;
    this.skiOnly = false;
    this.disableRings = false;
    this.disableItems = false;
    this.rttMs = 0;
    this.clockOffsetMs = 0;
    this._hasClockSync = false;
    this._seq = 0;
    this.players.clear();
    this._lastSendMs = 0;
    this._lastRelayMs.clear();
    this._lastSeqById.clear();
    this._botSeqById.clear();
    this._botLastSendMs.clear();
    this._leaving = false;
  }
}
