import { WORLD, MAPS, MAP_ORDER, GAUNTLET_CHUNKS, FINISH_ARENAS } from '../config.js';

const STORAGE_KEY = 'alpine_surf_records_v1';

export class HUD {
  constructor() {
    this.currentMapId = 'glacier';
    this.graphicsMode = 'enhanced';
    this.el = {
      hud: document.getElementById('hud'),
      modeSelectOverlay: document.getElementById('mode-select-overlay'),
      debugOverlay: document.getElementById('debug-overlay'),
      menuOverlay: document.getElementById('menu-overlay'),
      pauseOverlay: document.getElementById('pause-overlay'),
      crashOverlay: document.getElementById('crash-overlay'),
      mpLobbyOverlay: document.getElementById('mp-lobby-overlay'),
      mpFinishOverlay: document.getElementById('mp-finish-overlay'),
      secretFinishOverlay: document.getElementById('secret-finish-overlay'),
      avalancheIntroBanner: document.getElementById('avalanche-intro-banner'),
      avalancheIntroSkip: document.getElementById('avalanche-intro-skip'),
      speedVignette: document.getElementById('speed-vignette'),
      speedLines: document.getElementById('speed-lines'),

      racePlaceCorner: document.getElementById('race-place-corner'),
      racePlaceNum: document.getElementById('race-place-num'),
      racePlaceSuffix: document.getElementById('race-place-suffix'),
      racePlaceTotal: document.getElementById('race-place-total'),
      raceProgressWrap: document.getElementById('race-progress-wrap'),
      raceProgressBar: document.getElementById('race-progress-bar'),
      raceProgressTrack: document.querySelector('#race-progress-bar .race-progress-track'),
      raceCountdown: document.getElementById('race-countdown'),
      raceRespawnPill: document.getElementById('race-respawn-pill'),
      raceDraftPill: document.getElementById('race-draft-pill'),
      raceItemSlot: document.getElementById('race-item-slot'),
      raceItemIcon: document.getElementById('race-item-icon'),
      raceItemName: document.getElementById('race-item-name'),
      raceItemCharges: document.getElementById('race-item-charges'),
      raceItemKey: document.getElementById('race-item-key'),

      mpJoinView: document.getElementById('mp-join-view'),
      mpRoomView: document.getElementById('mp-room-view'),
      mpProfileRow: document.getElementById('mp-profile-row'),
      btnMpProfileToggle: document.getElementById('btn-mp-profile-toggle'),
      mpRoomCode: document.getElementById('mp-room-code'),
      mpPlayerList: document.getElementById('mp-player-list'),
      mpPlayerCount: document.getElementById('mp-player-count'),
      mpRoomStages: document.getElementById('mp-room-stages'),
      mpRoomBots: document.getElementById('mp-room-bots'),
      btnMpConfigure: document.getElementById('btn-mp-configure'),
      mpConfigurePanel: document.getElementById('mp-configure-panel'),
      mpCfgSubtitle: document.getElementById('mp-cfg-subtitle'),
      mpCfgSkiOnly: document.getElementById('chk-mp-cfg-ski-only'),
      mpCfgDisableRings: document.getElementById('chk-mp-cfg-disable-rings'),
      mpCfgDisableItems: document.getElementById('chk-mp-cfg-disable-items'),
      mpCfgRows: document.getElementById('mp-cfg-rows'),
      mpCfgFinish: document.getElementById('mp-cfg-finish'),
      btnMpCfgRandom: document.getElementById('btn-mp-cfg-random'),
      btnMpCfgReset: document.getElementById('btn-mp-cfg-reset'),
      mpPingBadge: document.getElementById('mp-ping-badge'),
      btnMpStart: document.getElementById('btn-mp-start'),
      mpWaitHost: document.getElementById('mp-wait-host'),
      mpStatus: document.getElementById('mp-status'),

      mpFinishHeadline: document.getElementById('mp-finish-headline'),
      mpFinishSub: document.getElementById('mp-finish-sub'),
      mpFinishList: document.getElementById('mp-finish-list'),
      btnMpRematch: document.getElementById('btn-mp-rematch'),
      mpFinishWait: document.getElementById('mp-finish-wait'),

      score: document.getElementById('hud-score'),
      best: document.getElementById('hud-best'),
      distance: document.getElementById('hud-distance'),
      mult: document.getElementById('hud-mult'),
      riderTag: document.getElementById('hud-rider-tag'),

      surfBadge: document.getElementById('surf-badge'),
      surfBadgeText: document.getElementById('surf-badge-text'),
      stagePill: document.getElementById('stage-pill'),
      trickBanner: document.getElementById('trick-banner'),
      trickPoints: document.getElementById('trick-points'),
      trickNames: document.getElementById('trick-names'),
      railPopMeter: document.getElementById('rail-pop-meter'),
      railPopKey: document.getElementById('rail-pop-key'),
      railPopStatus: document.getElementById('rail-pop-status'),
      railPopFill: document.getElementById('rail-pop-fill'),
      railPopMarker: document.getElementById('rail-pop-marker'),
      eventFeed: document.getElementById('event-feed'),

      speedKmh: document.getElementById('hud-speed-kmh'),
      speedUps: document.getElementById('hud-speed-ups'),
      speedBar: document.getElementById('hud-speed-bar'),

      syncLabel: document.getElementById('hud-sync-label'),
      syncFill: document.getElementById('hud-sync-fill'),
      kvQ: document.getElementById('kv-q'),
      kvA: document.getElementById('kv-a'),
      kvW: document.getElementById('kv-w'),
      kvS: document.getElementById('kv-s'),
      kvD: document.getElementById('kv-d'),
      kvE: document.getElementById('kv-e'),
      kvSp: document.getElementById('kv-sp'),
      mouseLockHint: document.getElementById('mouse-lock-hint'),
      controlsMini: document.getElementById('controls-mini'),

      menuBestScore: document.getElementById('menu-best-score'),
      menuTopSpeed: document.getElementById('menu-top-speed'),
      modeBestScore: document.getElementById('mode-best-score'),
      btnRiderSnowboard: document.getElementById('btn-rider-snowboard'),
      btnRiderSkier: document.getElementById('btn-rider-skier'),
      btnMpRiderSnowboard: document.getElementById('btn-mp-rider-snowboard'),
      btnMpRiderSkier: document.getElementById('btn-mp-rider-skier'),
      btnGraphicsToggle: document.getElementById('btn-graphics-toggle'),
      btnPauseGfx: document.getElementById('btn-pause-gfx'),
      btnSoundToggle: document.getElementById('btn-sound-toggle'),
      btnPauseSound: document.getElementById('btn-pause-sound'),
      pauseWsDesc: document.getElementById('pause-ws-desc'),
      pauseMobWsDesc: document.getElementById('pause-mob-ws-desc'),
      pauseRDesc: document.getElementById('pause-r-desc'),
      btnPauseRestart: document.getElementById('btn-pause-restart'),
      btnPauseMenu: document.getElementById('btn-pause-menu'),
      btnCrashMenu: document.getElementById('btn-crash-menu'),
      btnRetry: document.getElementById('btn-retry'),

      crashReason: document.getElementById('crash-reason'),
      crashHeadline: document.getElementById('crash-headline'),
      crashScore: document.getElementById('crash-score'),
      crashDistance: document.getElementById('crash-distance'),
      crashSpeed: document.getElementById('crash-speed'),
      crashCombo: document.getElementById('crash-combo'),
      newRecordBadge: document.getElementById('new-record-badge'),
    };

    this.records = this._loadRecords();
    this._progressDots = new Map();
    this._lastCountdownKey = null;
    this.syncMenuRecords();
  }

