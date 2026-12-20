export const WORLD = {
  SLOPE_GRADE: 0.295,          // ~16.4 deg average mountain pitch
  CANYON_HALF_WIDTH: 70,       // Playable mountain valley width
  CHUNK_LENGTH: 140,
  CHUNKS_AHEAD: 6,
  CHUNKS_BEHIND: 1,
  GRAVITY: 28.0,               // Crisp Source-like gravity scaled for alpine air tricks (~560 u/s^2)
  UPS_SCALE: 20.0,             // 1 m/s = 20 Source u/s
};

export const SURF_PHYSICS = {
  // Source Engine Standable Threshold (gamemovement.cpp: normal.y >= 0.70 is standable ground, < 0.70 is SURF!)
  STANDABLE_NORMAL_Y: 0.70,

  // Exact Source Engine AirMove / AirAccelerate constants (scaled by 1/UPS_SCALE = 1/20)
  // On classic CS surf servers: sv_airaccelerate = 150, wishspeed = 320 u/s, AIR_SPEED_CAP = 30 u/s
  SV_AIRACCELERATE: 150.0,
  AIR_WISH_SPEED: 16.0,        // 320 u/s uncapped wishspeed used in accelspeed = accel * wishspeed * dt
  AIR_SPEED_CAP: 1.5,          // 30 u/s cap used in addspeed = cap - vel.Dot(wishdir)
  MAX_VELOCITY: 115.0,         // 2300 u/s top speed cap

  // Turnbinds (+left / +right via Q/E or ArrowLeft/ArrowRight) & Mouse sensitivity
  TURN_BIND_YAWSPEED: 2.05,    // Smooth constant Source cl_yawspeed (rad/s) for flawless ramp/air curves
  MOUSE_SENSITIVITY: 0.0022,   // Direct 1:1 mouse yaw look

  // Ground snow carving (applies only on flat/standable snow where normal.y >= 0.70)
  SNOW_BASE_DRAG: 0.0038,
  SNOW_CARVE_GRIP: 8.8,
  SNOW_STEER_ACCEL: 34.0,
  TUCK_BOOST: 12.5,            // W on snow: aerodynamic tuck
  BRAKE_DRAG: 3.4,             // S on snow: speed check
  MAX_SNOW_SPEED: 64.0,

  // Ramp boarding & exit polish
  SURF_LIP_LAUNCH_BOOST: 3.6,  // Subtle clean flick when exiting a ramp crest
  SURF_OVERBOUNCE: 1.0,        // Source ClipVelocity overbounce = 1.0 (pure parallel slide)

  JUMP_COYOTE_TIME: 0.14,
  JUMP_BUFFER_TIME: 0.14,
};

export const RIDER_PROFILES = {
  snowboard: {
    id: 'snowboard',
    name: 'SNOWBOARD',
    carveGrip: 0.96,
    tuckBonus: 0.94,
    jumpImpulse: 13.8,
    airAccelScale: 1.08,       // Smooth sticky surf & air control
    spinRate: 5.4,
    flipRate: 4.8,
    trickMultiplier: 1.15,
    grabs: ['INDY GRAB', 'MUTE GRAB', 'TAIL GRAB', 'METHOD AIR', 'MELON GRAB'],
  },
  skier: {
    id: 'skier',
    name: 'SKIER',
    carveGrip: 1.24,           // Razor-sharp slalom edges on snow
    tuckBonus: 1.25,           // Faster downhill tuck
    jumpImpulse: 12.6,
    airAccelScale: 1.16,       // Snappier high-accel air-strafing
    spinRate: 5.0,
    flipRate: 4.4,
    trickMultiplier: 1.0,
    grabs: ['MUTE GRAB', 'SAFETY GRAB', 'JAPAN AIR', 'SPREAD EAGLE', 'TAIL GRAB'],
  },
};
