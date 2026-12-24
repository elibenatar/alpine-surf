export const WORLD = {
  SLOPE_GRADE: 0.215,          // Default mountain pitch (overridden per map)
  CANYON_HALF_WIDTH: 70,       // Playable mountain valley width
  CHUNK_LENGTH: 140,
  CHUNKS_AHEAD: 6,
  CHUNKS_BEHIND: 1,
  GRAVITY: 33.5,               // Sweet-spot gravity: juicy trick & ramp air without orbiting above the map!
  UPS_SCALE: 20.0,             // 1 m/s = 20 Source u/s
};

export const MAPS = {
  glacier: {
    id: 'glacier',
    name: 'GLACIER PEAK',
    tier: 'TIER 1 · FLOW',
    icon: '🏔️',
    accent: '#38e8ff',
    desc: 'Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.',
    slopeGrade: 0.215,
    valleyAmp1: 24,
    valleyAmp2: 16,
    rollerScale: 1.0,
    treeDensity: 4,
    obstacleTheme: 'alpine',
    sky: { top: 0x164c8c, mid: 0x7ac1eb, horizon: 0xffe1c2, bg: 0x88c3ea, fog: 0x9ed0f0, fogDensity: 0.0022 },
    lights: { hemiSky: 0xdbf0ff, hemiGround: 0x5c7ca3, hemiInt: 0.95, sun: 0xfff1dc, sunInt: 1.85 },
    terrainColors: { bright: 0xf4f9ff, shadow: 0xcde2f7, track: 0xbce8ff, rock: 0x4b5d75, peakSnow: 0xeef6ff, peakTint: 0xffdfc4 },
    rampColors: { grad0: '#0f5580', grad1: '#279cd6', grad2: '#82ebff', chevron: 'rgba(225,252,255,0.44)', rail: '#c3fcff', emissive: 0x0c4264, edge: 0x62f2ff, edgeEmissive: 0x26d8ff, base: 0x5c8fb3 },
    ringColor: 0xffcf40,
    ringEmissive: 0xff9d00,
    snowColor: 0xffffff,
    aurora: false,
    patterns: ['wedge_chain', 'halfpipe_corridor', 'slalom_weave', 'powder_park', 'step_down_surf', 'ring_tunnel', 'curved_spiral_surf', 'bridge_overpass'],
  },

  cyber: {
    id: 'cyber',
    name: 'NEON CITADEL',
    tier: 'TIER 2 · PURE SURF',
    icon: '🌆',
    accent: '#ff4fd8',
    desc: 'Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.',
    slopeGrade: 0.222,
    valleyAmp1: 28,
    valleyAmp2: 20,
    rollerScale: 0.72,
    treeDensity: 3,
    obstacleTheme: 'crystal',
    sky: { top: 0x08071f, mid: 0x22144d, horizon: 0x8f2978, bg: 0x170e36, fog: 0x2a154d, fogDensity: 0.0023 },
    lights: { hemiSky: 0x82b7ff, hemiGround: 0x451a57, hemiInt: 0.9, sun: 0xff94e2, sunInt: 1.55 },
    terrainColors: { bright: 0x353b6e, shadow: 0x21244a, track: 0x2a457a, rock: 0x16142e, peakSnow: 0x5d4c9c, peakTint: 0xff5ec4 },
    rampColors: { grad0: '#2d0c59', grad1: '#7e1fa2', grad2: '#ff4fd8', chevron: 'rgba(80,245,255,0.62)', rail: '#4cf4ff', emissive: 0x380a5e, edge: 0x4cf4ff, edgeEmissive: 0x25e4ff, base: 0x24194a },
    ringColor: 0x4cf4ff,
    ringEmissive: 0x1ce0ff,
    snowColor: 0xffb8f0,
    aurora: false,
    patterns: ['slalom_weave', 'sky_bridge', 'halfpipe_corridor', 'step_down_surf', 'curved_spiral_surf', 'gap_transfer_chain', 'double_decker_surf', 'ring_tunnel'],
  },

  canyon: {
    id: 'canyon',
    name: 'SUNSET CANYON',
    tier: 'TIER 3 · BIG AIR',
    icon: '🌋',
    accent: '#ff9638',
    desc: 'Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.',
    slopeGrade: 0.236,
    valleyAmp1: 22,
    valleyAmp2: 14,
    rollerScale: 1.25,
    treeDensity: 4,
    obstacleTheme: 'canyon',
    sky: { top: 0x2a1b47, mid: 0xb84c52, horizon: 0xffbe6b, bg: 0xa64b52, fog: 0xd97d62, fogDensity: 0.0021 },
    lights: { hemiSky: 0xffd1a8, hemiGround: 0x5c3340, hemiInt: 0.95, sun: 0xffae52, sunInt: 2.0 },
    terrainColors: { bright: 0xffe9d9, shadow: 0xd9a79c, track: 0xffcfa8, rock: 0x4f3538, peakSnow: 0xffdec4, peakTint: 0xff8c42 },
    rampColors: { grad0: '#78290f', grad1: '#d96b1f', grad2: '#ffd166', chevron: 'rgba(255,248,220,0.52)', rail: '#fff0b3', emissive: 0x592208, edge: 0xffd166, edgeEmissive: 0xff9914, base: 0x693d35 },
    ringColor: 0x38e8ff,
    ringEmissive: 0x17bfff,
    snowColor: 0xffe4cc,
    aurora: false,
    patterns: ['powder_park', 'canyon_mega_kickers', 'halfpipe_corridor', 'bridge_overpass', 'sky_bridge', 'step_down_surf', 'curved_spiral_surf'],
  },

  aurora: {
    id: 'aurora',
    name: 'AURORA SUMMIT',
    tier: 'TIER 4 · EXPERT',
    icon: '🌌',
    accent: '#4dffb8',
    desc: 'Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.',
    slopeGrade: 0.23,
    valleyAmp1: 35,
    valleyAmp2: 24,
    rollerScale: 1.05,
    treeDensity: 5,
    obstacleTheme: 'arctic',
    sky: { top: 0x04121f, mid: 0x0a2e3d, horizon: 0x1d6b66, bg: 0x092433, fog: 0x0f3b47, fogDensity: 0.0022 },
    lights: { hemiSky: 0x99ffdf, hemiGround: 0x1d3f54, hemiInt: 0.92, sun: 0x7effd4, sunInt: 1.5 },
    terrainColors: { bright: 0xd9f2f7, shadow: 0x89b3c4, track: 0x9be8dc, rock: 0x1c3547, peakSnow: 0xc2f0eb, peakTint: 0x4dffb8 },
    rampColors: { grad0: '#084c45', grad1: '#149e82', grad2: '#6bffcc', chevron: 'rgba(220,255,245,0.52)', rail: '#b5ffea', emissive: 0x084237, edge: 0x4dffb8, edgeEmissive: 0x1ee69a, base: 0x204d57 },
    ringColor: 0xffcf40,
    ringEmissive: 0xffaa00,
    snowColor: 0xccfff0,
    aurora: true,
    patterns: ['slalom_weave', 'sky_bridge', 'step_down_surf', 'ring_tunnel', 'curved_spiral_surf', 'gap_transfer_chain', 'double_decker_surf', 'bridge_overpass'],
  },

  gauntlet: {
    id: 'gauntlet',
    name: 'ALPINE GAUNTLET',
    tier: 'STAGE RUN',
    icon: '🏁',
    accent: '#ffbe3b',
    desc: 'Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!',
    mode: 'staged',
    slopeGrade: 0.222,
    valleyAmp1: 26,
    valleyAmp2: 18,
    rollerScale: 1.0,
    treeDensity: 6,
    obstacleTheme: 'alpine',
    sky: { top: 0x113a73, mid: 0x5ca9e6, horizon: 0xffe4b8, bg: 0x6eb6ea, fog: 0x94c9ee, fogDensity: 0.0021 },
    lights: { hemiSky: 0xe3f4ff, hemiGround: 0x4e6e96, hemiInt: 0.98, sun: 0xfff0d4, sunInt: 1.9 },
    terrainColors: { bright: 0xf7fbff, shadow: 0xc5ddf5, track: 0xb2e6ff, rock: 0x43566e, peakSnow: 0xf0f8ff, peakTint: 0xffd5a6 },
    rampColors: { grad0: '#0b4f7d', grad1: '#1d9ae0', grad2: '#75eeff', chevron: 'rgba(255,255,255,0.52)', rail: '#d4fcff', emissive: 0x0b4469, edge: 0x38e8ff, edgeEmissive: 0x1bd4ff, base: 0x4b7fa3 },
    ringColor: 0xffcf40,
    ringEmissive: 0xff9d00,
    snowColor: 0xffffff,
    aurora: false,
    patterns: [],
  },
};

