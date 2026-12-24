/**
 * Hybrid dual-zone mobile touch controller for phones & tablets (Android Chrome / Pixel / iOS Safari):
 * - Left half (~52%): Floating virtual carve/strafe stick (Slide L/R to carve/surf, U/D to tuck/flip)
 * - Right half (~48%): Invisible Virtual Mouse Look trackpad (drag smoothly to aim surf ramps & air-strafes!)
 * - Single-thumb friendly: Playing left-thumb-only triggers Smart Surf Flow Assist automatically!
 * - Double-tap (or tap POP button) jumps; GRAB pill holds aerial grabs
 */
export class TouchController {
  constructor(canvas, onModeChange) {
    this.canvas = canvas;
    this.onModeChange = onModeChange;

    this.isMobile = this._detectMobile();
    this.enabled = false; // true only while gameState === 'playing'

    // Left floating stick state
    this.stickTouchId = null;
    this.anchorX = 0;
    this.anchorY = 0;
    this.axisX = 0; // -1 (left) .. +1 (right)
    this.axisY = 0; // +1 (up) .. -1 (down)
    this.hasTouchedOnce = false;

    // Right-half invisible Virtual Mouse Look trackpad state
    this.lookTouchId = null;
    this.lookLastX = 0;
    this.lookDeltaX = 0;
    this.lookSensitivity = 1.48;

    // Double-tap to pop
    this.lastTapTime = 0;
    this.jumpQueued = false;
    this.popHeld = false;
    this.grabHeld = false;

    this.maxRadius = 56;
    this.deadzone = 8;

    this.appEl = document.getElementById('app') || document.body;
    this.padEl = document.getElementById('touch-pad-visual');
    this.knobEl = document.getElementById('touch-knob');
    this.actionBtnsEl = document.getElementById('mobile-action-btns');
    this.hintEl = document.getElementById('mobile-touch-hint');
    this.btnPop = document.getElementById('btn-touch-pop');
    this.btnGrab = document.getElementById('btn-touch-grab');

    this._applyBodyClass();
    this._bindEvents();
  }

  get isLookActive() {
    return this.lookTouchId !== null;
  }

  _detectMobile() {
    const anyCoarse =
      window.matchMedia &&
      (window.matchMedia('(any-pointer: coarse)').matches ||
        window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(hover: none)').matches);
    const uaDataMobile = Boolean(navigator.userAgentData && navigator.userAgentData.mobile);
    const touchPoints = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
    const uaMobile = /Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent || '');
    return Boolean(anyCoarse || uaDataMobile || uaMobile || (touchPoints && Math.min(window.innerWidth, window.innerHeight) <= 1024));
  }

  _applyBodyClass() {
    document.body.classList.toggle('is-mobile', this.isMobile);
    document.body.classList.toggle('force-desktop', !this.isMobile);
  }

  setMobileMode(flag) {
    if (this.isMobile === flag) return;
    this.isMobile = flag;
    this._applyBodyClass();
    this.setPlaying(this.enabled);
    if (this.onModeChange) this.onModeChange(this.isMobile);
  }

  _activateMobileMode() {
    if (!this.isMobile) {
      this.setMobileMode(true);
    }
  }

  setPlaying(isPlaying) {
    this.enabled = isPlaying;
    if (!isPlaying) {
      this.resetStick();
    }
    const showControls = isPlaying && this.isMobile;
    if (this.actionBtnsEl) {
      this.actionBtnsEl.classList.toggle('hidden', !showControls);
    }
    if (this.hintEl) {
      this.hintEl.classList.toggle('hidden', !showControls || this.hasTouchedOnce);
    }
  }

  resetStick() {
    this.stickTouchId = null;
    this.axisX = 0;
    this.axisY = 0;
    this.lookTouchId = null;
    this.lookDeltaX = 0;
    this.popHeld = false;
    this.grabHeld = false;
    this.jumpQueued = false;
    if (this.padEl) this.padEl.classList.add('hidden');
    if (this.btnPop) this.btnPop.classList.remove('pressed');
    if (this.btnGrab) this.btnGrab.classList.remove('pressed');
  }

