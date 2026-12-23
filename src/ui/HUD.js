import { WORLD, MAPS, MAP_ORDER } from '../config.js';

const STORAGE_KEY = 'alpine_surf_records_v1';

export class HUD {
  constructor() {
    this.currentMapId = 'glacier';
    this.graphicsMode = 'enhanced';
    this.el = {
      hud: document.getElementById('hud'),
      menuOverlay: document.getElementById('menu-overlay'),
      pauseOverlay: document.getElementById('pause-overlay'),
      crashOverlay: document.getElementById('crash-overlay'),
      speedVignette: document.getElementById('speed-vignette'),
      speedLines: document.getElementById('speed-lines'),

      score: document.getElementById('hud-score'),
      best: document.getElementById('hud-best'),
      distance: document.getElementById('hud-distance'),
      mult: document.getElementById('hud-mult'),
      mapTag: document.getElementById('hud-map-tag'),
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
      btnRiderSnowboard: document.getElementById('btn-rider-snowboard'),
      btnRiderSkier: document.getElementById('btn-rider-skier'),
      btnGraphicsToggle: document.getElementById('btn-graphics-toggle'),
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
    const mapCfg = MAPS[mapId] || MAPS.glacier;
    if (this.el.mapTag) {
      this.el.mapTag.textContent = mapCfg.name;
    }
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
    this.el.riderTag.textContent = riderId === 'skier' ? 'SKIER' : 'SNOWBOARD';
  }

  setSoundButton(enabled) {
    this.el.btnSoundToggle.textContent = enabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF';
  }

  setGraphicsMode(mode) {
    const normalized = mode === 'classic' ? 'classic' : 'enhanced';
    const isEnhanced = normalized === 'enhanced';
    this.graphicsMode = normalized;

    if (this.el.btnGraphicsToggle) {
      this.el.btnGraphicsToggle.textContent = isEnhanced ? '✨ ENHANCED GFX' : '🧱 CLASSIC GFX';
      this.el.btnGraphicsToggle.classList.toggle('is-enhanced', isEnhanced);
    }
    if (this.el.speedLines) {
      this.el.speedLines.classList.toggle('enhanced', isEnhanced);
      if (!isEnhanced) this.el.speedLines.style.opacity = '0';
    }
    if (this.el.hud) {
      this.el.hud.classList.toggle('gfx-enhanced', isEnhanced);
      this.el.hud.classList.toggle('gfx-classic', !isEnhanced);
    }
    document.body.classList.toggle('gfx-enhanced', isEnhanced);
    document.body.classList.toggle('gfx-classic', !isEnhanced);
  }

  showScreen(mode) {
    this.el.menuOverlay.classList.toggle('hidden', mode !== 'menu');
    this.el.pauseOverlay.classList.toggle('hidden', mode !== 'paused');
    this.el.crashOverlay.classList.toggle('hidden', mode !== 'crashed');
    this.el.hud.classList.toggle('hidden', mode === 'menu');

    if (mode === 'menu') {
      this.syncMenuRecords();
      this.el.speedVignette.style.opacity = '0';
      if (this.el.speedLines) this.el.speedLines.style.opacity = '0';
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
            const icon =
              stageInfo.surfTheme === 'LAVA RIFT'
                ? '🔥'
                : stageInfo.surfTheme === 'NEON VOID'
                ? '⚡'
                : stageInfo.surfTheme === 'AURORA ABYSS'
                ? '🌌'
                : '☁️';
            this.el.stagePill.textContent = `${icon} LV.${stageInfo.stageNum} · ${stageInfo.surfTheme}${weatherTag}`;
          } else {
            const dTheme = stageInfo.downhillTheme || 'DOWNHILL';
            const dIcon =
              dTheme === 'TERRAIN PARK'
                ? '🏂'
                : dTheme === 'BOULDER RUN'
                ? '🪨'
                : dTheme === 'POWDER BOWL'
                ? '🏔️'
                : dTheme === 'CHUTE SLALOM'
                ? '❄️'
                : '🌲';
            this.el.stagePill.textContent = `${dIcon} LV.${stageInfo.stageNum} · ${dTheme}${weatherTag}`;
          }
        } else {
          this.el.stagePill.classList.toggle('is-surf', stageInfo.stageNum >= 3);
          this.el.stagePill.textContent = `⛰️ ZONE LV.${stageInfo.stageNum}${weatherTag}`;
        }
      } else {
        this.el.stagePill.classList.add('hidden');
      }
    }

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

    // Enhanced-only crisp radial wind/speed streaks above 54 km/h
    if (this.el.speedLines) {
      if (this.graphicsMode === 'enhanced' && kmh > 54) {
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
