# 🏔️ ALPINE SURF

A 3D third-person downhill ski & snowboarding freeride game with authentic **Source-engine Counter-Strike Surf (`surf_`)** movement, procedural alpine & urban downhill chunks, rail grinding, a relentless avalanche chase, **4 real-time graphics tiers**, and **zero-download Peer-to-Peer multiplayer races** with AI bots and alpine items — built with **Three.js**, **PeerJS**, and **Vite**.

### 👉 [**Play Live on GitHub Pages**](https://elibenatar.github.io/alpine-surf/)

---

## ✨ Key Features

### 🏂 Game Modes
- **Single Player — Alpine Gauntlet**: Outrun a tumbling avalanche across endless alternating stages of procedural downhill trails and suspended CS-Surf chasms. Chain tricks, grabs, spins, flips, boost rings, and end-of-rail perfect pops for massive score multipliers, or use **⚙ Advanced** to pick specific chunks.
- **Multiplayer Race Rooms (PeerJS — No Downloads)**: Host or join instant 4-letter race rooms via code or shareable invite link right in the browser.
  - **0–5 AI Bots** to fill out any lobby.
  - **2–4 Stage Fixed-Finish Races** capped by a 300 m **Finish Line Arena**.
  - **Host Course Configurator**: Random non-repeating chunks by default, per-stage custom chunk selection, finish arena picker, and a **Ski Chunks Only** toggle.
  - **Slipstream Drafting**, compact live place counter, and a color-coded vertical progress bar marking downhill, striped surf, and gold finish sections.
- **Debug Single-Chunk Tester (`⚙`)**: Click the top-right gear icon on the title screen to drop straight into any individual downhill chunk, surf chasm, or finish arena on Snowboard or Skier.

### 🧊 Authentic Source CS-Surf & Freeride Physics
- **Source `gamemovement.cpp` Surf Mechanics**: Steep 50° surf ramps (`normal.y < 0.70`), zero ground friction on ramp faces, `ClipVelocity` parallel sliding, and `AirAccelerate` (`sv_airaccelerate 185`, `32 u/s` cap) driven by `A`/`D` strafing + Mouse or `Q`/`E` turnbinds.
- **Rail & Log Grinding**: Auto-clip onto park rails, staircases, and forest logs with a live **End-Pop Timing Meter** beside the rider — hit `Space` / `POP` in the red boost zone near the end of the rail for huge air and bonus points.
- **Speed Tuck & Switchable Riders**: Hold `Shift` (or `TUCK` on mobile) to duck for extra speed on snow, surf ramps, and rails. Switch anytime between **Snowboarder** (stickier ramp surf, higher pop, bigger trick multiplier) and **Freeride Skier** (razor carving, faster downhill tuck, snappier air-strafe).

### 🎨 4 Real-Time Graphics Tiers (Press `Z` Anytime)
| Tier | Description |
| :--- | :--- |
| **🧱 Classic** | Ultra-fast, crisp low-poly WebGL rendering. |
| **✨ Enhanced** *(Default)* | Atmospheric sky lighting, GTAO ambient occlusion, volumetric sun god-rays, and high-speed wind streaks. |
| **🌟 Super** | Linear HDR pipeline, procedural PBR normal/roughness maps, HDRI lighting, screen-space reflections (SSR), Halton TAA, subtle velocity motion blur, and punchy AgX tone mapping. |
| **🔥 Extreme** | Photorealistic voxel/PBR layer with 512px procedural albedo/normal/roughness/height maps, edge-bevel catchlights, physical Rayleigh+Mie sky dome with volumetric clouds, dual-radius crease SSAO, animated Fresnel meltwater pools, and GPU-instanced surface clutter. |

---

## 🗺️ Courses & Arenas

### Downhill Chunks (10)
| Chunk | Highlights |
| :--- | :--- |
| 🌲 **Timberline Glades** | Flagged alpine pine trails with off-path side logs and rolling snowfields |
| 🏂 **Terrain Park** | All 8 rail shapes, twin & staggered rail combos, and big park kickers |
| 🪨 **Boulder Run** | Sculpted granite spine, boulder-gap big-air line, rockslide chute berms & dodge boulders |
| 🛹 **Halfpipe Canyon** | True sculpted U-shaped superpipe with twin surf walls, lip rings & coping rails |
| 🧊 **Glacier Moguls** | Icy mogul rollers, bump kickers & glacial ice shards |
| 🚀 **Mega Airline** | Championship big-air jump line with stacked aerial boost rings |
| 🍂 **Birch Run** | Asymmetric dual-fork birch glades & island carving |
| 🌙 **Night Slalom** | Aurora night race chute with hairpin chicanes & illuminated side rails |
| 🌿 **Timber Labyrinth** | Tightly packed old-growth forest maze with 5 interweaving paths (GPU-instanced) |
| 🏙️ **Cityscape Park** | Twilight hillside residential park with terraced concrete staircases, grindable handrails, streetlamps, gazebos & snow-roofed townhomes |

### Suspended CS-Surf Chasms (9)
☁️ **Cloud Chasm** · 🟣 **Neon Void** · 🔥 **Lava Rift** · 🌌 **Aurora Abyss** · 🌉 **Sky Bridge** · 💎 **Crystal Canyon** · ⛈️ **Storm Abyss** · 🌀 **Golden Spiral** · 🪐 **Zero-G Rings**

### Multiplayer Finish Arenas (4)
🏟️ **Alpine Stadium** · 🎪 **Grandstands Arena** · 🏨 **Ski Resort Village** · 🌙 **World Cup Arena**

---

## 🎁 Multiplayer Race Items (9)