  vibrate(ms = 12) {
    if (!this.isMobile || !this.enabled) return;
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
      }
    } catch {
      // ignore unsupported browsers
    }
  }

  _isInteractiveTarget(target) {
    if (!target || typeof target.closest !== 'function') return false;
    return Boolean(target.closest('button, .overlay, .mobile-hud-actions, .mobile-action-btns, #race-item-slot'));
  }

  _bindEvents() {
    // Activate mobile mode automatically on any real touch or touch-pointer anywhere
    window.addEventListener(
      'touchstart',
      () => this._activateMobileMode(),
      { passive: true }
    );
    window.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType === 'touch') this._activateMobileMode();
      },
      { passive: true }
    );

    // Hybrid dual-zone touch handling bound on #app (Left = floating carve/strafe stick, Right = virtual mouse look!)
    this.appEl.addEventListener(
      'touchstart',
      (e) => {
        this._activateMobileMode();
        if (!this.enabled) return;
        if (this._isInteractiveTarget(e.target)) return;
        e.preventDefault();

        if (!this.hasTouchedOnce) {
          this.hasTouchedOnce = true;
          if (this.hintEl) this.hintEl.classList.add('hidden');
        }

        const now = performance.now();
        const splitX = window.innerWidth * 0.52;

        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          const isLeftZone = t.clientX < splitX;

          if (isLeftZone && this.stickTouchId === null) {
            this.stickTouchId = t.identifier;
            this.anchorX = t.clientX;
            this.anchorY = t.clientY;
            this.axisX = 0;
            this.axisY = 0;
            this._updateVisual(0, 0);
            if (this.padEl) this.padEl.classList.remove('hidden');

            // Quick double-tap triggers an instant ollie / pop
            if (now - this.lastTapTime < 260) {
              this.jumpQueued = true;
              this.lastTapTime = 0;
            } else {
              this.lastTapTime = now;
            }
          } else if (!isLeftZone && this.lookTouchId === null) {
            // Right-half invisible Virtual Mouse Look trackpad (1:1 surf ramp & air-strafe aiming!)
            this.lookTouchId = t.identifier;
            this.lookLastX = t.clientX;

            if (now - this.lastTapTime < 260) {
              this.jumpQueued = true;
              this.lastTapTime = 0;
            } else {
              this.lastTapTime = now;
            }
          } else if (this.stickTouchId === null) {
            // Fallback if right look is already held and second finger lands on right
            this.stickTouchId = t.identifier;
            this.anchorX = t.clientX;
            this.anchorY = t.clientY;
            this.axisX = 0;
            this.axisY = 0;
            this._updateVisual(0, 0);
            if (this.padEl) this.padEl.classList.remove('hidden');
          }
        }
      },
      { passive: false }
    );

    this.appEl.addEventListener(
      'touchmove',
      (e) => {
        if (!this.enabled || (this.stickTouchId === null && this.lookTouchId === null)) return;
        e.preventDefault();

        const widthScale = Math.max(0.85, Math.min(1.6, 680 / Math.max(320, window.innerWidth)));

        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];

          if (t.identifier === this.stickTouchId) {
            let dx = t.clientX - this.anchorX;
            let dy = t.clientY - this.anchorY;
            const dist = Math.hypot(dx, dy);

            // Dynamic anchor follow: if finger slides past maxRadius, pull anchor smoothly along
            // so reversing Left <-> Right or Up <-> Down is instantaneous!
            if (dist > this.maxRadius) {
              const excess = dist - this.maxRadius;
              this.anchorX += (dx / dist) * excess;
              this.anchorY += (dy / dist) * excess;
              dx = t.clientX - this.anchorX;
              dy = t.clientY - this.anchorY;
            }

            const clampedDist = Math.min(dist, this.maxRadius);
            if (clampedDist <= this.deadzone) {
              this.axisX = 0;
              this.axisY = 0;
            } else {
              const norm = (clampedDist - this.deadzone) / (this.maxRadius - this.deadzone);
              const dirX = dx / (clampedDist || 1);
              const dirY = dy / (clampedDist || 1);
              this.axisX = Math.max(-1, Math.min(1, dirX * norm));
              // Screen Y is down-positive, so invert for Up = +1, Down = -1
              this.axisY = Math.max(-1, Math.min(1, -dirY * norm));
            }

            this._updateVisual(dx, dy);
          } else if (t.identifier === this.lookTouchId) {
            const rawDx = t.clientX - this.lookLastX;
            this.lookLastX = t.clientX;
            this.lookDeltaX += rawDx * this.lookSensitivity * widthScale;
          }
        }
      },
      { passive: false }
    );

    const endTouch = (e) => {
      if (this.stickTouchId === null && this.lookTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const id = e.changedTouches[i].identifier;
        if (id === this.stickTouchId) {
          this.stickTouchId = null;
          this.axisX = 0;
          this.axisY = 0;
          if (this.padEl) this.padEl.classList.add('hidden');
        } else if (id === this.lookTouchId) {
          this.lookTouchId = null;
        }
      }
    };

    window.addEventListener('touchend', endTouch, { passive: true });
    window.addEventListener('touchcancel', endTouch, { passive: true });

    // Optional POP button
    if (this.btnPop) {
      this.btnPop.addEventListener(
        'touchstart',
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.popHeld = true;
          this.jumpQueued = true;
          this.btnPop.classList.add('pressed');
        },
        { passive: false }
      );
      const releasePop = (e) => {
        e.stopPropagation();
        this.popHeld = false;
        this.btnPop.classList.remove('pressed');
      };
      this.btnPop.addEventListener('touchend', releasePop, { passive: true });
      this.btnPop.addEventListener('touchcancel', releasePop, { passive: true });
    }

    // Optional GRAB button
    if (this.btnGrab) {
      this.btnGrab.addEventListener(
        'touchstart',
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.grabHeld = true;
          this.btnGrab.classList.add('pressed');
        },
        { passive: false }
      );
      const releaseGrab = (e) => {
        e.stopPropagation();
        this.grabHeld = false;
        this.btnGrab.classList.remove('pressed');
      };
      this.btnGrab.addEventListener('touchend', releaseGrab, { passive: true });
      this.btnGrab.addEventListener('touchcancel', releaseGrab, { passive: true });
    }
  }

  _updateVisual(dx, dy) {
    if (!this.padEl || !this.knobEl) return;
    this.padEl.style.left = `${this.anchorX}px`;
    this.padEl.style.top = `${this.anchorY}px`;
    this.knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  consumeJump() {
    const q = this.jumpQueued;
    this.jumpQueued = false;
    return q;
  }

  consumeLookDeltaX() {
    const dx = this.lookDeltaX;
    this.lookDeltaX = 0;
    return dx;
  }
}
