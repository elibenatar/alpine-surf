import * as THREE from 'three';
import {
  createPowderSpriteTexture,
  createSparkSpriteTexture,
} from '../graphics/ProceduralTextures.js';

/**
 * Lightweight high-FPS particle & snow-track system:
 * - Powder carving spray (billowing puffs in 'enhanced', crisp circles in 'classic')
 * - Additive hot glowing spark layer in 'enhanced' for rails, surf ice streaks, rings & perfect pops
 * - Burst particles for clean landings, ring boosts, and crashes
 * - Ambient drifting alpine snowflakes
 * - Carved ski/snowboard ribbon tracks on snow
 */
export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.graphicsMode = 'enhanced';

    // Pool of dynamic spray/snow particles
    this.maxParticles = 420;
    this.particles = [];
    this.cursor = 0;
    this.activeParticles = 0;

    const positions = new Float32Array(this.maxParticles * 3);
    const colors = new Float32Array(this.maxParticles * 3);

    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        active: false,
        x: 0, y: -9999, z: 0,
        vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1,
        r: 1, g: 1, b: 1,
      });
      positions[i * 3 + 1] = -9999;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.classicSpriteTex = this._createSoftCircleTexture();
    this.powderSpriteTex = createPowderSpriteTexture();
    this.sparkSpriteTex = createSparkSpriteTexture();
    this.spriteTex = this.classicSpriteTex;

    this.mat = new THREE.PointsMaterial({
      size: 1.35,
      map: this.powderSpriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      alphaTest: 0.02,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);

    // Second lightweight additive spark particle pool ('enhanced' mode only)
    this.maxSparks = 220;
    this.sparks = [];
    this.sparkCursor = 0;
    this.activeSparks = 0;

    const sparkPositions = new Float32Array(this.maxSparks * 3);
    const sparkColors = new Float32Array(this.maxSparks * 3);

    for (let i = 0; i < this.maxSparks; i++) {
      this.sparks.push({
        active: false,
        x: 0, y: -9999, z: 0,
        vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1,
        r: 1, g: 1, b: 1,
      });
      sparkPositions[i * 3 + 1] = -9999;
    }

    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    this.sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

    this.sparkMat = new THREE.PointsMaterial({
      size: 1.25,
      map: this.sparkSpriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.sparkPoints = new THREE.Points(this.sparkGeo, this.sparkMat);
    this.sparkPoints.frustumCulled = false;
    this.sparkPoints.visible = true;
    this.scene.add(this.sparkPoints);

    // Ambient snowfall surrounding camera (dynamically transitions Clear -> Light -> Medium!)
    this._initSnowfall();
    this.targetWeatherIntensity = 0.0; // 0 = clear, 0.42 = light, 1.0 = medium
    this.weatherIntensity = 0.0;

    // Persistent fading carve ribbon trail behind rider
    this._initTrail();
    this.surfSparkColor = 0x38e8ff;
  }

  setGraphicsMode(mode) {
    const next = mode === 'classic' ? 'classic' : 'enhanced';
    this.graphicsMode = next;
    if (next === 'enhanced') {
      this.mat.map = this.powderSpriteTex;
      this.mat.size = 1.35;
      this.mat.needsUpdate = true;
      this.sparkPoints.visible = true;
      this.activeSnowCap = this.snowCount;
    } else {
      this.mat.map = this.classicSpriteTex;
      this.mat.size = 1.05;
      this.mat.needsUpdate = true;
      this.sparkPoints.visible = false;
      this.activeSnowCap = this.classicSnowCount;
    }
    this._lastSnowFlakes = -1;
  }

  setWeather(mode) {
    if (mode === 'clear') this.targetWeatherIntensity = 0.0;
    else if (mode === 'light') this.targetWeatherIntensity = 0.42;
    else this.targetWeatherIntensity = 1.0;
  }

  setMapTheme(mapConfig) {
    if (!mapConfig) return;
    this.surfSparkColor = mapConfig.rampColors.edge;
    if (this.snowMat) {
      this.snowMat.color.setHex(mapConfig.snowColor ?? 0xffffff);
    }
  }

  _initSnowfall() {
    this.snowCount = 650;
    this.classicSnowCount = 420;
    this.activeSnowCap = this.snowCount;
    this._lastSnowFlakes = -1;
    const pos = new Float32Array(this.snowCount * 3);
    for (let i = 0; i < this.snowCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 115;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 62;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 115;
    }
    this.snowGeo = new THREE.BufferGeometry();
    this.snowGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.snowGeo.setDrawRange(0, 0);
    this.snowMat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: this.spriteTex,
      size: 0.58,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      alphaTest: 0.02,
    });
    this.snowPoints = new THREE.Points(this.snowGeo, this.snowMat);
    this.snowPoints.frustumCulled = false;
    this.scene.add(this.snowPoints);
  }

  _createSoftCircleTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.45, 'rgba(240,250,255,0.75)');
    g.addColorStop(1, 'rgba(220,245,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  _initTrail() {
    this.trailMax = 90;
    this.trailPts = new Array(this.trailMax);
    for (let i = 0; i < this.trailMax; i++) {
      this.trailPts[i] = { x: 0, y: 0, z: 0 };
    }
    this.trailHead = 0;
    this.trailCount = 0;
    const positions = new Float32Array(this.trailMax * 3);
    this.trailGeo = new THREE.BufferGeometry();
    this.trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.trailMat = new THREE.LineBasicMaterial({
      color: 0x6ceeff,
      transparent: true,
      opacity: 0.55,
    });
    this.trailLine = new THREE.Line(this.trailGeo, this.trailMat);
    this.trailLine.frustumCulled = false;
    this.scene.add(this.trailLine);
    this._trailTimer = 0;
  }

  reset() {
    const posArr = this.geo.attributes.position.array;
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles[i].active = false;
      posArr[i * 3 + 1] = -9999;
    }
    this.geo.attributes.position.needsUpdate = true;

    const sparkPosArr = this.sparkGeo.attributes.position.array;
    for (let i = 0; i < this.maxSparks; i++) {
      this.sparks[i].active = false;
      sparkPosArr[i * 3 + 1] = -9999;
    }
    this.sparkGeo.attributes.position.needsUpdate = true;

    this.cursor = 0;
    this.sparkCursor = 0;
    this.activeParticles = 0;
    this.activeSparks = 0;
    this._lastSnowFlakes = -1;
    this.trailHead = 0;
    this.trailCount = 0;
    this._trailTimer = 0;
    this.trailGeo.setDrawRange(0, 0);
  }

  spawn(x, y, z, vx, vy, vz, life, colorHex) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;

    if (!p.active) {
      p.active = true;
      this.activeParticles++;
    }
    p.x = x; p.y = y; p.z = z;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.life = life;
    p.maxLife = life;
    p.r = ((colorHex >> 16) & 255) / 255;
    p.g = ((colorHex >> 8) & 255) / 255;
    p.b = (colorHex & 255) / 255;
  }

  spawnSpark(x, y, z, vx, vy, vz, life, colorHex) {
    const s = this.sparks[this.sparkCursor];
    this.sparkCursor = (this.sparkCursor + 1) % this.maxSparks;

    if (!s.active) {
      s.active = true;
      this.activeSparks++;
    }
    s.x = x; s.y = y; s.z = z;
    s.vx = vx; s.vy = vy; s.vz = vz;
    s.life = life;
    s.maxLife = life;
    s.r = ((colorHex >> 16) & 255) / 255;
    s.g = ((colorHex >> 8) & 255) / 255;
    s.b = (colorHex & 255) / 255;
  }

  burstSparks(pos, count, colorHex, speed = 12) {
    if (this.graphicsMode !== 'enhanced') return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.2 + Math.random() * 0.95;
      const spd = (0.45 + Math.random() * 0.9) * speed;
      this.spawnSpark(
        pos.x + (Math.random() - 0.5) * 0.65,
        pos.y + (Math.random() - 0.5) * 0.45,
        pos.z + (Math.random() - 0.5) * 0.65,
        Math.cos(a) * spd,
        up * spd,
        Math.sin(a) * spd,
        0.28 + Math.random() * 0.36,
        i % 3 === 0 ? 0xffffff : colorHex
      );
    }
  }

  burst(pos, count, colorHex, speed = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.25 + Math.random() * 0.9;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      this.spawn(
        pos.x + (Math.random() - 0.5) * 0.8,
        pos.y + (Math.random() - 0.5) * 0.5,
        pos.z + (Math.random() - 0.5) * 0.8,
        Math.cos(a) * spd,
        up * spd,
        Math.sin(a) * spd,
        0.45 + Math.random() * 0.55,
        colorHex
      );
    }
    // Add glowing additive flare sparks for rings, perfect pops, rail locks, surf catches & stage transitions
    if (this.graphicsMode === 'enhanced' && colorHex !== 0xffffff && colorHex !== 0xeef8ff) {
      const sparkCount = Math.min(26, Math.max(8, Math.round(count * 0.65)));
      this.burstSparks(pos, sparkCount, colorHex, speed * 1.18);
    }
  }

  update(physics, dt) {
    const pos = physics.pos;
    const speed = physics.speed;
    const enhanced = this.graphicsMode === 'enhanced';

    // 1. Emit continuous powder spray (GROUND), cyan surf sparks (SURFING), or rail/log grind sparks (GRINDING)!
    if (!physics.crashed && speed > 10) {
      if (physics.state === 'GRINDING') {
        const isLog = physics.railType === 'log';
        const c1 = isLog ? 0xd9a773 : 0xffbe3b;
        const c2 = isLog ? 0xf4f9ff : 0xfff3b0;
        for (let i = 0; i < 4; i++) {
          this.spawn(
            pos.x + (Math.random() - 0.5) * 0.25,
            pos.y - 0.85,
            pos.z + (Math.random() - 0.5) * 0.25,
            (Math.random() - 0.5) * 7.5,
            2.2 + Math.random() * 4.2,
            physics.vel.z * 0.15 + 3 + Math.random() * 4,
            0.28 + Math.random() * 0.24,
            i % 2 === 0 ? c1 : c2
          );
        }
        if (enhanced) {
          const s1 = isLog ? 0xffb454 : 0xffcf40;
          const s2 = isLog ? 0xffe8c2 : 0xfff8d6;
          for (let i = 0; i < 4; i++) {
            this.spawnSpark(
              pos.x + (Math.random() - 0.5) * 0.22,
              pos.y - 0.86,
              pos.z + (Math.random() - 0.5) * 0.22,
              (Math.random() - 0.5) * 10.5,
              3.0 + Math.random() * 5.8,
              physics.vel.z * 0.2 + 4.5 + Math.random() * 6.5,
              0.2 + Math.random() * 0.22,
              i % 2 === 0 ? s1 : s2
            );
          }
        }
      } else if (physics.state === 'SURFING') {
        const count = physics.strafeSync > 0.35 ? 4 : 2;
        for (let i = 0; i < count; i++) {
          const col = i % 2 === 0 ? this.surfSparkColor : 0xd6faff;
          this.spawn(
            pos.x + (Math.random() - 0.5) * 0.5,
            pos.y - 0.65,
            pos.z + 0.3,
            physics.vel.x * 0.2 + physics.surfaceNormal.x * (3 + Math.random() * 4) + (Math.random() - 0.5) * 3,
            physics.surfaceNormal.y * (2 + Math.random() * 3.5),
            physics.vel.z * 0.2 + 3 + Math.random() * 4,
            0.35 + Math.random() * 0.3,
            col
          );
        }
        if (enhanced) {
          const sCount = physics.strafeSync > 0.35 ? 3 : 2;
          for (let i = 0; i < sCount; i++) {
            this.spawnSpark(
              pos.x + (Math.random() - 0.5) * 0.45,
              pos.y - 0.66,
              pos.z + 0.35,
              physics.vel.x * 0.24 + physics.surfaceNormal.x * (4 + Math.random() * 4.5) + (Math.random() - 0.5) * 3.5,
              physics.surfaceNormal.y * (2.6 + Math.random() * 3.8),
              physics.vel.z * 0.28 + 5 + Math.random() * 5.5,
              0.24 + Math.random() * 0.22,
              i % 2 === 0 ? this.surfSparkColor : 0xe4fcff
            );
          }
        }
      } else if (physics.state === 'GROUND') {
        const carveIntensity = Math.abs(physics.carveLean);
        const count = carveIntensity > 0.35 ? 3 : 1;
        for (let i = 0; i < count; i++) {
          const spraySide = -Math.sign(physics.carveLean || (Math.random() - 0.5));
          this.spawn(
            pos.x + (Math.random() - 0.5) * 0.7,
            pos.y - 0.72,
            pos.z + 0.4,
            physics.vel.x * 0.15 + spraySide * (2.5 + carveIntensity * 5.5) + (Math.random() - 0.5) * 2,
            1.8 + Math.random() * 3.0,
            physics.vel.z * 0.15 + 2.5 + Math.random() * 3,
            0.35 + Math.random() * 0.35,
            0xeef8ff
          );
        }
      }
    }

    // 2. Step dynamic spray/snow particles (early-exit & skip GPU upload when idle)
    if (this.activeParticles > 0) {
      const posArr = this.geo.attributes.position.array;
      const colArr = this.geo.attributes.color.array;
      let remaining = this.activeParticles;

      for (let i = 0; i < this.maxParticles; i++) {
        const p = this.particles[i];
        if (!p.active) continue;
        remaining--;

        p.life -= dt;
        if (p.life <= 0) {
          p.active = false;
          this.activeParticles--;
          posArr[i * 3 + 1] = -9999;
          if (remaining === 0) break;
          continue;
        }

        p.vy -= 14.0 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;

        const fade = p.life / p.maxLife;
        posArr[i * 3] = p.x;
        posArr[i * 3 + 1] = p.y;
        posArr[i * 3 + 2] = p.z;
        colArr[i * 3] = p.r * fade;
        colArr[i * 3 + 1] = p.g * fade;
        colArr[i * 3 + 2] = p.b * fade;
        if (remaining === 0) break;
      }

      this.geo.attributes.position.needsUpdate = true;
      this.geo.attributes.color.needsUpdate = true;
    }

    // 2b. Step additive spark particles (early-exit & skip GPU upload when activeSparks === 0)
    if (enhanced && this.activeSparks > 0) {
      const sPosArr = this.sparkGeo.attributes.position.array;
      const sColArr = this.sparkGeo.attributes.color.array;
      const drag = Math.max(0, 1 - 1.8 * dt);
      let remaining = this.activeSparks;

      for (let i = 0; i < this.maxSparks; i++) {
        const s = this.sparks[i];
        if (!s.active) continue;
        remaining--;

        s.life -= dt;
        if (s.life <= 0) {
          s.active = false;
          this.activeSparks--;
          sPosArr[i * 3 + 1] = -9999;
          if (remaining === 0) break;
          continue;
        }

        s.vx *= drag;
        s.vz *= drag;
        s.vy = s.vy * drag - 12.5 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;

        const fade = s.life / s.maxLife;
        const glow = fade * (0.75 + 0.55 * fade);
        sPosArr[i * 3] = s.x;
        sPosArr[i * 3 + 1] = s.y;
        sPosArr[i * 3 + 2] = s.z;
        sColArr[i * 3] = s.r * glow;
        sColArr[i * 3 + 1] = s.g * glow;
        sColArr[i * 3 + 2] = s.b * glow;
        if (remaining === 0) break;
      }

      this.sparkGeo.attributes.position.needsUpdate = true;
      this.sparkGeo.attributes.color.needsUpdate = true;
    }

    // 3. Smoothly transition ambient snowfall between Clear (0), Light (0.42), and Medium (1.0)!
    if (this.weatherIntensity !== this.targetWeatherIntensity) {
      this.weatherIntensity += (this.targetWeatherIntensity - this.weatherIntensity) * Math.min(1, dt * 0.85);
      if (Math.abs(this.targetWeatherIntensity - this.weatherIntensity) < 0.002) {
        this.weatherIntensity = this.targetWeatherIntensity;
      }
    }
    const activeFlakes = Math.round(this.weatherIntensity * this.activeSnowCap);
    if (activeFlakes !== this._lastSnowFlakes) {
      this._lastSnowFlakes = activeFlakes;
      this.snowGeo.setDrawRange(0, activeFlakes);
    }
    if (activeFlakes > 0 || this.snowMat.opacity > 0) {
      this.snowMat.opacity = Math.min(0.85, this.weatherIntensity * 0.9);
      this.snowMat.size = 0.48 + this.weatherIntensity * 0.24;
    }

    if (activeFlakes > 0) {
      const sArr = this.snowGeo.attributes.position.array;
      const windX = 1.6 + this.weatherIntensity * 5.2;
      const fallMult = 1.0 + this.weatherIntensity * 0.85;
      for (let i = 0; i < activeFlakes; i++) {
        let sx = sArr[i * 3];
        let sy = sArr[i * 3 + 1];
        let sz = sArr[i * 3 + 2];

        sy -= (4.4 + (i % 5) * 0.65) * fallMult * dt;
        sx += (Math.sin(sy * 0.25 + i) * 1.4 - windX) * dt;

        if (sx - pos.x > 57) sx -= 114;
        else if (sx - pos.x < -57) sx += 114;

        if (sy - pos.y > 31) sy -= 62;
        else if (sy - pos.y < -31) sy += 62;

        if (sz - pos.z > 57) sz -= 114;
        else if (sz - pos.z < -57) sz += 114;

        sArr[i * 3] = sx;
        sArr[i * 3 + 1] = sy;
        sArr[i * 3 + 2] = sz;
      }
      this.snowGeo.attributes.position.needsUpdate = true;
    }

    // 4. Update glowing flow ribbon trail (bright cyan while surfing/air-strafing!)
    this._trailTimer += dt;
    if (this._trailTimer >= 0.024 && !physics.crashed) {
      this._trailTimer = 0;
      const slot = this.trailPts[this.trailHead];
      slot.x = pos.x;
      slot.y = pos.y - 0.72;
      slot.z = pos.z;
      this.trailHead = (this.trailHead + 1) % this.trailMax;
      if (this.trailCount < this.trailMax) {
        this.trailCount++;
      }

      const tArr = this.trailGeo.attributes.position.array;
      const start = this.trailCount < this.trailMax ? 0 : this.trailHead;
      for (let i = 0; i < this.trailCount; i++) {
        const pt = this.trailPts[(start + i) % this.trailMax];
        tArr[i * 3] = pt.x;
        tArr[i * 3 + 1] = pt.y;
        tArr[i * 3 + 2] = pt.z;
      }
      this.trailGeo.attributes.position.needsUpdate = true;
      this.trailGeo.setDrawRange(0, this.trailCount);

      // Tint trail gold on rail grinds, active map color on surf, mint on air-strafe, soft white on snow
      if (physics.state === 'GRINDING') {
        this.trailMat.color.setHex(physics.railType === 'log' ? 0xd9a773 : 0xffbe3b);
        this.trailMat.opacity = 0.88;
      } else if (physics.state === 'SURFING') {
        this.trailMat.color.setHex(this.surfSparkColor);
        this.trailMat.opacity = 0.85;
      } else if (physics.state === 'AIRBORNE' && physics.strafeSync > 0.3) {
        this.trailMat.color.setHex(0x4dffb8);
        this.trailMat.opacity = 0.72;
      } else {
        this.trailMat.color.setHex(0xd6eeff);
        this.trailMat.opacity = 0.38;
      }
    }
  }
}
