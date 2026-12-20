# ALPINE SURF

A 3D third-person downhill ski & snowboarding freeride game with Counter-Strike Surf (`surf_`) movement mechanics, built with Three.js and Vite.

## Features
- **CS-Surf Ramp Mechanics**: Analytical glacial surf wedges and walls with Source-inspired `PM_ClipVelocity` ramp sliding, strafe-into-ramp lock (`A`/`D`), clean surf catches, and top-lip launches.
- **Source-Style Air-Strafing**: `PM_AirAccelerate` air-curving lets you sweep smoothly between surf ramps and build speed mid-air.
- **Switchable Riders**: Play as a **Snowboarder** (stickier ramp surf, higher pop, higher trick multiplier) or **Freeride Skier** (sharper carving, faster downhill tuck, snappier air-strafe).
- **Tricks & Endless Alpine Valley**: Spins (180°–1080°+), frontflips/backflips, rider-specific grabs, floating boost rings, procedural terrain & pine forests, soft powder/ice VFX, and procedural Web Audio soundscape.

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
- **Click Canvas (or hold LMB + drag)** / `←` `→`: Steer & CS air-strafe look
- `A` / `D`: Carve on snow · Strafe into surf ramps · Air-strafe
- `W` / `S`: Tuck & brake (on snow) · Frontflip & Backflip (in air)
- `Space`: Ollie / pop
- `Shift` / `Right-Click` / `F`: Hold Grab in mid-air
- `R`: Restart run · `P` / `Esc`: Pause · `H`: Toggle controls bar
