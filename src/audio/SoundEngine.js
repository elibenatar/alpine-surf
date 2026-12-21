/**
 * Procedural Web Audio soundscape for Alpine Surf:
 * - Dynamic wind rush scaling with speed
 * - Snow carving edge hiss
 * - Crystalline ice-glide harmonic shimmer while CS-surfing a ramp
 * - Musical trick chimes, surf catch cues, ring boosts, and crash thud
 */
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.initialized = false;

    this.windGain = null;
    this.windFilter = null;
    this.carveGain = null;
    this.carveFilter = null;
    this.surfGain = null;
    this.surfOsc1 = null;
    this.surfOsc2 = null;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.enabled ? 0.5 : 0.0;
    this.masterGain.connect(this.ctx.destination);

    // Reusable 2-second white noise buffer
    const bufLen = this.ctx.sampleRate * 2;
    const noiseBuf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // 1. Alpine Wind Rush (lowpass noise)
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'lowpass';
    this.windFilter.frequency.value = 320;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.0;
    windSrc.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.masterGain);
    windSrc.start();

    // 2. Powder Carving Hiss (bandpass noise)
    const carveSrc = this.ctx.createBufferSource();
    carveSrc.buffer = noiseBuf;
    carveSrc.loop = true;
    this.carveFilter = this.ctx.createBiquadFilter();
    this.carveFilter.type = 'bandpass';
    this.carveFilter.frequency.value = 1300;
    this.carveFilter.Q.value = 1.4;
    this.carveGain = this.ctx.createGain();
    this.carveGain.gain.value = 0.0;
    carveSrc.connect(this.carveFilter);
    this.carveFilter.connect(this.carveGain);
    this.carveGain.connect(this.masterGain);
    carveSrc.start();

    // 3. CS-Surf Ice Glide Harmonic Shimmer (dual detuned triangle/sine)
    this.surfOsc1 = this.ctx.createOscillator();
    this.surfOsc2 = this.ctx.createOscillator();
    this.surfOsc1.type = 'triangle';
    this.surfOsc2.type = 'sine';
    this.surfOsc1.frequency.value = 220;
    this.surfOsc2.frequency.value = 330;

    const surfFilter = this.ctx.createBiquadFilter();
    surfFilter.type = 'lowpass';
    surfFilter.frequency.value = 950;

    this.surfGain = this.ctx.createGain();
    this.surfGain.gain.value = 0.0;

    this.surfOsc1.connect(surfFilter);
    this.surfOsc2.connect(surfFilter);
    surfFilter.connect(this.surfGain);
    this.surfGain.connect(this.masterGain);

    this.surfOsc1.start();
    this.surfOsc2.start();

    this.initialized = true;
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(flag ? 0.5 : 0.0, this.ctx.currentTime, 0.05);
    }
  }

  updateContinuous(physics, isPlaying) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;

    if (!isPlaying || physics.crashed) {
      this.windGain.gain.setTargetAtTime(0.0, now, 0.12);
      this.carveGain.gain.setTargetAtTime(0.0, now, 0.08);
      this.surfGain.gain.setTargetAtTime(0.0, now, 0.08);
      return;
    }

    const spdNorm = Math.min(1, physics.speed / 82);

    // Wind scales smoothly with velocity
    this.windGain.gain.setTargetAtTime(0.03 + spdNorm * 0.24, now, 0.08);
    this.windFilter.frequency.setTargetAtTime(240 + spdNorm * 1650, now, 0.08);

    // Snow carve hiss when grounded
    if (physics.state === 'GRINDING') {
      // Metallic rail slide hiss + resonant ring (or warm woody scrape on forest logs!)
      const isLog = physics.railType === 'log';
      this.carveGain.gain.setTargetAtTime(0.16, now, 0.04);
      this.carveFilter.frequency.setTargetAtTime(isLog ? 750 : 3200, now, 0.04);
      const grindFreq = isLog ? 145 + spdNorm * 60 : 410 + spdNorm * 190;
      this.surfOsc1.frequency.setTargetAtTime(grindFreq, now, 0.05);
      this.surfOsc2.frequency.setTargetAtTime(grindFreq * (isLog ? 1.2 : 1.5), now, 0.05);
      this.surfGain.gain.setTargetAtTime(isLog ? 0.07 : 0.11, now, 0.05);
    } else if (physics.state === 'GROUND') {
      const carve = 0.2 + Math.abs(physics.carveLean) * 0.8;
      this.carveGain.gain.setTargetAtTime(spdNorm * carve * 0.18, now, 0.05);
      this.carveFilter.frequency.setTargetAtTime(900 + carve * 1400, now, 0.05);
      this.surfGain.gain.setTargetAtTime(0.0, now, 0.08);
    } else if (physics.state === 'SURFING') {
      // Crystalline ice hum + crisp ice edge scrape!
      const syncBoost = 0.45 + physics.strafeSync * 0.55;
      this.carveGain.gain.setTargetAtTime(spdNorm * 0.11, now, 0.05);
      this.carveFilter.frequency.setTargetAtTime(2400 + spdNorm * 1400, now, 0.05);

      const baseFreq = 185 + spdNorm * 240 + physics.strafeSync * 65;
      this.surfOsc1.frequency.setTargetAtTime(baseFreq, now, 0.06);
      this.surfOsc2.frequency.setTargetAtTime(baseFreq * 1.498, now, 0.06);
      this.surfGain.gain.setTargetAtTime(0.05 + syncBoost * 0.12, now, 0.06);
    } else {
      // Airborne: quiet snow hiss, soft air-strafe shimmer when synced!
      this.carveGain.gain.setTargetAtTime(0.0, now, 0.06);
      if (physics.strafeSync > 0.25) {
        const airFreq = 320 + spdNorm * 220;
        this.surfOsc1.frequency.setTargetAtTime(airFreq, now, 0.06);
        this.surfOsc2.frequency.setTargetAtTime(airFreq * 1.25, now, 0.06);
        this.surfGain.gain.setTargetAtTime(physics.strafeSync * 0.06, now, 0.08);
      } else {
        this.surfGain.gain.setTargetAtTime(0.0, now, 0.08);
      }
    }
  }

  _playTone(freqStart, freqEnd, duration, type = 'sine', vol = 0.16, delay = 0) {
    if (!this.initialized || !this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playJump() {
    this._playTone(150, 320, 0.14, 'triangle', 0.15);
  }

  playSurfCatch(chain = 1) {
    const base = 360 * Math.pow(1.08, Math.min(chain, 6));
    this._playTone(base, base * 1.25, 0.18, 'sine', 0.16, 0);
    this._playTone(base * 1.5, base * 1.5, 0.22, 'triangle', 0.12, 0.05);
  }

  playRingBoost() {
    this._playTone(523.25, 587.33, 0.14, 'sine', 0.18, 0);
    this._playTone(659.25, 783.99, 0.18, 'sine', 0.16, 0.05);
    this._playTone(1046.5, 1174.6, 0.28, 'triangle', 0.14, 0.1);
  }

  playTrickPop() {
    this._playTone(440, 660, 0.11, 'sine', 0.11);
  }

  playRailLock(type = 'steel') {
    if (type === 'log') {
      this._playTone(170, 120, 0.11, 'triangle', 0.18, 0);
    } else {
      this._playTone(620, 880, 0.09, 'triangle', 0.16, 0);
      this._playTone(1240, 960, 0.11, 'sine', 0.1, 0.02);
    }
  }

  playTrailGate(streak = 1) {
    // Crisp ascending pentatonic ski-gate ding as you stay on the flagged trail!
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const freq = scale[Math.min(streak - 1, scale.length - 1)];
    this._playTone(freq, freq * 1.06, 0.14, 'triangle', 0.14, 0);
    this._playTone(freq * 1.5, freq * 1.5, 0.16, 'sine', 0.08, 0.04);
  }

  playTrickBanked(mult = 1) {
    const notes = [392, 493.88, 587.33, 783.99];
    const pitchBoost = Math.min(1.4, 0.95 + mult * 0.08);
    notes.forEach((n, i) => {
      this._playTone(n * pitchBoost, n * pitchBoost, 0.2, 'triangle', 0.13, i * 0.045);
    });
  }

  playCrash() {
    this._playTone(140, 36, 0.38, 'sawtooth', 0.25);
    this._playTone(90, 28, 0.45, 'triangle', 0.22, 0.04);
  }
}
