// ─────────────────────────────────────────────────────────
// GLSL SHADERS
// ─────────────────────────────────────────────────────────

// ── Sun plasma shader ────────────────────────────────────
export const SUN_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SUN_FRAG = /* glsl */ `
  uniform float time;
  varying vec2 vUv;
  varying vec3 vNormal;

  // Hash / noise helpers
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1,0)), u.x),
      mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for(int i = 0; i < 6; i++) {
      v += a * noise(p);
      p = p * 2.1 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float n  = fbm(uv * 4.0 + vec2(time * 0.08, time * 0.05));
    float n2 = fbm(uv * 7.0 - vec2(time * 0.06, time * 0.03));
    float n3 = fbm(uv * 2.0 + n  + vec2(time * 0.04));

    vec3 bright = vec3(1.0, 0.92, 0.3);
    vec3 mid    = vec3(1.0, 0.45, 0.05);
    vec3 dark   = vec3(0.55, 0.08, 0.0);

    float blend = clamp(n3 * 1.4, 0.0, 1.0);
    vec3 col = mix(dark, mid, blend);
    col = mix(col, bright, clamp(n * 1.2, 0.0, 1.0));

    // Limb darkening
    float limb = pow(max(dot(vNormal, vec3(0,0,1)), 0.0), 0.4);
    col *= mix(0.6, 1.0, limb);

    // Bright hotspots
    col += vec3(1.0, 0.9, 0.5) * pow(n2, 3.0) * 0.6;

    gl_FragColor = vec4(col, 1.0);
  }
`;

// ── Sun corona / glow (additive shell) ──────────────────
export const CORONA_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vNormal  = normalize(normalMatrix * normal);
    vec4 mv  = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const CORONA_FRAG = /* glsl */ `
  uniform vec3 glowColor;
  uniform float intensity;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float fresnel = pow(1.0 - abs(dot(vNormal, vViewDir)), 2.5);
    gl_FragColor  = vec4(glowColor * fresnel * intensity, fresnel * 0.7);
  }
`;

// ── Atmosphere glow (Fresnel shell) ─────────────────────
export const ATMOS_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vNormal  = normalize(normalMatrix * normal);
    vec4 mv  = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const ATMOS_FRAG = /* glsl */ `
  uniform vec3  atmColor;
  uniform float atmPower;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float f = pow(1.0 - abs(dot(vNormal, vViewDir)), atmPower);
    gl_FragColor = vec4(atmColor, f * 0.85);
  }
`;

// ── Jupiter banded gas giant ──────────────────────────────
export const JUPITER_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const JUPITER_FRAG = /* glsl */ `
  uniform float time;
  varying vec2 vUv;

  float hash(float n) { return fract(sin(n) * 43758.5453); }
  float noise1(float x) {
    float i = floor(x); float f = fract(x);
    return mix(hash(i), hash(i+1.0), f*f*(3.-2.*f));
  }

  void main() {
    float y = vUv.y;
    float t = time * 0.01;

    // Band pattern
    float band = sin(y * 28.0 + noise1(y * 4.0 + t) * 1.5) * 0.5 + 0.5;
    float band2 = sin(y * 12.0 + t * 0.3) * 0.5 + 0.5;

    vec3 col1 = vec3(0.78, 0.50, 0.20); // orange
    vec3 col2 = vec3(0.55, 0.32, 0.12); // dark brown
    vec3 col3 = vec3(0.92, 0.80, 0.60); // cream
    vec3 col4 = vec3(0.68, 0.22, 0.10); // reddish (GRS region)

    vec3 col = mix(col1, col2, band);
    col = mix(col, col3, band2 * 0.4);

    // Great Red Spot region (approximate UV position)
    vec2 spotUv = vUv - vec2(0.3 + sin(t * 0.5) * 0.02, 0.5);
    float spot = smoothstep(0.09, 0.05, length(spotUv * vec2(2.5, 1.0)));
    col = mix(col, col4, spot * 0.9);

    // Turbulence highlight
    float turb = noise1(vUv.x * 40.0 + t * 2.0) * 0.06;
    col += vec3(turb);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// ── Earth procedural ─────────────────────────────────────
export const EARTH_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const EARTH_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){
    vec2 i=floor(p); vec2 f=fract(p); vec2 u=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
  }
  float fbm(vec2 p){ float v=0.;float a=.5; for(int i=0;i<5;i++){v+=a*noise(p);p*=2.1;a*=.5;} return v; }

  void main() {
    vec2 uv = vUv;
    float land = fbm(uv * 5.0);
    float ocean = fbm(uv * 8.0 + vec2(3.5, 2.1));

    vec3 deepOcean  = vec3(0.05, 0.15, 0.55);
    vec3 shallowOcean= vec3(0.10, 0.35, 0.65);
    vec3 land1      = vec3(0.15, 0.50, 0.10); // green
    vec3 land2      = vec3(0.55, 0.40, 0.20); // desert
    vec3 snow       = vec3(0.90, 0.93, 0.98);

    vec3 col = mix(deepOcean, shallowOcean, ocean);
    col = mix(col, land1, smoothstep(0.52, 0.58, land));
    col = mix(col, land2, smoothstep(0.62, 0.68, land));

    // Poles
    float poleN = smoothstep(0.15, 0.0, uv.y);
    float poleS = smoothstep(0.85, 1.0, uv.y);
    col = mix(col, snow, poleN + poleS);

    // Clouds
    float cloud = fbm(uv * 6.0 + vec2(1.3, 2.7));
    col = mix(col, vec3(0.95, 0.96, 0.98), smoothstep(0.55, 0.65, cloud) * 0.7);

    // Simple lighting
    float light = max(dot(vNormal, normalize(vec3(1.0, 0.3, 0.5))), 0.0);
    col *= 0.4 + 0.6 * light;

    gl_FragColor = vec4(col, 1.0);
  }
`;

// ── Twinkling star ────────────────────────────────────────
export const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float time;
  varying float vAlpha;
  void main() {
    vAlpha = 0.5 + 0.5 * sin(time * 1.5 + aPhase * 6.28318);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (250.0 / -mv.z);
    gl_Position  = projectionMatrix * mv;
  }
`;

export const STAR_FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.1, d) * vAlpha;
    gl_FragColor = vec4(1.0, 0.97, 0.90, alpha);
  }
`;
