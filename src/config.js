export const WORLD = {
  SLOPE_GRADE: 0.215,          // ~12.1 deg scenic alpine slope (keeps speed controllable & grounded!)
  CANYON_HALF_WIDTH: 70,       // Playable mountain valley width
  CHUNK_LENGTH: 140,
  CHUNKS_AHEAD: 6,
  CHUNKS_BEHIND: 1,
  GRAVITY: 38.0,               // Snappier grounded gravity so jumps arc cleanly into ramps instead of orbiting!
  UPS_SCALE: 20.0,             // 1 m/s = 20 Source u/s
};

export const SURF_PHYSICS = {
  // Source Engine Standable Threshold (gamemovement.cpp: normal.y >= 0.70 is standable ground, < 0.70 is SURF!)
  STANDABLE_NORMAL_Y: 0.70,

  // Exact Source Engine AirMove / AirAccelerate constants (keeps the snappy air-strafe feel!)
  SV_AIRACCELERATE: 150.0,
  AIR_WISH_SPEED: 15.0,        // 300 u/s uncapped wishspeed
  AIR_SPEED_CAP: 1.45,         // ~29 u/s cap for smooth controllable air-strafing
  AIR_DRAG_THRESHOLD: 40.0,    // Above ~144 km/h, gentle wind drag keeps speed readable & hittable
  AIR_HIGH_SPEED_DRAG: 0.011,  // Progressive aerodynamic drag at extreme speeds
  MAX_VELOCITY: 68.0,          // ~245 km/h / 1360 u/s blistering top speed cap

  // Turnbinds (+left / +right via Q/E or ArrowLeft/ArrowRight) & Mouse sensitivity
  TURN_BIND_YAWSPEED: 2.05,    // Smooth constant Source cl_yawspeed (rad/s)
  MOUSE_SENSITIVITY: 0.0022,

  // Ground snow carving (planted, controlled alpine speeds: ~85-135 km/h)
  SNOW_BASE_DRAG: 0.0095,      // Realistic snow + wind drag so you don't run away downhill
  SNOW_CARVE_GRIP: 10.5,       // Crisp edge bite
  SNOW_STEER_ACCEL: 32.0,
  TUCK_BOOST: 9.5,             // W on snow: controlled aerodynamic tuck
  BRAKE_DRAG: 4.5,             // S on snow: strong responsive speed check
  MAX_SNOW_SPEED: 38.0,        // ~137 km/h max cruising snow speed
  GROUND_STICK_DIST: 1.55,     // Hug gentle snow contours unless intentionally jumping/hitting a kicker

  // Ramp boarding & exit polish
  SURF_LIP_LAUNCH_BOOST: 1.1,  // Gentle crisp pop off ramp exit (no launching into orbit!)
  SURF_OVERBOUNCE: 1.0,        // Source ClipVelocity overbounce = 1.0 (pure parallel slide)
  SURF_RAMP_DRAG: 0.055,       // Subtle pacing drag at high ramp speed so ramps stay readable

  JUMP_COYOTE_TIME: 0.14,
  JUMP_BUFFER_TIME: 0.14,
};

export const RIDER_PROFILES = {
  snowboard: {
    id: 'snowboard',
    name: 'SNOWBOARD',
    carveGrip: 0.98,
    tuckBonus: 0.94,
    jumpImpulse: 12.2,
    airAccelScale: 1.08,
    spinRate: 5.4,
    flipRate: 5.1,             // Slightly snappier flips to match crisper grounded hangtime
    trickMultiplier: 1.15,
    grabs: ['INDY GRAB', 'MUTE GRAB', 'TAIL GRAB', 'METHOD AIR', 'MELON GRAB'],
  },
  skier: {
    id: 'skier',
    name: 'SKIER',
    carveGrip: 1.24,
    tuckBonus: 1.22,
    jumpImpulse: 11.4,
    airAccelScale: 1.16,
    spinRate: 5.0,
    flipRate: 4.7,
    trickMultiplier: 1.0,
    grabs: ['MUTE GRAB', 'SAFETY GRAB', 'JAPAN AIR', 'SPREAD EAGLE', 'TAIL GRAB'],
  },
};