  _loadRecords() {
    const base = { bestScore: 0, topSpeedKmh: 0, maps: {} };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        base.bestScore = parsed.bestScore || 0;
        base.topSpeedKmh = parsed.topSpeedKmh || 0;
        base.maps = parsed.maps || {};
        // Migrate legacy Glacier best score if maps.glacier doesn't exist yet
        if (!base.maps.glacier && base.bestScore > 0) {
          base.maps.glacier = { bestScore: base.bestScore, topSpeedKmh: base.topSpeedKmh };
        }
      }
    } catch {
      // ignore storage errors
    }
    for (const id of MAP_ORDER) {
      if (!base.maps[id]) base.maps[id] = { bestScore: 0, topSpeedKmh: 0 };
    }
    return base;
  }

  _saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.records));
    } catch {
      // ignore storage errors
    }
  }

  getMapRecord(mapId = this.currentMapId) {
    if (!this.records.maps[mapId]) {
      this.records.maps[mapId] = { bestScore: 0, topSpeedKmh: 0 };
    }
    return this.records.maps[mapId];
  }

  setSelectedMap(mapId) {
    this.currentMapId = mapId;
    document.querySelectorAll('.map-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.map === mapId);
    });
    this.syncMenuRecords();
  }

  syncMenuRecords() {
    const rec = this.getMapRecord(this.currentMapId);
    this.el.menuBestScore.textContent = Math.floor(rec.bestScore).toLocaleString();
    this.el.menuTopSpeed.textContent = `${Math.round(rec.topSpeedKmh)} km/h`;
    this.el.best.textContent = Math.floor(rec.bestScore).toLocaleString();
    if (this.el.modeBestScore) {
      const globalBest = Math.max(this.records.bestScore || 0, rec.bestScore || 0);
      this.el.modeBestScore.textContent = Math.floor(globalBest).toLocaleString();
    }

    for (const id of MAP_ORDER) {
      const span = document.querySelector(`[data-map-best="${id}"]`);
      if (span) {
        span.textContent = Math.floor(this.getMapRecord(id).bestScore).toLocaleString();
      }
    }
  }

  setSelectedRider(riderId) {
    this.el.btnRiderSnowboard.classList.toggle('active', riderId === 'snowboard');
    this.el.btnRiderSkier.classList.toggle('active', riderId === 'skier');
    if (this.el.btnMpRiderSnowboard) {
      this.el.btnMpRiderSnowboard.classList.toggle('active', riderId === 'snowboard');
    }
    if (this.el.btnMpRiderSkier) {
      this.el.btnMpRiderSkier.classList.toggle('active', riderId === 'skier');
    }
    this.el.riderTag.textContent = riderId === 'skier' ? 'SKIER' : 'SNOWBOARD';
  }

  setSoundButton(enabled) {
    const label = enabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF';
    this.el.btnSoundToggle.textContent = label;
    if (this.el.btnPauseSound) this.el.btnPauseSound.textContent = label;
  }

  setPauseContext({ isMultiplayer = false, isDebug = false } = {}) {
    if (this.el.pauseWsDesc) {
      this.el.pauseWsDesc.textContent = isMultiplayer
        ? 'Tuck & Brake (Snow) · Flips disabled in MP'
        : 'Tuck & Brake (Snow) · Front/Backflip (Air, Solo)';
    }
    if (this.el.pauseMobWsDesc) {
      this.el.pauseMobWsDesc.textContent = isMultiplayer
        ? 'Brake (Snow) · Flips disabled in MP'
        : 'Brake (Snow) · Front/Backflip (Air, Solo)';
    }
    if (this.el.pauseRDesc) {
      this.el.pauseRDesc.textContent = isMultiplayer
        ? 'Respawn on Course'
        : 'Instant Restart Run';
    }
    if (this.el.btnPauseRestart) {
      this.el.btnPauseRestart.textContent = isMultiplayer ? 'RESPAWN' : 'RESTART';
    }
    const backLabel = isMultiplayer
      ? 'LEAVE ROOM'
      : isDebug
      ? 'CHUNK TESTER'
      : 'MAIN MENU';
    if (this.el.btnPauseMenu) this.el.btnPauseMenu.textContent = backLabel;
    if (this.el.btnCrashMenu) this.el.btnCrashMenu.textContent = isDebug ? 'CHUNK TESTER' : 'MAIN MENU';
  }

  setGraphicsMode(mode) {
    const normalized =
      mode === 'classic'
        ? 'classic'
        : mode === 'super'
        ? 'super'
        : mode === 'extreme'
        ? 'extreme'
        : 'enhanced';
    const isSuper = normalized === 'super';
    const isExtreme = normalized === 'extreme';
    const isHigh = normalized !== 'classic';
    this.graphicsMode = normalized;

    const gfxLabel = isExtreme
      ? '🔥 EXTREME GFX'
      : isSuper
      ? '🌟 SUPER GFX'
      : isHigh
      ? '✨ ENHANCED GFX'
      : '🧱 CLASSIC GFX';
    if (this.el.btnGraphicsToggle) {
      this.el.btnGraphicsToggle.textContent = gfxLabel;
      this.el.btnGraphicsToggle.classList.toggle('is-enhanced', normalized === 'enhanced');
      this.el.btnGraphicsToggle.classList.toggle('is-super', isSuper);
      this.el.btnGraphicsToggle.classList.toggle('is-extreme', isExtreme);
    }
    if (this.el.btnPauseGfx) {
      this.el.btnPauseGfx.textContent = gfxLabel;
      this.el.btnPauseGfx.classList.toggle('active', isHigh);
      this.el.btnPauseGfx.classList.toggle('is-super', isSuper);
      this.el.btnPauseGfx.classList.toggle('is-extreme', isExtreme);
    }
    if (this.el.speedLines) {
      this.el.speedLines.classList.toggle('enhanced', isHigh);
      if (!isHigh) this.el.speedLines.style.opacity = '0';
    }
    if (this.el.hud) {
      this.el.hud.classList.toggle('gfx-extreme', isExtreme);
      this.el.hud.classList.toggle('gfx-super', isSuper);
      this.el.hud.classList.toggle('gfx-enhanced', isHigh);
      this.el.hud.classList.toggle('gfx-classic', !isHigh);
    }
    document.body.classList.toggle('gfx-extreme', isExtreme);
    document.body.classList.toggle('gfx-super', isSuper);
    document.body.classList.toggle('gfx-enhanced', isHigh);
    document.body.classList.toggle('gfx-classic', !isHigh);
  }

  showScreen(mode) {
    if (this.el.modeSelectOverlay) {
      this.el.modeSelectOverlay.classList.toggle('hidden', mode !== 'mode_select');
    }
    if (this.el.debugOverlay) {
      this.el.debugOverlay.classList.toggle('hidden', mode !== 'debug');
    }
    this.el.menuOverlay.classList.toggle('hidden', mode !== 'menu');
    this.el.pauseOverlay.classList.toggle('hidden', mode !== 'paused');
    this.el.crashOverlay.classList.toggle('hidden', mode !== 'crashed');
    if (this.el.mpLobbyOverlay) {
      this.el.mpLobbyOverlay.classList.toggle('hidden', mode !== 'mp_lobby');
    }
    if (this.el.mpFinishOverlay) {
      this.el.mpFinishOverlay.classList.toggle('hidden', mode !== 'mp_finish');
    }
    if (this.el.secretFinishOverlay) {
      this.el.secretFinishOverlay.classList.toggle('hidden', mode !== 'secret_finish');
    }
    const hideHud = mode === 'mode_select' || mode === 'debug' || mode === 'menu' || mode === 'mp_lobby' || mode === 'secret_finish';
    this.el.hud.classList.toggle('hidden', hideHud);

    if (hideHud) {
      this.syncMenuRecords();
      this.el.speedVignette.style.opacity = '0';
      if (this.el.speedLines) this.el.speedLines.style.opacity = '0';
    }
    if (mode !== 'playing') {
      if (this.el.railPopMeter) this.el.railPopMeter.classList.add('hidden');
      if (this.el.raceCountdown) this.el.raceCountdown.classList.add('hidden');
      if (this.el.avalancheIntroBanner) this.el.avalancheIntroBanner.classList.add('hidden');
    }
  }

  setAvalancheIntro(visible, { isMultiplayer = false, isMobile = false } = {}) {
    if (this.el.avalancheIntroBanner) {
      this.el.avalancheIntroBanner.classList.toggle('hidden', !visible);
    }
    if (this.el.avalancheIntroSkip) {
      const mobileActive = Boolean(isMobile || document.body.classList.contains('is-mobile'));
      this.el.avalancheIntroSkip.textContent = mobileActive
        ? 'TAP TO SKIP'
        : 'PRESS SPACE OR CLICK TO SKIP';
      this.el.avalancheIntroSkip.classList.toggle('hidden', Boolean(isMultiplayer));
    }
  }

  syncMobileCopy(isMobile) {
    const mobileActive = Boolean(isMobile);
    if (this.el.avalancheIntroSkip) {
      this.el.avalancheIntroSkip.textContent = mobileActive
        ? 'TAP TO SKIP'
        : 'PRESS SPACE OR CLICK TO SKIP';
    }
    if (this.el.btnRetry) {
      this.el.btnRetry.textContent = mobileActive ? 'RIDE AGAIN' : 'RIDE AGAIN (R)';
    }
  }

  formatOrdinal(n) {
    const mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 13) return `${n}TH`;
    switch (n % 10) {
      case 1: return `${n}ST`;
      case 2: return `${n}ND`;
      case 3: return `${n}RD`;
      default: return `${n}TH`;
    }
  }

  formatRaceTime(ms) {
    const safe = Math.max(0, Math.round(ms || 0));
    const mins = Math.floor(safe / 60000);
    const secs = Math.floor((safe % 60000) / 1000);
    const millis = safe % 1000;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
  }

  setRaceHudVisible(visible, { disableItems = false } = {}) {
    const show = Boolean(visible);
    if (this.el.hud) {
      this.el.hud.classList.toggle('is-racing', show);
    }
    if (this.el.racePlaceCorner) {
      this.el.racePlaceCorner.classList.toggle('hidden', !show);
    }
    if (this.el.raceProgressWrap) {
      this.el.raceProgressWrap.classList.toggle('hidden', !show);
    }
    if (this.el.raceItemSlot) {
      this.el.raceItemSlot.classList.toggle('hidden', !show || Boolean(disableItems));
    }
    if (!show) {
      this.updateRaceCountdown(null);
      this.setRaceRespawning(false);
      this.setRaceDrafting(false, 0);
      this.setRaceItem(null, false);
      this.setRaceProgressSegments([]);
      this._progressDots.forEach((dot) => dot.remove());
      this._progressDots.clear();
    }
  }

  setRaceProgressSegments(segments = []) {
    const track = this.el.raceProgressTrack;
    if (!track) return;
    track.innerHTML = '';
    if (!Array.isArray(segments) || segments.length === 0) return;
    for (const seg of segments) {
      const el = document.createElement('div');
      el.className = `race-progress-seg is-${seg.kind || 'downhill'}`;
      const heightPct = Math.max(0.5, seg.endPct - seg.startPct);
      el.style.bottom = `${seg.startPct.toFixed(2)}%`;
      el.style.height = `${heightPct.toFixed(2)}%`;
      track.appendChild(el);
    }
  }

  setRaceItem(item, isMobile = false) {
    const slot = this.el.raceItemSlot;
    if (!slot) return;
    const hasItem = Boolean(item && item.id);
    const nextKey = hasItem ? `${item.id}:${item.charges || 1}` : null;
    if (hasItem && nextKey !== this._lastRaceItemKey) {
      slot.classList.remove('item-pop');
      // Force reflow so rapid pickups replay the bounce cleanly
      void slot.offsetWidth;
      slot.classList.add('item-pop');
    } else if (!hasItem) {
      slot.classList.remove('item-pop');
    }
    this._lastRaceItemKey = nextKey;

    slot.classList.toggle('has-item', hasItem);
    slot.classList.toggle('is-empty', !hasItem);
    if (this.el.raceItemIcon) {
      this.el.raceItemIcon.textContent = hasItem ? (item.icon || '🎁') : '?';
    }
    if (this.el.raceItemName) {
      this.el.raceItemName.textContent = hasItem ? (item.name || 'ITEM') : 'NO ITEM';
    }
    if (this.el.raceItemCharges) {
      const charges = item && typeof item.charges === 'number' ? item.charges : 0;
      const showCharges = hasItem && charges > 1;
      this.el.raceItemCharges.classList.toggle('hidden', !showCharges);
      if (showCharges) {
        this.el.raceItemCharges.textContent = `×${charges}`;
      }
    }
    if (this.el.raceItemKey) {
      this.el.raceItemKey.textContent = hasItem
        ? isMobile
          ? 'TAP TO USE'
          : 'PRESS C'
        : isMobile
        ? 'ITEM'
        : 'C';
    }
  }

  setRaceDrafting(active, charge = 0) {
    const pill = this.el.raceDraftPill;
    if (!pill) return;
    const show = Boolean(active);
    pill.classList.toggle('hidden', !show);
    if (show) {
      const clamped = Math.max(0, Math.min(1, charge || 0));
      pill.style.opacity = (0.72 + clamped * 0.28).toFixed(2);
    }
  }

  updateRaceCountdown(text, popKey = text) {
    const el = this.el.raceCountdown;
    if (!el) return;
    if (!text) {
      el.classList.add('hidden');
      this._lastCountdownKey = null;
      return;
    }
    el.classList.remove('hidden');
    el.classList.toggle('is-go', text === 'GO!');
    if (this._lastCountdownKey !== popKey) {
      this._lastCountdownKey = popKey;
      el.textContent = text;
      el.style.animation = 'none';
      // Force reflow so each step replays the pop animation crisply
      void el.offsetWidth;
      el.style.animation = '';
    }
  }

  setRaceRespawning(visible) {
    if (this.el.raceRespawnPill) {
      this.el.raceRespawnPill.classList.toggle('hidden', !visible);
    }
  }

  updateRaceProgress(rankings, selfId) {
    if (!this.el.raceProgressWrap || !this.el.raceProgressBar) return;
    const total = Math.max(1, rankings.length);
    const selfIdx = rankings.findIndex((p) => p.id === selfId);
    const place = selfIdx >= 0 ? selfIdx + 1 : 1;

    if (this.el.racePlaceCorner) {
      const ord = this.formatOrdinal(place);
      const suffix = ord.slice(String(place).length);
      if (this.el.racePlaceNum) this.el.racePlaceNum.textContent = String(place);
      if (this.el.racePlaceSuffix) this.el.racePlaceSuffix.textContent = suffix;
      if (this.el.racePlaceTotal) this.el.racePlaceTotal.textContent = `/ ${total}`;
      this.el.racePlaceCorner.classList.toggle('place-1', place === 1);
      this.el.racePlaceCorner.classList.toggle('place-2', place === 2);
      this.el.racePlaceCorner.classList.toggle('place-3', place === 3);
    }

    const aliveIds = new Set();
    const placedPcts = [];
    for (const p of rankings) {
      aliveIds.add(p.id);
      let dot = this._progressDots.get(p.id);
      if (!dot) {
        dot = document.createElement('div');
        dot.className = 'race-progress-dot';
        dot.title = p.name || 'RIDER';
        this.el.raceProgressBar.appendChild(dot);
        this._progressDots.set(p.id, dot);
      }
      const pct = Math.max(0, Math.min(100, (p.finished ? 1 : p.progress || 0) * 100));
      const color = p.color || '#38e8ff';
      const isSelf = p.id === selfId;
      // Fan overlapping racers slightly left/right so rival colors are never hidden behind each other
      let nearbyCount = 0;
      for (let i = 0; i < placedPcts.length; i++) {
        if (Math.abs(placedPcts[i] - pct) < 3.2) nearbyCount++;
      }
      placedPcts.push(pct);
      const fanDir = nearbyCount % 2 === 1 ? 1 : -1;
      const fanOffsetPx = isSelf ? 0 : (nearbyCount > 0 ? fanDir * Math.min(9, 4 + Math.floor((nearbyCount - 1) / 2) * 3) : 0);

      dot.style.bottom = `${pct.toFixed(1)}%`;
      dot.style.left = `calc(50% + ${fanOffsetPx}px)`;
      dot.style.background = color;
      dot.style.setProperty('--dot-color', color);
      dot.classList.toggle('is-self', isSelf);
      dot.classList.toggle('is-finished', Boolean(p.finished));
    }

    for (const [id, dot] of this._progressDots.entries()) {
      if (!aliveIds.has(id)) {
        dot.remove();
        this._progressDots.delete(id);
      }
    }
  }

  setMpStatus(text, isError = false) {
    if (!this.el.mpStatus) return;
    this.el.mpStatus.textContent = text || '';
    this.el.mpStatus.classList.toggle('is-error', Boolean(isError));
  }

  renderMpLobby({ inRoom, roomCode, isHost, totalStages, botCount = 0, stageChunks = [], finishThemeIdx = null, skiOnly = false, disableRings = false, disableItems = false, pingMs = null, players = [], selfId = null }) {
    if (this.el.mpLobbyOverlay) {
      const wasInRoom = this.el.mpLobbyOverlay.classList.contains('is-in-room');
      this.el.mpLobbyOverlay.classList.toggle('is-in-room', Boolean(inRoom));
      if (!inRoom) {
        this.el.mpLobbyOverlay.classList.remove('profile-expanded');
      } else if (!wasInRoom) {
        // Default profile collapsed on mobile once inside a hosted/joined room so START RACE is visible above the fold
        this.el.mpLobbyOverlay.classList.remove('profile-expanded');
      }
    }
    if (this.el.btnMpProfileToggle) {
      this.el.btnMpProfileToggle.classList.toggle('hidden', !inRoom);
    }
    if (this.el.mpJoinView) this.el.mpJoinView.classList.toggle('hidden', Boolean(inRoom));
    if (this.el.mpRoomView) this.el.mpRoomView.classList.toggle('hidden', !inRoom);
    if (!inRoom) {
      if (this.el.mpConfigurePanel) this.el.mpConfigurePanel.classList.add('hidden');
      if (this.el.btnMpConfigure) this.el.btnMpConfigure.classList.remove('active');
      return;
    }

    this.renderMpConfigure({ totalStages, stageChunks, finishThemeIdx, skiOnly, disableRings, disableItems, isHost });

    if (this.el.mpRoomCode) {
      this.el.mpRoomCode.textContent = roomCode || '----';
    }
    if (this.el.mpPlayerCount) {
      const botTotal = players.filter((p) => p.isBot).length;
      const humanTotal = Math.max(0, players.length - botTotal);
      this.el.mpPlayerCount.textContent =
        botTotal > 0 ? `${humanTotal} LIVE · ${botTotal} BOT${botTotal > 1 ? 'S' : ''}` : `${humanTotal} ONLINE`;
    }
    if (this.el.mpPingBadge) {
      const showPing = !isHost && Number.isFinite(pingMs) && pingMs >= 0;
      this.el.mpPingBadge.classList.toggle('hidden', !showPing);
      if (showPing) this.el.mpPingBadge.textContent = `${Math.round(pingMs)} ms`;
    }
    if (this.el.mpRoomStages) {
      this.el.mpRoomStages.querySelectorAll('.mp-stage-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.stages) === Number(totalStages));
        btn.disabled = !isHost;
      });
    }
    if (this.el.mpRoomBots) {
      const activeBots = Number(botCount) || 0;
      this.el.mpRoomBots.querySelectorAll('.mp-stage-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.bots) === activeBots);
        btn.disabled = !isHost;
      });
    }
    if (this.el.btnMpStart) {
      this.el.btnMpStart.classList.toggle('hidden', !isHost);
    }
    if (this.el.mpWaitHost) {
      this.el.mpWaitHost.classList.toggle('hidden', Boolean(isHost));
    }
    if (this.el.mpPlayerList) {
      this.el.mpPlayerList.innerHTML = '';
      for (const p of players) {
        const row = document.createElement('div');
        row.className = `mp-player-row${p.id === selfId ? ' is-self' : ''}`;

        const dot = document.createElement('span');
        dot.className = 'mp-color-dot';
        dot.style.setProperty('--dot-color', p.color || '#38e8ff');

        const name = document.createElement('span');
        name.className = 'mp-player-name';
        name.textContent = p.name || 'RIDER';

        const riderTag = document.createElement('span');
        riderTag.className = 'mp-tag';
        riderTag.textContent = p.rider === 'skier' ? 'SKIER' : 'BOARD';

        row.appendChild(dot);
        row.appendChild(name);
        row.appendChild(riderTag);

        if (p.isBot) {
          const botTag = document.createElement('span');
          botTag.className = 'mp-tag bot';
          botTag.textContent = 'BOT';
          row.appendChild(botTag);
        } else if (p.isHost) {
          const hostTag = document.createElement('span');
          hostTag.className = 'mp-tag host';
          hostTag.textContent = 'HOST';
          row.appendChild(hostTag);
        }
        if (p.id === selfId) {
          const youTag = document.createElement('span');
          youTag.className = 'mp-tag you';
          youTag.textContent = 'YOU';
          row.appendChild(youTag);
        }
        this.el.mpPlayerList.appendChild(row);
      }
    }
  }

  renderMpConfigure({ totalStages = 3, stageChunks = [], finishThemeIdx = null, skiOnly = false, disableRings = false, disableItems = false, isHost = false } = {}) {
    const count = Math.max(2, Math.min(4, Number(totalStages) || 3));
    const isSkiOnly = Boolean(skiOnly);
    const hasCustomPick = stageChunks.slice(0, count).some((c) =>
      c && (Number.isInteger(c.downhill) || (!isSkiOnly && Number.isInteger(c.surf)))
    );
    const modeTag = hasCustomPick ? 'CUSTOM' : 'RANDOM EACH RACE';
    if (this.el.mpCfgSubtitle) {
      this.el.mpCfgSubtitle.textContent = isSkiOnly
        ? `${count} STAGES · ${count} SKI · ${modeTag}${isHost ? '' : ' (HOST ONLY)'}`
        : `${count} STAGES · ${count * 2} CHUNKS · ${modeTag}${isHost ? '' : ' (HOST ONLY)'}`;
    }
    if (this.el.mpCfgSkiOnly) {
      this.el.mpCfgSkiOnly.checked = isSkiOnly;
      this.el.mpCfgSkiOnly.disabled = !isHost;
    }
    if (this.el.mpCfgDisableRings) {
      this.el.mpCfgDisableRings.checked = Boolean(disableRings);
      this.el.mpCfgDisableRings.disabled = !isHost;
    }
    if (this.el.mpCfgDisableItems) {
      this.el.mpCfgDisableItems.checked = Boolean(disableItems);
      this.el.mpCfgDisableItems.disabled = !isHost;
    }
    if (this.el.btnMpCfgRandom) {
      this.el.btnMpCfgRandom.classList.toggle('hidden', !isHost);
    }
    if (this.el.btnMpCfgReset) {
      this.el.btnMpCfgReset.classList.toggle('hidden', !isHost);
    }
    const container = this.el.mpCfgRows;
    if (!container) return;

    const hills = GAUNTLET_CHUNKS.downhill;
    const surfs = GAUNTLET_CHUNKS.surf;

    // Rebuild rows cleanly whenever stage count changes or container is empty
    if (container.children.length !== count) {
      container.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const row = document.createElement('div');
        row.className = 'mp-cfg-row';

        const lbl = document.createElement('span');
        lbl.className = 'mp-cfg-stage-label mono';
        lbl.textContent = `STAGE ${i + 1}`;

        const hillSel = document.createElement('select');
        hillSel.className = 'mp-cfg-select';
        hillSel.dataset.stage = String(i);
        hillSel.dataset.kind = 'downhill';
        hillSel.setAttribute('aria-label', `Stage ${i + 1} Hill Chunk`);
        const randHillOpt = document.createElement('option');
        randHillOpt.value = '';
        randHillOpt.textContent = '🎲 RANDOM SKI';
        hillSel.appendChild(randHillOpt);
        hills.forEach((c) => {
          const opt = document.createElement('option');
          opt.value = String(c.idx);
          opt.textContent = `${c.icon} ${c.name}`;
          hillSel.appendChild(opt);
        });

        const surfSel = document.createElement('select');
        surfSel.className = 'mp-cfg-select';
        surfSel.dataset.stage = String(i);
        surfSel.dataset.kind = 'surf';
        surfSel.setAttribute('aria-label', `Stage ${i + 1} Surf Chunk`);
        const randSurfOpt = document.createElement('option');
        randSurfOpt.value = '';
        randSurfOpt.textContent = '🎲 RANDOM SURF';
        surfSel.appendChild(randSurfOpt);
        surfs.forEach((c) => {
          const opt = document.createElement('option');
          opt.value = String(c.idx);
          opt.textContent = `${c.icon} ${c.name}`;
          surfSel.appendChild(opt);
        });

        row.appendChild(lbl);
        row.appendChild(hillSel);
        row.appendChild(surfSel);
        container.appendChild(row);
      }
    }

    // Sync selected values & host editability reactively
    for (let i = 0; i < count; i++) {
      const row = container.children[i];
      if (!row) continue;
      row.classList.toggle('is-ski-only', isSkiOnly);
      const cfg = stageChunks[i] || { downhill: null, surf: null };
      const hillSel = row.querySelector('select[data-kind="downhill"]');
      const surfSel = row.querySelector('select[data-kind="surf"]');
      if (hillSel) {
        hillSel.value = Number.isInteger(cfg.downhill)
          ? String(((cfg.downhill % hills.length) + hills.length) % hills.length)
          : '';
        hillSel.disabled = !isHost;
      }
      if (surfSel) {
        surfSel.value = Number.isInteger(cfg.surf)
          ? String(((cfg.surf % surfs.length) + surfs.length) % surfs.length)
          : '';
        surfSel.disabled = !isHost;
        surfSel.classList.toggle('hidden', isSkiOnly);
      }
    }

    const finishSel = this.el.mpCfgFinish;
    if (finishSel) {
      if (finishSel.options.length === 0) {
        const randOpt = document.createElement('option');
        randOpt.value = '';
        randOpt.textContent = '🎲 RANDOM BY SEED';
        finishSel.appendChild(randOpt);
        FINISH_ARENAS.forEach((a) => {
          const opt = document.createElement('option');
          opt.value = String(a.idx);
          opt.textContent = `${a.icon} ${a.name}`;
          finishSel.appendChild(opt);
        });
      }
      finishSel.value =
        Number.isInteger(finishThemeIdx) && finishThemeIdx >= 0 && finishThemeIdx < FINISH_ARENAS.length
          ? String(finishThemeIdx)
          : '';
      finishSel.disabled = !isHost;
    }
  }

  renderMpFinish({ rankings = [], selfId = null, isHost = false }) {
    if (!this.el.mpFinishList) return;
    const selfIdx = rankings.findIndex((p) => p.id === selfId);
    const place = selfIdx >= 0 ? selfIdx + 1 : 1;
    const finishedCount = rankings.filter((p) => p.finished).length;

    if (this.el.mpFinishHeadline) {
      this.el.mpFinishHeadline.textContent = `${this.formatOrdinal(place)} PLACE!`;
    }
    if (this.el.mpFinishSub) {
      this.el.mpFinishSub.textContent = `${finishedCount} / ${Math.max(1, rankings.length)} FINISHED`;
    }
    if (this.el.btnMpRematch) {
      this.el.btnMpRematch.classList.toggle('hidden', !isHost);
    }
    if (this.el.mpFinishWait) {
      this.el.mpFinishWait.classList.toggle('hidden', Boolean(isHost));
    }

    this.el.mpFinishList.innerHTML = '';
    rankings.forEach((p, idx) => {
      const row = document.createElement('div');
      row.className = 'mp-finish-row';
      if (idx === 0 && p.finished) row.classList.add('is-first');
      if (p.id === selfId) row.classList.add('is-self');

      const rank = document.createElement('span');
      rank.className = 'mp-finish-rank mono';
      rank.textContent = this.formatOrdinal(idx + 1);

      const dot = document.createElement('span');
      dot.className = 'mp-color-dot';
      dot.style.setProperty('--dot-color', p.color || '#38e8ff');

      const name = document.createElement('span');
      name.className = 'mp-finish-name';
      name.textContent = `${p.name || 'RIDER'}${p.id === selfId ? ' (YOU)' : p.isBot ? ' [BOT]' : ''}`;

      const time = document.createElement('span');
      time.className = `mp-finish-time mono${p.finished ? '' : ' is-racing'}`;
      time.textContent = p.finished ? this.formatRaceTime(p.finishTimeMs) : 'RACING...';

      row.appendChild(rank);
      row.appendChild(dot);
      row.appendChild(name);
      row.appendChild(time);
      this.el.mpFinishList.appendChild(row);
    });
  }

  setPointerLocked(locked) {
    this.el.mouseLockHint.classList.toggle('locked', locked);
    this.el.mouseLockHint.textContent = locked
      ? 'Mouse Surf LOCKED (ESC to release)'
      : 'Click canvas for Mouse Surf';
  }

  toggleControlsHint() {
    this.el.controlsMini.classList.toggle('hidden');
  }

  pushToast(text, tone = 'cyan') {
    const el = document.createElement('div');
    el.className = `event-toast ${tone}`;
    el.textContent = text;
    this.el.eventFeed.appendChild(el);
    // Keep feed clean
    while (this.el.eventFeed.children.length > 4) {
      this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);
    }
    setTimeout(() => {
      el.remove();
    }, 1400);
  }

  showCrashSummary(physics) {
    const score = Math.floor(physics.score);
    const mapRec = this.getMapRecord(this.currentMapId);
    const isNewRecord = score > mapRec.bestScore && score > 0;
    if (score > mapRec.bestScore) mapRec.bestScore = score;
    if (physics.topSpeedKmh > mapRec.topSpeedKmh) mapRec.topSpeedKmh = physics.topSpeedKmh;
    if (score > this.records.bestScore) this.records.bestScore = score;
    if (physics.topSpeedKmh > this.records.topSpeedKmh) {
      this.records.topSpeedKmh = physics.topSpeedKmh;
    }
    this._saveRecords();

    const mapName = (MAPS[this.currentMapId] || MAPS.glacier).name;
    const headlines = ['YARD SALE!', 'POWDER NAP!', 'TOMAHAWKED!', 'EDGE CAUGHT!'];
    this.el.crashReason.textContent = `${mapName} · ${physics.crashReason || 'WIPEOUT'}`;
    this.el.crashHeadline.textContent = headlines[score % headlines.length];
    this.el.crashScore.textContent = score.toLocaleString();
    this.el.crashDistance.textContent = `${Math.floor(physics.distance).toLocaleString()} m`;
    this.el.crashSpeed.textContent = `${Math.round(physics.topSpeedKmh)} km/h`;
    this.el.crashCombo.textContent = physics.bestCombo.toLocaleString();
    this.el.newRecordBadge.classList.toggle('hidden', !isNewRecord);

    this.showScreen('crashed');
  }

  update(physics, input, stageInfo = null) {
    // Score, Distance, Multiplier
    const curScore = Math.floor(physics.score);
    const mapRec = this.getMapRecord(this.currentMapId);
    this.el.score.textContent = curScore.toLocaleString();
    this.el.best.textContent = Math.max(curScore, Math.floor(mapRec.bestScore)).toLocaleString();
    this.el.distance.textContent = `${Math.floor(physics.distance).toLocaleString()} m`;
    this.el.mult.textContent = `${physics.comboMultiplier.toFixed(1)}x`;

    // Stage / Difficulty Zone Pill (shows Terrain Park, Timberline, Surf Chasms, & weather cue!)
    if (this.el.stagePill) {
      if (stageInfo) {
        this.el.stagePill.classList.remove('hidden');
        const weatherTag =
          stageInfo.weather === 'medium'
            ? ' · ❄️ SNOWFALL'
            : stageInfo.weather === 'light'
            ? ' · 🌨️ FLURRIES'
            : '';
        if (stageInfo.staged) {
          const isSurf = stageInfo.zone === 'surf';
          this.el.stagePill.classList.toggle('is-surf', isSurf);
          if (isSurf) {
            const finishMatch = FINISH_ARENAS.find((a) => a.name === stageInfo.surfTheme);
            const icon = finishMatch
              ? finishMatch.icon
              : stageInfo.surfTheme === 'LAVA RIFT'
              ? '🔥'
              : stageInfo.surfTheme === 'NEON VOID'
              ? '⚡'
              : stageInfo.surfTheme === 'AURORA ABYSS'
              ? '🌌'
              : '☁️';
            this.el.stagePill.textContent = `${icon} LV.${stageInfo.stageNum} · ${stageInfo.surfTheme}${weatherTag}`;
          } else {
            const dTheme = stageInfo.downhillTheme || 'DOWNHILL';
            const finishMatch = FINISH_ARENAS.find((a) => a.name === dTheme);
            const dIcon = finishMatch
              ? finishMatch.icon
              : dTheme === 'TERRAIN PARK'
              ? '🏂'
              : dTheme === 'BOULDER RUN'
              ? '🪨'
              : dTheme === 'POWDER BOWL'
              ? '🏔️'
              : dTheme === 'CHUTE SLALOM'
              ? '❄️'
              : dTheme === 'HALFPIPE CANYON'
              ? '🛹'
              : dTheme === 'GLACIER MOGULS'
              ? '🧊'
              : dTheme === 'MEGA AIRLINE'
              ? '🚀'
              : dTheme === 'BIRCH RUN'
              ? '🍂'
              : dTheme === 'NIGHT SLALOM'
              ? '🌙'
              : dTheme === 'TIMBER LABYRINTH'
              ? '🌿'
              : dTheme === 'CITYSCAPE PARK'
              ? '🏙️'
              : dTheme === 'SKATING PROMENADE'
              ? '⛸️'
              : dTheme === 'STARLIGHT SKYLINE'
              ? '💖'
              : '🌲';
            this.el.stagePill.textContent =
              dTheme === 'STARLIGHT SKYLINE'
                ? '💖 JORDYN\'S SKYLINE · SCENIC'
                : `${dIcon} LV.${stageInfo.stageNum} · ${dTheme}${weatherTag}`;
          }
        } else {
          this.el.stagePill.classList.toggle('is-surf', stageInfo.stageNum >= 3);
          this.el.stagePill.textContent = `⛰️ ZONE LV.${stageInfo.stageNum}${weatherTag}`;
        }
      } else {
        this.el.stagePill.classList.add('hidden');
      }
    }

    // Speedometer (km/h + Source u/s!) + live Tuck indicator on HUD
    if (this.el.hud) {
      this.el.hud.classList.toggle('is-tucking', physics.tuckAmount > 0.35);
    }
    const kmh = Math.round(physics.speed * 3.6);
    const ups = Math.round(physics.speed * WORLD.UPS_SCALE);
    this.el.speedKmh.textContent = kmh;
    this.el.speedUps.textContent = ups;
    const speedPct = Math.min(100, (physics.speed / 76) * 100);
    this.el.speedBar.style.width = `${speedPct}%`;

    // High-speed vignette glow
    const vig = Math.max(0, Math.min(1, (physics.speed - 36) / 38));
    this.el.speedVignette.style.opacity = vig.toFixed(2);

    // High-tier (Enhanced / Super) crisp radial wind/speed streaks above 54 km/h
    if (this.el.speedLines) {
      if (this.graphicsMode !== 'classic' && kmh > 54) {
        const lineOpacity = Math.max(0, Math.min(0.55, (kmh - 54) / 210));
        this.el.speedLines.style.opacity = lineOpacity.toFixed(2);
      } else {
        this.el.speedLines.style.opacity = '0';
      }
    }

    // Surf Lock / Rail Grind Badge + End-of-Rail Perfect Pop Timing Meter!
    if (physics.state === 'GRINDING') {
      this.el.surfBadge.classList.remove('hidden');
      this.el.surfBadgeText.textContent = `${physics.railType === 'log' ? '🪵' : '⚡'} ${physics.railLabel || 'RAIL GRIND'} · POP TO EXIT`;
      if (this.el.railPopMeter) {
        const prog = Math.max(0, Math.min(1, physics.railProgress || 0));
        const pct = (prog * 100).toFixed(1);
        const inPerfect = prog >= 0.7;
        const inGood = prog >= 0.45 && !inPerfect;
        this.el.railPopMeter.classList.remove('hidden');
        this.el.railPopMeter.classList.toggle('in-perfect', inPerfect);
        this.el.railPopMeter.classList.toggle('in-good', inGood);
        this.el.railPopKey.textContent = input.isMobile ? 'POP' : 'SPACE';
        this.el.railPopStatus.textContent = inPerfect
          ? '★ PERFECT!'
          : inGood
          ? 'GOOD!'
          : 'WAIT...';
        this.el.railPopFill.style.width = `${pct}%`;
        this.el.railPopMarker.style.left = `${pct}%`;
      }
    } else if (physics.state === 'SURFING') {
      if (this.el.railPopMeter) this.el.railPopMeter.classList.add('hidden');
      this.el.surfBadge.classList.remove('hidden');
      const keyHint = input.isMobile
        ? physics.surfFaceSide > 0
          ? 'HOLD LEFT ◀'
          : 'HOLD RIGHT ▶'
        : physics.surfFaceSide > 0
        ? 'HOLD A ◀'
        : 'HOLD D ▶';
      this.el.surfBadgeText.textContent =
        physics.strafeSync > 0.45 ? `SURF LOCKED · ${keyHint}` : `SURF RAMP · ${keyHint}`;
    } else if (physics.state === 'AIRBORNE' && physics.strafeSync > 0.45) {
      if (this.el.railPopMeter) this.el.railPopMeter.classList.add('hidden');
      this.el.surfBadge.classList.remove('hidden');
      this.el.surfBadgeText.textContent = 'AIR-STRAFE BOOST';
    } else {
      if (this.el.railPopMeter) this.el.railPopMeter.classList.add('hidden');
      this.el.surfBadge.classList.add('hidden');
    }

    // Live Airborne Trick / Rail Grind Banner
    if (physics.state === 'GRINDING' && physics.grindPoints > 15) {
      this.el.trickBanner.classList.remove('hidden');
      const liveGrindPts = Math.round(physics.grindPoints * physics.comboMultiplier);
      this.el.trickPoints.textContent = `+${liveGrindPts.toLocaleString()}`;
      this.el.trickNames.textContent =
        physics.railLabel || (physics.railType === 'log' ? 'FOREST LOG SLIDE' : 'PARK RAIL GRIND');
    } else {
      const liveTrick = physics.getLiveTrickSummary();
      if (liveTrick) {
        this.el.trickBanner.classList.remove('hidden');
        this.el.trickPoints.textContent = `+${liveTrick.points.toLocaleString()}`;
        this.el.trickNames.textContent = liveTrick.labels.slice(-3).join(' · ');
      } else {
        this.el.trickBanner.classList.add('hidden');
      }
    }

    // CS Strafe Sync Bar + Live Keypress Visualizer
    const syncPct = Math.round(physics.strafeSync * 100);
    this.el.syncFill.style.width = `${syncPct}%`;
    if (physics.state === 'GRINDING') {
      this.el.syncLabel.textContent = physics.railType === 'log' ? 'LOG GRIND' : 'RAIL GRIND';
    } else if (physics.state === 'SURFING') {
      this.el.syncLabel.textContent = syncPct > 50 ? 'RAMP LOCK' : 'STRAFE IN';
    } else if (physics.state === 'AIRBORNE') {
      this.el.syncLabel.textContent = syncPct > 35 ? `AIR SYNC ${syncPct}%` : 'AIRBORNE';
    } else {
      this.el.syncLabel.textContent = physics.tuckAmount > 0.5 ? 'TUCKING' : 'CARVING';
    }

    this.el.kvQ.classList.toggle('active', input.turnLeft);
    this.el.kvA.classList.toggle('active', input.left);
    this.el.kvW.classList.toggle('active', input.forward);
    this.el.kvS.classList.toggle('active', input.back);
    this.el.kvD.classList.toggle('active', input.right);
    this.el.kvE.classList.toggle('active', input.turnRight);
    this.el.kvSp.classList.toggle('active', input.jump);
  }
}
