/**
 * Procedural Web Audio soundscape for Alpine Surf:
 * - Dynamic wind rush scaling with speed
 * - Snow carving edge hiss
 * - Crystalline ice-glide harmonic shimmer while CS-surfing a ramp
 * - Layered avalanche sub-bass rumble & churning powder roar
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

    this.avalancheRumbleGain = null;
    this.avalancheRumbleFilter = null;
    this.avalancheSubGain = null;
    this.avalancheSubOsc = null;
    this.avalancheRoarGain = null;
    this.avalancheRoarFilter = null;
    this.avalancheLfoFreq = null;
    this.avalancheLfoGain = null;
    this.avalancheLfoRoar = null;
    this.avalancheLfoFreqDepth = null;
    this.avalancheLfoGainDepth = null;
    this.avalancheLfoRoarDepth = null;
    this.avalancheLfoRoarFreqDepth = null;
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

    // Reusable 4-second seamless brown noise buffer for avalanche rumble & roar
    const brownLen = this.ctx.sampleRate * 4;
    const fadeLen = Math.min(Math.floor(this.ctx.sampleRate * 0.18), Math.floor(brownLen / 4));
    const rawBrown = new Float32Array(brownLen + fadeLen);
    let lastOut = 0.0;
    for (let i = 0; i < rawBrown.length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.028 * white) / 1.028;
      rawBrown[i] = lastOut;
    }

    const brownBuf = this.ctx.createBuffer(1, brownLen, this.ctx.sampleRate);
    const bData = brownBuf.getChannelData(0);
    let mean = 0;
    for (let i = 0; i < brownLen; i++) {
      if (i < fadeLen) {
        const t = i / fadeLen;
        bData[i] = rawBrown[i] * t + rawBrown[brownLen + i] * (1 - t);
      } else {
        bData[i] = rawBrown[i];
      }
      mean += bData[i];
    }
    mean /= brownLen;
    let maxAbs = 0;
    for (let i = 0; i < brownLen; i++) {
      bData[i] -= mean;
      const a = Math.abs(bData[i]);
      if (a > maxAbs) maxAbs = a;
    }
    const norm = maxAbs > 0 ? 0.85 / maxAbs : 1;
    for (let i = 0; i < brownLen; i++) {
      bData[i] *= norm;
    }

    // 4. Avalanche Layer A — Sub-Bass Rumble (lowpass brown noise + deep 46 Hz sub)
    const rumbleSrc = this.ctx.createBufferSource();
    rumbleSrc.buffer = brownBuf;
    rumbleSrc.loop = true;

    this.avalancheRumbleFilter = this.ctx.createBiquadFilter();
    this.avalancheRumbleFilter.type = 'lowpass';
    this.avalancheRumbleFilter.frequency.value = 70;
    this.avalancheRumbleFilter.Q.value = 0.85;

    const rumbleModGain = this.ctx.createGain();
    rumbleModGain.gain.value = 1.0;

    this.avalancheRumbleGain = this.ctx.createGain();
    this.avalancheRumbleGain.gain.value = 0.0;

    rumbleSrc.connect(this.avalancheRumbleFilter);
    this.avalancheRumbleFilter.connect(rumbleModGain);
    rumbleModGain.connect(this.avalancheRumbleGain);
    this.avalancheRumbleGain.connect(this.masterGain);

    this.avalancheSubOsc = this.ctx.createOscillator();
    this.avalancheSubOsc.type = 'sine';
    this.avalancheSubOsc.frequency.value = 46;

    this.avalancheSubGain = this.ctx.createGain();
    this.avalancheSubGain.gain.value = 0.0;

    this.avalancheSubOsc.connect(this.avalancheSubGain);
    this.avalancheSubGain.connect(this.masterGain);

    // 5. Avalanche Layer B — Churning Powder Roar (bandpass brown + hint of white grit)
    const roarBrownSrc = this.ctx.createBufferSource();
    roarBrownSrc.buffer = brownBuf;
    roarBrownSrc.loop = true;
    const roarBrownMix = this.ctx.createGain();
    roarBrownMix.gain.value = 0.85;

    const roarWhiteSrc = this.ctx.createBufferSource();
    roarWhiteSrc.buffer = noiseBuf;
    roarWhiteSrc.loop = true;
    const roarWhiteMix = this.ctx.createGain();
    roarWhiteMix.gain.value = 0.22;

    this.avalancheRoarFilter = this.ctx.createBiquadFilter();
    this.avalancheRoarFilter.type = 'bandpass';
    this.avalancheRoarFilter.frequency.value = 340;
    this.avalancheRoarFilter.Q.value = 0.7;

    const roarModGain = this.ctx.createGain();
    roarModGain.gain.value = 1.0;

    this.avalancheRoarGain = this.ctx.createGain();
    this.avalancheRoarGain.gain.value = 0.0;

    roarBrownSrc.connect(roarBrownMix);
    roarWhiteSrc.connect(roarWhiteMix);
    roarBrownMix.connect(this.avalancheRoarFilter);
    roarWhiteMix.connect(this.avalancheRoarFilter);
    this.avalancheRoarFilter.connect(roarModGain);
    roarModGain.connect(this.avalancheRoarGain);
    this.avalancheRoarGain.connect(this.masterGain);

    // Slow turbulent LFOs (0.35–0.7 Hz) for organic surging rumble & roar
    this.avalancheLfoFreq = this.ctx.createOscillator();
    this.avalancheLfoFreq.type = 'sine';
    this.avalancheLfoFreq.frequency.value = 0.42;
    this.avalancheLfoFreqDepth = this.ctx.createGain();
    this.avalancheLfoFreqDepth.gain.value = 14;
    this.avalancheLfoFreq.connect(this.avalancheLfoFreqDepth);
    this.avalancheLfoFreqDepth.connect(this.avalancheRumbleFilter.frequency);

    this.avalancheLfoGain = this.ctx.createOscillator();
    this.avalancheLfoGain.type = 'triangle';
    this.avalancheLfoGain.frequency.value = 0.54;
    this.avalancheLfoGainDepth = this.ctx.createGain();
    this.avalancheLfoGainDepth.gain.value = 0.22;
    this.avalancheLfoGain.connect(this.avalancheLfoGainDepth);
    this.avalancheLfoGainDepth.connect(rumbleModGain.gain);

    this.avalancheLfoRoar = this.ctx.createOscillator();
    this.avalancheLfoRoar.type = 'sine';
    this.avalancheLfoRoar.frequency.value = 0.63;
    this.avalancheLfoRoarDepth = this.ctx.createGain();
    this.avalancheLfoRoarDepth.gain.value = 0.24;
    this.avalancheLfoRoarFreqDepth = this.ctx.createGain();
    this.avalancheLfoRoarFreqDepth.gain.value = 42;
    this.avalancheLfoRoar.connect(this.avalancheLfoRoarDepth);
    this.avalancheLfoRoarDepth.connect(roarModGain.gain);
    this.avalancheLfoRoar.connect(this.avalancheLfoRoarFreqDepth);
    this.avalancheLfoRoarFreqDepth.connect(this.avalancheRoarFilter.frequency);

    rumbleSrc.start(0, 0);
    roarBrownSrc.start(0, 1.7);
    roarWhiteSrc.start(0, 0.6);
    this.avalancheSubOsc.start();
    this.avalancheLfoFreq.start();
    this.avalancheLfoGain.start();
    this.avalancheLfoRoar.start();

    this.initialized = true;
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(flag ? 0.5 : 0.0, this.ctx.currentTime, 0.05);
    }
  }

  _silenceAvalanche(now, tau = 0.14) {
    if (!this.avalancheRumbleGain) return;
    this.avalancheRumbleGain.gain.setTargetAtTime(0.0, now, tau);
    this.avalancheSubGain.gain.setTargetAtTime(0.0, now, tau);
    this.avalancheRoarGain.gain.setTargetAtTime(0.0, now, tau);
  }

  _updateAvalanche(intensity, now, tau = 0.16) {
    if (!this.avalancheRumbleGain) return;
    const clamped = Math.max(0, Math.min(1, intensity));
    const surge = Math.max(0, (clamped - 0.55) / 0.45);

    // Layer A: Sub-Bass Rumble (55–115 Hz lowpass + quiet 46 Hz sub sine)
    const rumbleCutoff = 55 + clamped * 45 + surge * 15;
    const rumbleGain = 0.035 + Math.pow(clamped, 1.35) * 0.22 + surge * 0.065;
    const subGain = 0.014 + Math.pow(clamped, 1.45) * 0.068 + surge * 0.022;
    this.avalancheRumbleFilter.frequency.setTargetAtTime(rumbleCutoff, now, tau);
    this.avalancheRumbleGain.gain.setTargetAtTime(rumbleGain, now, tau);
    this.avalancheSubOsc.frequency.setTargetAtTime(46 + surge * 2.5, now, tau);
    this.avalancheSubGain.gain.setTargetAtTime(subGain, now, tau);

    // Layer B: Churning Powder Roar (260–540 Hz bandpass, Q ~0.7)
    const roarCutoff = 260 + clamped * 190 + surge * 90;
    const roarGain = 0.012 + Math.pow(clamped, 1.65) * 0.18 + surge * 0.128;
    this.avalancheRoarFilter.frequency.setTargetAtTime(roarCutoff, now, tau);
    this.avalancheRoarGain.gain.setTargetAtTime(roarGain, now, tau);

    // Modulate turbulent LFO speed & depth smoothly (0.35–0.7 Hz)
    this.avalancheLfoFreq.frequency.setTargetAtTime(0.36 + clamped * 0.16, now, 0.25);
    this.avalancheLfoGain.frequency.setTargetAtTime(0.46 + clamped * 0.2, now, 0.25);
    this.avalancheLfoRoar.frequency.setTargetAtTime(0.52 + clamped * 0.18, now, 0.25);
    this.avalancheLfoFreqDepth.gain.setTargetAtTime(10 + clamped * 10, now, 0.25);
    this.avalancheLfoGainDepth.gain.setTargetAtTime(0.16 + clamped * 0.14, now, 0.25);
    this.avalancheLfoRoarDepth.gain.setTargetAtTime(0.18 + clamped * 0.16, now, 0.25);
  }

  updateContinuous(physics, isPlaying, avalancheIntensity = 0, isIntro = false) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    const crashed = Boolean(physics && physics.crashed);

    if (!this.enabled || (!isPlaying && !isIntro)) {
      this.windGain.gain.setTargetAtTime(0.0, now, 0.12);
      this.carveGain.gain.setTargetAtTime(0.0, now, 0.08);
      this.surfGain.gain.setTargetAtTime(0.0, now, 0.08);
      this._silenceAvalanche(now, 0.14);
      return;
    }

    const rawAvalanche = Number.isFinite(avalancheIntensity) ? avalancheIntensity : 0;

    if (isIntro) {
      // Cinematic look-back intro: strong avalanche roar even before moving
      const introIntensity = rawAvalanche > 0
        ? Math.max(0.75, Math.min(0.9, rawAvalanche))
        : 0.84;
      const spdNorm = physics ? Math.min(1, (physics.speed || 0) / 82) : 0;
      this.windGain.gain.setTargetAtTime(0.06 + spdNorm * 0.16, now, 0.12);
      this.windFilter.frequency.setTargetAtTime(360 + spdNorm * 900, now, 0.12);
      this.carveGain.gain.setTargetAtTime(0.0, now, 0.08);
      this.surfGain.gain.setTargetAtTime(0.0, now, 0.08);
      this._updateAvalanche(introIntensity, now, 0.22);
      return;
    }

    if (crashed) {
      this.windGain.gain.setTargetAtTime(0.0, now, 0.12);
      this.carveGain.gain.setTargetAtTime(0.0, now, 0.08);
      this.surfGain.gain.setTargetAtTime(0.0, now, 0.08);
      this._silenceAvalanche(now, 0.5);
      return;
    }

    this._updateAvalanche(rawAvalanche, now, 0.16);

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
