export const WORLD = {
  SLOPE_GRADE: 0.215,          // ~12.1 deg scenic alpine slope (keeps speed controllable & grounded!)
  CANYON_HALF_WIDTH: 70,       // Playable mountain valley width
  CHUNK_LENGTH: 140,
  CHUNKS_AHEAD: 6,
  CHUNKS_BEHIND: 1,
  GRAVITY: 33.5,               // Sweet-spot gravity: juicy trick & ramp air without orbiting above the map!
  UPS_SCALE: 20.0,             // 1 m/s = 20 Source u/s
};

export const SURF_PHYSICS = {
  // Source Engine Standable Threshold (gamemovement.cpp: normal.y >= 0.70 is standable ground, < 0.70 is SURF!)
  STANDABLE_NORMAL_Y: 0.70,

  // Exact Source Engine AirMove / AirAccelerate constants (crisp, responsive CS-surf air gain!)
  SV_AIRACCELERATE: 185.0,
  AIR_WISH_SPEED: 16.5,        // 330 u/s uncapped wishspeed
  AIR_SPEED_CAP: 1.60,         // 32 u/s cap for punchy air-strafe acceleration
  AIR_DRAG_THRESHOLD: 46.0,    // Above ~165 km/h, gentle wind drag keeps speed readable & hittable
  AIR_HIGH_SPEED_DRAG: 0.0085, // Progressive aerodynamic drag at top surf speeds
  MAX_VELOCITY: 78.0,          // ~280 km/h / 1560 u/s blistering top speed cap

  // Turnbinds (+left / +right via Q/E or ArrowLeft/ArrowRight) & Mouse sensitivity
  TURN_BIND_YAWSPEED: 1.55,    // Smooth Source cl_yawspeed (rad/s) matched to optimal air-strafe curve rate
  MOUSE_SENSITIVITY: 0.0022,

  // Ground snow carving (planted, controlled alpine speeds: ~90-150 km/h)
  SNOW_BASE_DRAG: 0.0082,      // Realistic snow + wind drag so you don't run away downhill
  SNOW_CARVE_GRIP: 10.5,       // Crisp edge bite
  SNOW_STEER_ACCEL: 33.0,
  TUCK_BOOST: 11.2,            // W on snow: punchy aerodynamic tuck
  BRAKE_DRAG: 4.5,             // S on snow: strong responsive speed check
  MAX_SNOW_SPEED: 42.0,        // ~151 km/h max cruising snow speed
  GROUND_STICK_DIST: 1.55,     // Hug gentle snow contours unless intentionally jumping/hitting a kicker

  // Low-end recovery acceleration curve (makes getting back up to groove speed snappy without raising top speed!)
  GROOVE_SPEED: 38.0,          // ~137 km/h / 760 u/s: sweet-spot flow speed where surf feels great
  LOW_END_SNOW_BOOST: 16.5,    // Extra downhill acceleration at low speeds (tapers smoothly to 0 at GROOVE_SPEED)
  LOW_END_SURF_BOOST: 20.0,    // Extra ramp-tangent flow boost when boarding/surfing a ramp at low speed
  LOW_END_AIR_BONUS: 1.35,     // Extra multiplier on synced air-strafe speed gain when below GROOVE_SPEED

  // Ramp boarding & exit polish
  SURF_LIP_LAUNCH_BOOST: 2.0,  // Crisp juicy pop off ramp exit into the next ramp/ring arc
  SURF_OVERBOUNCE: 1.0,        // Source ClipVelocity overbounce = 1.0 (pure parallel slide)
  SURF_RAMP_DRAG: 0.032,       // Light pacing drag at extreme ramp speed so ramps stay readable

  JUMP_COYOTE_TIME: 0.14,
  JUMP_BUFFER_TIME: 0.14,
};

export const RIDER_PROFILES = {
  snowboard: {
    id: 'snowboard',
    name: 'SNOWBOARD',
    carveGrip: 0.98,
    tuckBonus: 0.94,
    jumpImpulse: 13.4,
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
    jumpImpulse: 12.6,
    airAccelScale: 1.16,
    spinRate: 5.0,
    flipRate: 4.7,
    trickMultiplier: 1.0,
    grabs: ['MUTE GRAB', 'SAFETY GRAB', 'JAPAN AIR', 'SPREAD EAGLE', 'TAIL GRAB'],
  },
};
