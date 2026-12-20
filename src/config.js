export const WORLD = {
  SLOPE_GRADE: 0.295,          // ~16.4 deg average mountain pitch
  CANYON_HALF_WIDTH: 68,       // Playable mountain valley width
  CHUNK_LENGTH: 140,
  CHUNKS_AHEAD: 6,
  CHUNKS_BEHIND: 1,
  GRAVITY: 26.5,
  UPS_SCALE: 20.0,             // Convert m/s to Source-engine u/s feel
};

export const SURF_PHYSICS = {
  // Ground snow carving
  SNOW_BASE_DRAG: 0.0042,      // Quadratic air drag
  SNOW_CARVE_GRIP: 8.5,        // Lateral edge bite on powder
  SNOW_STEER_ACCEL: 34.0,      // Carving sideways force
  TUCK_BOOST: 12.0,            // Extra downhill acceleration when tucking (W)
  BRAKE_DRAG: 3.4,             // Speed check drag when holding S on snow
  MAX_SNOW_SPEED: 62.0,

  // CS-Surf Ramp Mechanics
  SURF_MIN_NORMAL_Y: 0.30,     // Steepest surfable wall
  SURF_MAX_NORMAL_Y: 0.86,     // Minimum slope angle (~30 deg) to trigger SURF mode
  SURF_FRICTION: 0.015,        // Ultra-low glacial ice friction when surfing
  SURF_STRAFE_ACCEL: 52.0,     // Strafe force into ramp to hold height & accelerate
  SURF_DOWNHILL_BOOST: 18.0,   // Extra flow acceleration while cleanly surfing
  SURF_GRAVITY_SCALE: 0.56,    // Slightly reduced gravity on surf faces for buttery glide
  SURF_LIP_LAUNCH_BOOST: 4.5,  // Crisp pop when flicking off top edge of a ramp
  MAX_SURF_SPEED: 98.0,        // Blistering top speed (~350 km/h / ~1960 u/s)

  // Source-Engine Air-Strafing (sv_airaccelerate)
  AIR_ACCELERATE: 95.0,        // Classic Source high air-accel feel!
  AIR_WISH_CAP: 4.6,           // Source's famous low wishspeed cap (30 u/s equiv) that lets smooth turning generate huge speed!
  AIR_TURN_RATE_KB: 2.15,      // Keyboard yaw turn speed (rad/s)
  MOUSE_SENSITIVITY: 0.0023,   // Mouse X sensitivity for CS-surf looking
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
    surfAdhesion: 1.18,        // Stickier, butterier ramp surf
    airAccelBonus: 1.05,
    spinRate: 5.4,
    flipRate: 4.6,
    trickMultiplier: 1.15,
    grabs: ['INDY GRAB', 'MUTE GRAB', 'TAIL GRAB', 'METHOD AIR', 'MELON GRAB'],
  },
  skier: {
    id: 'skier',
    name: 'SKIER',
    carveGrip: 1.22,           // Razor-sharp slalom edges
    tuckBonus: 1.24,           // Faster downhill tuck
    jumpImpulse: 12.6,
    surfAdhesion: 1.0,
    airAccelBonus: 1.16,       // Snappier air-strafing
    spinRate: 5.0,
    flipRate: 4.3,
    trickMultiplier: 1.0,
    grabs: ['MUTE GRAB', 'SAFETY GRAB', 'JAPAN AIR', 'SPREAD EAGLE', 'TAIL GRAB'],
  },
};