export const MAP_ORDER = ['gauntlet', 'glacier', 'cyber', 'canyon', 'aurora'];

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
  SNOW_BASE_DRAG: 0.0082,
  SNOW_CARVE_GRIP: 10.5,
  SNOW_STEER_ACCEL: 33.0,
  TUCK_BOOST: 11.2,
  BRAKE_DRAG: 4.5,
  MAX_SNOW_SPEED: 42.0,
  GROUND_STICK_DIST: 1.55,

  // Low-end recovery acceleration curve (makes getting back up to groove speed snappy without raising top speed!)
  GROOVE_SPEED: 38.0,          // ~137 km/h / 760 u/s: sweet-spot flow speed where surf feels great
  LOW_END_SNOW_BOOST: 16.5,    // Extra downhill acceleration at low speeds (tapers smoothly to 0 at GROOVE_SPEED)
  LOW_END_SURF_BOOST: 20.0,    // Extra ramp-tangent flow boost when boarding/surfing a ramp at low speed
  LOW_END_AIR_BONUS: 1.35,     // Extra multiplier on synced air-strafe speed gain when below GROOVE_SPEED

  // Ramp boarding & exit polish
  SURF_LIP_LAUNCH_BOOST: 0.65,
  SURF_OVERBOUNCE: 1.0,
  SURF_RAMP_DRAG: 0.032,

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
    flipRate: 7.8,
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
    flipRate: 7.3,
    trickMultiplier: 1.0,
    grabs: ['MUTE GRAB', 'SAFETY GRAB', 'JAPAN AIR', 'SPREAD EAGLE', 'TAIL GRAB'],
  },
};

