# ALPINE SURF

A 3D third-person downhill ski & snowboarding freeride game with Counter-Strike Surf (`surf_`) movement mechanics, built with Three.js and Vite.

**Play Live:** https://elibenatar.github.io/alpine-surf/

## Features
- **Elevated Start Drop-In Deck**: Spawn cleanly above the valley on an illuminated launch platform that drops you straight onto the left face of the first glacial surf ramp.
- **Authentic Source CS-Surf Mechanics (`gamemovement.cpp`)**: Steep 50° glacial surf ramps (`normal.y < 0.70`), zero ground friction on ramps, exact `ClipVelocity` parallel sliding, and `AirAccelerate` (`sv_airaccelerate 150`, 30 u/s cap) driven purely by `A`/`D` strafing + Mouse or `Q`/`E` turnbinds (`+left`/`+right`).
- **Switchable Riders**: Play as a **Snowboarder** (stickier ramp surf, higher pop, higher trick multiplier) or **Freeride Skier** (sharper carving, faster downhill tuck, snappier air-strafe).
- **Tricks & Endless Alpine Valley**: Spins (180°–1080°+), `W`/`S` frontflips & backflips (decoupled from CS surf strafing), rider-specific grabs, floating boost rings, procedural terrain & pine forests, soft powder/ice VFX, and procedural Web Audio soundscape.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Controls
### Desktop
- **Click Canvas (or hold LMB + drag)** / `Q` `E` / `←` `→`: CS-Surf look & turnbinds (`+left` / `+right`)
- `A` / `D`: Pure CS-Surf lateral strafe (carve, ramp lock, air-strafe)
- `W` / `S`: Frontflip & Backflip (in air) · Tuck & Brake (on snow)
- `Space`: Ollie / pop
- `Shift` / `Right-Click` / `F`: Hold Grab in mid-air
- `R`: Restart run · `P` / `Esc`: Pause · `H`: Toggle controls bar

### Mobile (Auto-Detected)
- **Hold & Slide Anywhere (Single Thumb)**:
  - **Left / Right**: Carve on snow, lock onto cyan surf ramps, and air-strafe zig-zag
  - **Up / Down**: Tuck / Brake on snow · Frontflip / Backflip in mid-air
- **POP** button (or **Double-Tap**): Ollie off snow or ramp lips
- **GRAB** button: Hold in mid-air for trick grabs
