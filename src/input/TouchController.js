/**
 * Single-thumb floating touch controller for mobile phones & tablets:
 * - Touch & hold anywhere on canvas to anchor a floating virtual stick
 * - Slide Left / Right -> analog carve, CS-surf ramp lock, & synced air-strafing
 * - Slide Up / Down -> Tuck / Brake on snow, Frontflip / Backflip in mid-air
 * - Dynamic anchor follow lets you reverse Left <-> Right or Up <-> Down instantly!
 * - Double-tap (or tap POP button) jumps; optional GRAB pill holds aerial grabs
 */
export class TouchController {
  constructor(canvas, onMobileDetected) {
    this.canvas = canvas;
    this.onMobileDetected = onMobileDetected;

    this.isMobile = this._detectMobile();
    this.enabled = false; // true only while gameState === 'playing'

    // Primary floating stick state
    this.stickTouchId = null;
    this.anchorX = 0;
    this.anchorY = 0;
    this.axisX = 0; // -1 (left) .. +1 (right)
    this.axisY = 0; // +1 (up) .. -1 (down)
    this.hasTouchedOnce = false;

    // Double-tap to pop
    this.lastTapTime = 0;
    this.jumpQueued = false;
    this.popHeld = false;
    this.grabHeld = false;

    this.maxRadius = 56;
    this.deadzone = 9;

    this.padEl = document.getElementById('touch-pad-visual');
    this.knobEl = document.getElementById('touch-knob');
    this.actionBtnsEl = document.getElementById('mobile-action-btns');
    this.hintEl = document.getElementById('mobile-touch-hint');
    this.btnPop = document.getElementById('btn-touch-pop');
    this.btnGrab = document.getElementById('btn-touch-grab');

    if (this.isMobile) {
      document.body.classList.add('is-mobile');
    }

    this._bindEvents();
  }

  _detectMobile() {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const touchPoints = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
    const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
    return Boolean(coarse || uaMobile || (touchPoints && window.innerWidth <= 1024));
  }

  _activateMobileMode() {
    if (!this.isMobile) {
      this.isMobile = true;
      document.body.classList.add('is-mobile');
      if (this.onMobileDetected) this.onMobileDetected();
      this.setPlaying(this.enabled);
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
    this.popHeld = false;
    this.grabHeld = false;
    this.jumpQueued = false;
    if (this.padEl) this.padEl.classList.add('hidden');
    if (this.btnPop) this.btnPop.classList.remove('pressed');
    if (this.btnGrab) this.btnGrab.classList.remove('pressed');
  }

  _bindEvents() {
    // Activate mobile mode automatically if user touches anywhere on the document
    window.addEventListener(
      'touchstart',
      () => {
        this._activateMobileMode();
      },
      { passive: true }
    );

    // Canvas floating single-touch stick
    this.canvas.addEventListener(
      'touchstart',
      (e) => {
        this._activateMobileMode();
        if (!this.enabled) return;
        e.preventDefault();

        if (!this.hasTouchedOnce) {
          this.hasTouchedOnce = true;
          if (this.hintEl) this.hintEl.classList.add('hidden');
        }

        const now = performance.now();
        if (e.changedTouches.length > 0 && this.stickTouchId === null) {
          const t = e.changedTouches[0];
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
        }
      },
      { passive: false }
    );

    this.canvas.addEventListener(
      'touchmove',
      (e) => {
        if (!this.enabled || this.stickTouchId === null) return;
        e.preventDefault();

        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier !== this.stickTouchId) continue;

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
          break;
        }
      },
      { passive: false }
    );

    const endStick = (e) => {
      if (this.stickTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.stickTouchId) {
          this.stickTouchId = null;
          this.axisX = 0;
          this.axisY = 0;
          if (this.padEl) this.padEl.classList.add('hidden');
          break;
        }
      }
    };

    this.canvas.addEventListener('touchend', endStick, { passive: true });
    this.canvas.addEventListener('touchcancel', endStick, { passive: true });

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
}