/**
 * Single source of truth for Alpine Gauntlet chunk archetypes.
 * Adding a new downhill or surf chunk here automatically adds it to the menu's Advanced selector!
 */
export const GAUNTLET_CHUNKS = {
  downhill: [
    { idx: 0, id: 'timberline', name: 'TIMBERLINE GLADES', icon: '🌲', desc: 'Dense pines, flagged trail & side-path logs' },
    { idx: 1, id: 'terrain_park', name: 'TERRAIN PARK', icon: '🏂', desc: 'All 8 rail shapes, twin & staggered combos & kickers' },
    { idx: 2, id: 'boulder_run', name: 'BOULDER RUN', icon: '🪨', desc: 'Sculpted rock ridge, boulder-gap jumps, chute berms & avalanche logs' },
    { idx: 3, id: 'halfpipe_canyon', name: 'HALFPIPE CANYON', icon: '🛹', desc: 'Sculpted superpipe, twin surf walls, lip rings & coping rails' },
    { idx: 4, id: 'glacier_moguls', name: 'GLACIER MOGULS', icon: '🧊', desc: 'Icy mogul rollers, bump kickers & ice shards' },
    { idx: 5, id: 'mega_airline', name: 'MEGA AIRLINE', icon: '🚀', desc: 'Championship big-air jump line & stacked rings' },
    { idx: 6, id: 'birch_run', name: 'BIRCH RUN', icon: '🍂', desc: 'Asymmetric dual-fork birch glades & island carving' },
    { idx: 7, id: 'night_slalom', name: 'NIGHT SLALOM', icon: '🌙', desc: 'Aurora night race chute, hairpin chicanes & side rails' },
    { idx: 8, id: 'timber_labyrinth', name: 'TIMBER LABYRINTH', icon: '🌿', desc: 'Tightly packed old-growth forest with 5 interweaving maze paths' },
    { idx: 9, id: 'cityscape_park', name: 'CITYSCAPE PARK', icon: '🏙️', desc: 'Hillside residential park with terraced staircases, grind handrails & glowing streetlamps' },
    { idx: 10, id: 'skating_promenade', name: 'SKATING PROMENADE', icon: '⛸️', desc: 'Frozen urban canal skateway with stone footbridges, warming huts, rink rails & animated skaters' },
  ],
  surf: [
    { idx: 0, id: 'cloud_chasm', name: 'CLOUD CHASM', icon: '☁️', desc: 'Floating surf walls over clouds' },
    { idx: 1, id: 'neon_void', name: 'NEON VOID', icon: '🟣', desc: 'Curved spiral arcs over plasma abyss' },
    { idx: 2, id: 'lava_rift', name: 'LAVA RIFT', icon: '🔥', desc: 'Double-decker walls over magma' },
    { idx: 3, id: 'aurora_abyss', name: 'AURORA ABYSS', icon: '🌌', desc: 'Emerald surf canyon under northern lights' },
    { idx: 4, id: 'sky_bridge', name: 'SKY BRIDGE', icon: '🌉', desc: 'High-altitude spine wedges over golden clouds' },
    { idx: 5, id: 'crystal_canyon', name: 'CRYSTAL CANYON', icon: '💎', desc: 'Twin-wall prismatic surf corridor' },
    { idx: 6, id: 'storm_abyss', name: 'STORM ABYSS', icon: '⛈️', desc: 'Split high/low storm walls & lightning skies' },
    { idx: 7, id: 'golden_spiral', name: 'GOLDEN SPIRAL', icon: '🌀', desc: 'Giant sweeping S-curve sunset surf arcs' },
    { idx: 8, id: 'zero_g_rings', name: 'ZERO-G RINGS', icon: '🪐', desc: 'Cosmic nebula step-downs & ring tunnels' },
  ],
};

/**
 * Single source of truth for multiplayer Finish Arena themes.
 * Mirrors FINISH_THEMES exported by src/world/FinishArenaBuilder.js.
 */
export const FINISH_ARENAS = [
  { idx: 0, id: 'stadium', name: 'ALPINE STADIUM', icon: '🏟️', desc: 'Snow-packed Olympic amphitheater with grandstands & jumbotron' },
  { idx: 1, id: 'grandstands', name: 'GRANDSTANDS ARENA', icon: '🎪', desc: 'Festival finish corral with twin stands & cheering crowds' },
  { idx: 2, id: 'resort', name: 'SKI RESORT VILLAGE', icon: '🏨', desc: 'Alpine chalet village with timber lodges & swaying gondolas' },
  { idx: 3, id: 'worldcup', name: 'WORLD CUP ARENA', icon: '🌙', desc: 'Floodlit night World Cup bowl with sweeping sky beams' },
];