| Item | Effect |
| :--- | :--- |
| ⚡ **Turbo Wax** | Instant high-speed boost burst |
| 🔥 **Triple Wax** *(×3)* | Three-charge rapid speed boost |
| 🛡️ **Ice Shield** | Blocks incoming snowballs and hazards |
| 💧 **Slush Drop** | Drops a slowing slush puddle behind you |
| 🟢 **Frost Ball** | Fast straight-line snowball projectile |
| 🔴 **Seeker Ball** | Homing snowball that locks onto the racer ahead |
| 🔵 **Avalanche Orb** | Hunts down the race leader with an explosive snow blast |
| 🌈 **Aura Star** | Temporary invincibility (smashes right through trees/obstacles) + speed surge |
| 🚀 **Jet Rocket** | Attaches a thruster to your skis/board for high-speed boosted flight |

---

## 🎮 Controls

### Desktop
| Input | Action |
| :--- | :--- |
| **Mouse** (click canvas to lock) or `Q`/`E` / `←`/`→` | CS-Surf look & smooth turnbinds (`+left` / `+right`) |
| `A` / `D` | Pure CS-Surf lateral strafe (carve, ramp lock, air-strafe) |
| `W` / `S` or `↑` / `↓` | Tuck & brake on snow · Frontflip / Backflip mid-air *(Solo)* |
| `Shift` | Hold to **Duck / Speed Tuck** (snow, surf, rails) · Grab *(mid-air)* |
| `F` / `Right-Click` | Hold for mid-air trick grabs |
| `Space` | Ollie / Jump · **End-of-Rail Perfect Pop** |
| `C` / `Enter` / `Tab` | Use held race item *(Multiplayer)* |
| `Z` | Cycle graphics tier (`Classic → Enhanced → Super → Extreme`) |
| `R` | Instant restart *(Solo)* / Respawn on course *(Multiplayer)* |
| `Esc` / `P` · `H` | Pause menu · Toggle compact controls bar |

### Mobile (Portrait & Landscape — Auto-Detected)
- **Left Half (Floating Stick)**: Slide **◀ ▶** to carve, hug surf ramps (**Smart 1-Thumb Surf Flow Assist** automatically flows curved ramps), and air-strafe; slide **▲ ▼** to brake on snow or flip mid-air *(Solo)*.
- **Right Half (Virtual Mouse Trackpad)**: Drag smoothly like a mouse for 1:1 surf ramp aiming and mid-air strafe sync.
- **`TUCK` (Hold)**: Dedicated speed-tuck button on snow, surf ramps, and rails (doubles as mid-air grab).
- **`POP` / Double-Tap**: Compact jump button (or double-tap screen) to ollie off snow, ramp lips, and rail ends.
- **`ITEM` *(Multiplayer)***: Prime bottom-right thumb button for zero-latency item firing.

---

## 🛠️ Local Development & Build

Requires **Node.js 18+**.

```bash
# Install dependencies
npm install

# Start local Vite dev server
npm run dev

# Build production static bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```text
alpine-surf/
├── index.html                  # App shell, HUD, Solo/MP menus & Debug Chunk Tester
├── src/
│   ├── main.js                 # Game loop, camera, input, Solo/MP orchestration
│   ├── config.js               # Physics constants, rider profiles, chunk & arena catalogs
│   ├── style.css               # Responsive desktop & mobile HUD/menu styling
│   ├── physics/
│   │   └── SurfPhysics.js      # Source CS-Surf, carving, rail grind & tuck physics
│   ├── world/
│   │   ├── Terrain.js          # Procedural alpine valley mesh & snow heightfield
│   │   ├── SurfCourse.js       # Staged course orchestrator & ramp/rail collision queries
│   │   ├── DownhillChunks.js   # 10 downhill chunk generators & GPU-instanced flora
│   │   ├── CityParkBuilder.js  # Cityscape Park terraced stairs, rails & townhomes
│   │   ├── SurfChunks.js       # 9 suspended CS-Surf chasm themes
│   │   ├── FinishArenaBuilder.js # 4 300m multiplayer finish line arenas
│   │   ├── PropFactory.js      # Modular trees, rocks, rails, logs & ramps
│   │   └── Avalanche.js        # Tumbling blocky snow-wall avalanche simulation
│   ├── graphics/
│   │   ├── SuperPipeline.js    # Linear HDR, PBR, SSR, TAA & motion blur ("Super" tier)
│   │   ├── ExtremePipeline.js  # Photorealistic procedural PBR & physical sky ("Extreme" tier)
│   │   ├── ProceduralTextures.js # 512px PBR texture generator
│   │   └── VolumetricLighting.js # Crepuscular sun god-rays post-process
│   ├── input/
│   │   └── TouchController.js  # Hybrid dual-zone mobile touch & virtual mouse controller
│   ├── items/
│   │   └── RaceItemSystem.js   # Item boxes, projectiles, Aura Star, Jet Rocket & drafting
│   ├── net/
│   │   ├── MultiplayerManager.js # PeerJS room hosting, state sync & item replication
│   │   └── BotController.js    # Autonomous racing & item-using AI bots
│   ├── entities/
│   │   ├── RiderMesh.js        # Snowboarder/Skier character rigs, rocket thruster & FX
│   │   └── RemoteRiders.js     # Interpolated remote player & bot meshes with nameplates
│   ├── ui/
│   │   └── HUD.js              # Score, speedometer, race progress bar, rail meter & lobbies
│   ├── vfx/
│   │   └── Particles.js        # Snow spray, rail sparks, ring bursts & rocket flames
│   └── audio/
│       └── SoundEngine.js      # Procedural Web Audio wind, carve, rail & item synth
└── package.json
```
