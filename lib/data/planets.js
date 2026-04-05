// ─────────────────────────────────────────────────────────
// PLANET DATA  —  all values are real astronomical data,
// distances / radii are aesthetically scaled for the scene.
// ─────────────────────────────────────────────────────────

// Earth completes one orbit every 60 s at timeMultiplier = 1
export const EARTH_ORBIT_SECONDS = 60;

// Sun visual radius in scene units
export const SUN_RADIUS = 3.5;

// Light-source position (origin)
export const SUN_POSITION = [0, 0, 0];

export const PLANETS = [
  {
    id: 'mercury',
    name: 'Mercury',
    radius: 0.15,
    distance: 8,          // semi-major axis (scene units)
    eccentricity: 0.206,
    orbitalPeriod: 0.241, // Earth years
    rotationPeriod: 58.65,// Earth days
    axialTilt: 0.034,     // degrees
    color: '#a8a8a8',
    emissive: '#1a1a1a',
    roughness: 0.9,
    metalness: 0.05,
    atmosphereColor: null,
    ringData: null,
    description: 'The smallest planet and closest to the Sun. Its surface is heavily cratered.',
    facts: {
      diameter: '4,879 km',
      mass: '3.30 × 10²³ kg',
      gravity: '3.7 m/s²',
      temperature: '−180 °C to 430 °C',
      moons: '0',
      dayLength: '58.6 Earth days',
      yearLength: '87.97 Earth days',
    },
    moons: [],
  },

  {
    id: 'venus',
    name: 'Venus',
    radius: 0.35,
    distance: 13,
    eccentricity: 0.007,
    orbitalPeriod: 0.615,
    rotationPeriod: -243,  // negative = retrograde
    axialTilt: 177.4,
    color: '#e8c87a',
    emissive: '#302000',
    roughness: 0.7,
    metalness: 0.0,
    atmosphereColor: '#e8a040',
    ringData: null,
    description: 'The hottest planet, wrapped in a thick toxic atmosphere of CO₂ and sulfuric acid clouds.',
    facts: {
      diameter: '12,104 km',
      mass: '4.87 × 10²⁴ kg',
      gravity: '8.87 m/s²',
      temperature: '462 °C (average)',
      moons: '0',
      dayLength: '243 Earth days (retrograde)',
      yearLength: '225 Earth days',
    },
    moons: [],
  },

  {
    id: 'earth',
    name: 'Earth',
    radius: 0.38,
    distance: 18,
    eccentricity: 0.017,
    orbitalPeriod: 1.0,
    rotationPeriod: 1.0,
    axialTilt: 23.4,
    color: '#2a6fc8',
    emissive: '#000820',
    roughness: 0.65,
    metalness: 0.0,
    atmosphereColor: '#4090ff',
    ringData: null,
    description: 'Our home — the only known planet to harbor life, with liquid water and a protective magnetic field.',
    facts: {
      diameter: '12,742 km',
      mass: '5.97 × 10²⁴ kg',
      gravity: '9.81 m/s²',
      temperature: '−88 °C to 58 °C',
      moons: '1',
      dayLength: '24 hours',
      yearLength: '365.25 days',
    },
    moons: [
      {
        id: 'moon',
        name: 'Moon',
        radius: 0.10,
        distance: 1.2,
        orbitalPeriod: 27.3 / 365.25,
        color: '#a0a0a0',
        roughness: 0.9,
      },
    ],
  },

  {
    id: 'mars',
    name: 'Mars',
    radius: 0.22,
    distance: 26,
    eccentricity: 0.093,
    orbitalPeriod: 1.881,
    rotationPeriod: 1.03,
    axialTilt: 25.2,
    color: '#c1440e',
    emissive: '#1a0500',
    roughness: 0.85,
    metalness: 0.05,
    atmosphereColor: '#c06030',
    ringData: null,
    description: 'The Red Planet — home to the largest volcano and canyon in the solar system.',
    facts: {
      diameter: '6,779 km',
      mass: '6.39 × 10²³ kg',
      gravity: '3.72 m/s²',
      temperature: '−143 °C to 35 °C',
      moons: '2',
      dayLength: '24 h 37 min',
      yearLength: '686.97 Earth days',
    },
    moons: [
      { id: 'phobos', name: 'Phobos', radius: 0.05, distance: 0.7, orbitalPeriod: 0.000085, color: '#888' },
      { id: 'deimos', name: 'Deimos', radius: 0.04, distance: 1.1, orbitalPeriod: 0.000173, color: '#999' },
    ],
  },

  {
    id: 'jupiter',
    name: 'Jupiter',
    radius: 1.6,
    distance: 48,
    eccentricity: 0.049,
    orbitalPeriod: 11.86,
    rotationPeriod: 0.415, // very fast
    axialTilt: 3.1,
    color: '#c88b3a',
    emissive: '#100500',
    roughness: 0.6,
    metalness: 0.0,
    atmosphereColor: null,
    ringData: null,
    isGasGiant: true,
    description: 'The largest planet — a gas giant with the iconic Great Red Spot, a storm larger than Earth.',
    facts: {
      diameter: '139,820 km',
      mass: '1.90 × 10²⁷ kg',
      gravity: '24.79 m/s²',
      temperature: '−108 °C (cloud tops)',
      moons: '95',
      dayLength: '9 h 56 min',
      yearLength: '11.86 Earth years',
    },
    moons: [
      { id: 'io',       name: 'Io',       radius: 0.10, distance: 2.6, orbitalPeriod: 1.77   / 365.25, color: '#e8d060' },
      { id: 'europa',   name: 'Europa',   radius: 0.09, distance: 3.4, orbitalPeriod: 3.55   / 365.25, color: '#c8b898' },
      { id: 'ganymede', name: 'Ganymede', radius: 0.13, distance: 4.5, orbitalPeriod: 7.16   / 365.25, color: '#a09070' },
      { id: 'callisto', name: 'Callisto', radius: 0.12, distance: 5.8, orbitalPeriod: 16.69  / 365.25, color: '#706050' },
    ],
  },

  {
    id: 'saturn',
    name: 'Saturn',
    radius: 1.35,
    distance: 78,
    eccentricity: 0.057,
    orbitalPeriod: 29.46,
    rotationPeriod: 0.44,
    axialTilt: 26.7,
    color: '#e4d191',
    emissive: '#100e00',
    roughness: 0.55,
    metalness: 0.0,
    atmosphereColor: null,
    isGasGiant: true,
    ringData: {
      innerRadius: 1.8,   // relative to planet radius
      outerRadius: 3.2,
      color: '#c8b070',
      opacity: 0.85,
    },
    description: 'Famous for its stunning ring system, Saturn is the least dense planet — it could float on water.',
    facts: {
      diameter: '116,460 km',
      mass: '5.68 × 10²⁶ kg',
      gravity: '10.44 m/s²',
      temperature: '−178 °C (cloud tops)',
      moons: '146',
      dayLength: '10 h 42 min',
      yearLength: '29.46 Earth years',
    },
    moons: [
      { id: 'titan', name: 'Titan', radius: 0.12, distance: 4.5, orbitalPeriod: 15.95 / 365.25, color: '#d4a040' },
      { id: 'enceladus', name: 'Enceladus', radius: 0.06, distance: 2.8, orbitalPeriod: 1.37 / 365.25, color: '#e8f0ff' },
    ],
  },

  {
    id: 'uranus',
    name: 'Uranus',
    radius: 0.75,
    distance: 105,
    eccentricity: 0.046,
    orbitalPeriod: 84.01,
    rotationPeriod: -0.72, // retrograde
    axialTilt: 97.8,       // extreme tilt — orbits on its side
    color: '#7de8e8',
    emissive: '#001818',
    roughness: 0.5,
    metalness: 0.0,
    atmosphereColor: '#40d0d0',
    ringData: {
      innerRadius: 1.6,
      outerRadius: 2.2,
      color: '#80c0c8',
      opacity: 0.4,
    },
    isIceGiant: true,
    description: 'An ice giant that rotates on its side with a 98° axial tilt — possibly from an ancient collision.',
    facts: {
      diameter: '50,724 km',
      mass: '8.68 × 10²⁵ kg',
      gravity: '8.87 m/s²',
      temperature: '−224 °C',
      moons: '28',
      dayLength: '17 h 14 min (retrograde)',
      yearLength: '84.01 Earth years',
    },
    moons: [
      { id: 'titania', name: 'Titania', radius: 0.07, distance: 2.5, orbitalPeriod: 8.71 / 365.25, color: '#a8a8b8' },
      { id: 'oberon',  name: 'Oberon',  radius: 0.07, distance: 3.2, orbitalPeriod: 13.5 / 365.25, color: '#989898' },
    ],
  },

  {
    id: 'neptune',
    name: 'Neptune',
    radius: 0.7,
    distance: 130,
    eccentricity: 0.010,
    orbitalPeriod: 164.8,
    rotationPeriod: 0.67,
    axialTilt: 28.3,
    color: '#3060f0',
    emissive: '#000520',
    roughness: 0.5,
    metalness: 0.0,
    atmosphereColor: '#2040e0',
    ringData: null,
    isIceGiant: true,
    description: 'The windiest planet — winds reach 2,100 km/h. It has the largest storm in the solar system.',
    facts: {
      diameter: '49,244 km',
      mass: '1.02 × 10²⁶ kg',
      gravity: '11.15 m/s²',
      temperature: '−218 °C',
      moons: '16',
      dayLength: '16 h 6 min',
      yearLength: '164.8 Earth years',
    },
    moons: [
      { id: 'triton', name: 'Triton', radius: 0.09, distance: 2.4, orbitalPeriod: -5.88 / 365.25, color: '#c0d8e8' },
    ],
  },
];

// ── Asteroid belt ────────────────────────────────────────
export const ASTEROID_BELT = {
  innerRadius: 28,
  outerRadius: 40,
  count: 1800,
  ySpread: 1.2,
};

// ── Comet data ───────────────────────────────────────────
export const COMET = {
  semiMajorAxis: 100,
  eccentricity: 0.97,
  inclination: 20,   // degrees
  orbitalPeriod: 30, // relative years
  color: '#c0e8ff',
};
