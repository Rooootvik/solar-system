# 🌌 Solar System 3D

A production-ready, interactive 3D solar system simulation built with **Next.js 14 App Router**, **React Three Fiber**, and custom **GLSL shaders**. Deployable to Vercel in one click.

---

## ✨ Features

| Feature | Details |
|---|---|
| **8 planets** | Mercury → Neptune with correct orbital ratios |
| **Elliptical orbits** | Real eccentricity per planet |
| **Axial tilt & rotation** | Per-planet rotation periods (retrograde for Venus/Uranus) |
| **Galilean + major moons** | Io, Europa, Ganymede, Callisto, Titan, Enceladus, Moon, Triton… |
| **Saturn & Uranus rings** | Canvas-generated radial ring textures |
| **Custom GLSL shaders** | Sun plasma, atmosphere Fresnel glow, Jupiter bands, twinkling stars, procedural Earth |
| **Bloom postprocessing** | `@react-three/postprocessing` — makes the Sun glow |
| **6 000-star field** | Instanced points with per-star twinkling shader |
| **1 800 asteroid belt** | Fully instanced `InstancedMesh` — zero overdraw penalty |
| **Comet** | Highly elliptical orbit with particle ion tail |
| **Cinematic intro** | 5-second smooth camera sweep on load |
| **Click to focus** | Camera flies to any planet with smooth lerp |
| **Planet info panel** | Glass UI panel with orbital facts and moon list |
| **Time controls** | Pause / 0.1× / 0.5× / 1× / 5× / 25× / 100× |
| **Toggle orbits / labels / asteroids** | Live controls in the HUD |
| **60 FPS target** | Instancing, shader optimisation, `dpr={[1,2]}`, `performance.min=0.5` |

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build
npm start
```

---

## 📁 Project Structure

```
solar-system-3d/
│
├── app/
│   ├── layout.js          ← Root layout & metadata
│   ├── page.js            ← Entry page (dynamic import of 3D canvas)
│   └── globals.css        ← CSS reset, variables
│
├── components/
│   ├── three/
│   │   ├── SolarSystem.js     ← R3F Canvas + postprocessing setup
│   │   ├── Scene.js           ← Assembles all 3D objects
│   │   ├── Sun.js             ← Plasma shader + corona glow + point light
│   │   ├── Planet.js          ← Elliptical orbit, rotation, moons, labels, click
│   │   ├── Rings.js           ← Saturn/Uranus ring system
│   │   ├── OrbitPath.js       ← Toggleable ellipse path
│   │   ├── AtmosphereGlow.js  ← Fresnel atmosphere shader
│   │   ├── StarField.js       ← 6000 twinkling stars (custom shader)
│   │   ├── AsteroidBelt.js    ← 1800-asteroid InstancedMesh
│   │   ├── Comet.js           ← Elliptical comet + particle tail
│   │   └── CameraController.js← Cinematic intro + planet focus
│   │
│   └── ui/
│       ├── Loader.js          ← Animated loading screen
│       ├── HUD.js             ← Top controls + bottom speed bar
│       └── PlanetPanel.js     ← Slide-in planet info panel
│
├── lib/
│   ├── store.js               ← Zustand global state
│   └── data/
│       ├── planets.js         ← All planet/moon/belt/comet data
│       └── shaders.js         ← All GLSL vertex + fragment shaders
│
├── public/
│   └── textures/              ← (optional) Drop NASA texture PNGs here
│
├── next.config.js
├── package.json
└── README.md
```

---

## 🌐 Deploy to Vercel

```bash
# Option A — Vercel CLI
npx vercel

# Option B — GitHub
# Push to GitHub → import repo at vercel.com → deploy
```

No environment variables required. All assets are generated procedurally (no external texture CDN).

---

## 🎨 Customisation

### Changing planet data
Edit **`lib/data/planets.js`** — every value (distance, radius, orbital period, colour, moons…) lives there. No hardcoded values elsewhere.

### Adding NASA textures
Drop PNG/JPG files into **`public/textures/`** (e.g. `earth.jpg`, `mars.jpg`) and update the planet's material in `Planet.js` to use `useTexture()` from `@react-three/drei` instead of the procedural shader.

### Tweaking shaders
All GLSL lives in **`lib/data/shaders.js`**. Each shader is a tagged template literal (`/* glsl */`) for syntax highlighting in IDEs with a GLSL extension.

### Adjusting simulation speed
Change `EARTH_ORBIT_SECONDS` in `lib/data/planets.js` (default: `60`). Lower = faster baseline orbit.

### Bloom intensity
In `components/three/SolarSystem.js`, adjust the `<Bloom intensity={1.8} />` prop.

---

## ⚡ Performance Notes

- **InstancedMesh** is used for the asteroid belt — 1 800 asteroids = 1 draw call
- **Points / PointsMaterial** for the star field — 6 000 stars = 1 draw call
- **dpr={[1, 2]}** — caps retina overdraw; `performance.min=0.5` lets R3F drop resolution under load
- **`frustumCulled={false}`** on the star field ensures stars always render regardless of camera orientation
- All shader uniforms are created with `useMemo` — no new object allocations per frame
- `useFrame` delta-time driven — framerate-independent animation
- `dynamic(() => import(...), { ssr: false })` — Three.js never runs on the server
