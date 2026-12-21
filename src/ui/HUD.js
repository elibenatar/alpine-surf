import { WORLD } from '../config.js';

const STORAGE_KEY = 'alpine_surf_records_v1';

export class HUD {
  constructor() {
    this.el = {
      hud: document.getElementById('hud'),
      menuOverlay: document.getElementById('menu-overlay'),
      pauseOverlay: document.getElementById('pause-overlay'),
      crashOverlay: document.getElementById('crash-overlay'),
      speedVignette: document.getElementById('speed-vignette'),

      score: document.getElementById('hud-score'),
      best: document.getElementById('hud-best'),
      distance: document.getElementById('hud-distance'),
      mult: document.getElementById('hud-mult'),
      riderTag: document.getElementById('hud-rider-tag'),

      surfBadge: document.getElementById('surf-badge'),
      surfBadgeText: document.getElementById('surf-badge-text'),
      trickBanner: document.getElementById('trick-banner'),
      trickPoints: document.getElementById('trick-points'),
      trickNames: document.getElementById('trick-names'),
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
      btnRiderSnowboard: document.getElementById('btn-rider-snowboard'),
      btnRiderSkier: document.getElementById('btn-rider-skier'),
      btnSoundToggle: document.getElementById('btn-sound-toggle'),

      crashReason: document.getElementById('crash-reason'),
      crashHeadline: document.getElementById('crash-headline'),
      crashScore: document.getElementById('crash-score'),
      crashDistance: document.getElementById('crash-distance'),
      crashSpeed: document.getElementById('crash-speed'),
      crashCombo: document.getElementById('crash-combo'),
      newRecordBadge: document.getElementById('new-record-badge'),
    };

    this.records = this._loadRecords();
    this.syncMenuRecords();
  }

  _loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    return { bestScore: 0, topSpeedKmh: 0 };
  }

  _saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.records));
    } catch {
      // ignore storage errors
    }
  }

  syncMenuRecords() {
    this.el.menuBestScore.textContent = Math.floor(this.records.bestScore).toLocaleString();
    this.el.menuTopSpeed.textContent = `${Math.round(this.records.topSpeedKmh)} km/h`;
    this.el.best.textContent = Math.floor(this.records.bestScore).toLocaleString();
  }

  setSelectedRider(riderId) {
    this.el.btnRiderSnowboard.classList.toggle('active', riderId === 'snowboard');
    this.el.btnRiderSkier.classList.toggle('active', riderId === 'skier');
    this.el.riderTag.textContent = riderId === 'skier' ? 'SKIER' : 'SNOWBOARD';
  }

  setSoundButton(enabled) {
    this.el.btnSoundToggle.textContent = enabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF';
  }

  showScreen(mode) {
    this.el.menuOverlay.classList.toggle('hidden', mode !== 'menu');
    this.el.pauseOverlay.classList.toggle('hidden', mode !== 'paused');
    this.el.crashOverlay.classList.toggle('hidden', mode !== 'crashed');
    this.el.hud.classList.toggle('hidden', mode === 'menu');

    if (mode === 'menu') {
      this.syncMenuRecords();
      this.el.speedVignette.style.opacity = '0';
    }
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
    const isNewRecord = score > this.records.bestScore && score > 0;
    if (score > this.records.bestScore) this.records.bestScore = score;
    if (physics.topSpeedKmh > this.records.topSpeedKmh) {
      this.records.topSpeedKmh = physics.topSpeedKmh;
    }
    this._saveRecords();

    const headlines = ['YARD SALE!', 'POWDER NAP!', 'TOMAHAWKED!', 'EDGE CAUGHT!'];
    this.el.crashReason.textContent = physics.crashReason || 'WIPEOUT';
    this.el.crashHeadline.textContent = headlines[score % headlines.length];
    this.el.crashScore.textContent = score.toLocaleString();
    this.el.crashDistance.textContent = `${Math.floor(physics.distance).toLocaleString()} m`;
    this.el.crashSpeed.textContent = `${Math.round(physics.topSpeedKmh)} km/h`;
    this.el.crashCombo.textContent = physics.bestCombo.toLocaleString();
    this.el.newRecordBadge.classList.toggle('hidden', !isNewRecord);

    this.showScreen('crashed');
  }

  update(physics, input) {
    // Score, Distance, Multiplier
    const curScore = Math.floor(physics.score);
    this.el.score.textContent = curScore.toLocaleString();
    this.el.best.textContent = Math.max(curScore, Math.floor(this.records.bestScore)).toLocaleString();
    this.el.distance.textContent = `${Math.floor(physics.distance).toLocaleString()} m`;
    this.el.mult.textContent = `${physics.comboMultiplier.toFixed(1)}x`;

    // Speedometer (km/h + Source u/s!)
    const kmh = Math.round(physics.speed * 3.6);
    const ups = Math.round(physics.speed * WORLD.UPS_SCALE);
    this.el.speedKmh.textContent = kmh;
    this.el.speedUps.textContent = ups;
    const speedPct = Math.min(100, (physics.speed / 76) * 100);
    this.el.speedBar.style.width = `${speedPct}%`;

    // High-speed vignette glow
    const vig = Math.max(0, Math.min(1, (physics.speed - 36) / 38));
    this.el.speedVignette.style.opacity = vig.toFixed(2);

    // Surf Lock Badge with intuitive CS-Surf key or mobile touch hint!
    if (physics.state === 'SURFING') {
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
      this.el.surfBadge.classList.remove('hidden');
      this.el.surfBadgeText.textContent = 'AIR-STRAFE BOOST';
    } else {
      this.el.surfBadge.classList.add('hidden');
    }

    // Live Airborne Trick Banner
    const liveTrick = physics.getLiveTrickSummary();
    if (liveTrick) {
      this.el.trickBanner.classList.remove('hidden');
      this.el.trickPoints.textContent = `+${liveTrick.points.toLocaleString()}`;
      this.el.trickNames.textContent = liveTrick.labels.slice(-3).join(' · ');
    } else {
      this.el.trickBanner.classList.add('hidden');
    }

    // CS Strafe Sync Bar + Live Keypress Visualizer
    const syncPct = Math.round(physics.strafeSync * 100);
    this.el.syncFill.style.width = `${syncPct}%`;
    if (physics.state === 'SURFING') {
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
