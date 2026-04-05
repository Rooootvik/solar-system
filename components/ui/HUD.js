'use client';

import { useSolarStore } from '@/lib/store';

function Toggle({ label, value, onToggle, color = '#4f8ef7' }) {
  return (
    <button
      onClick={onToggle}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: value ? `rgba(${color === '#4f8ef7' ? '79,142,247' : '80,200,120'},0.18)` : 'rgba(255,255,255,0.05)',
        border: `1px solid ${value ? (color === '#4f8ef7' ? 'rgba(79,142,247,0.35)' : 'rgba(80,200,120,0.35)') : 'rgba(255,255,255,0.1)'}`,
        borderRadius: 8,
        padding: '7px 14px',
        color: value ? '#d0e8ff' : 'rgba(180,210,255,0.45)',
        fontSize: 12,
        fontFamily: 'system-ui, sans-serif',
        cursor: 'pointer',
        letterSpacing: '0.06em',
        transition: 'all 0.2s',
        whiteSpace: 'nowrap',
      }}
      onMouseOver={(e) => e.currentTarget.style.opacity = '0.85'}
      onMouseOut={(e)  => e.currentTarget.style.opacity = '1'}
    >
      <span style={{
        width: 7, height: 7, borderRadius: '50%',
        background: value ? color : 'rgba(180,210,255,0.2)',
        transition: 'background 0.2s',
        flexShrink: 0,
      }} />
      {label}
    </button>
  );
}

const SPEED_OPTIONS = [
  { label: '0.1×', value: 0.1 },
  { label: '0.5×', value: 0.5 },
  { label: '1×',   value: 1   },
  { label: '5×',   value: 5   },
  { label: '25×',  value: 25  },
  { label: '100×', value: 100 },
];

export default function HUD() {
  const showOrbits        = useSolarStore((s) => s.showOrbits);
  const setShowOrbits     = useSolarStore((s) => s.setShowOrbits);
  const showLabels        = useSolarStore((s) => s.showLabels);
  const setShowLabels     = useSolarStore((s) => s.setShowLabels);
  const showAsteroidBelt  = useSolarStore((s) => s.showAsteroidBelt);
  const setShowAsteroidBelt = useSolarStore((s) => s.setShowAsteroidBelt);
  const timeMultiplier    = useSolarStore((s) => s.timeMultiplier);
  const setTimeMultiplier = useSolarStore((s) => s.setTimeMultiplier);
  const isPaused          = useSolarStore((s) => s.isPaused);
  const setIsPaused       = useSolarStore((s) => s.setIsPaused);
  const focusedPlanet     = useSolarStore((s) => s.focusedPlanet);
  const clearFocus        = useSolarStore((s) => s.clearFocus);

  const glassBase = {
    background: 'rgba(6, 12, 30, 0.75)',
    backdropFilter: 'blur(20px) saturate(1.3)',
    WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
    border: '1px solid rgba(80,120,255,0.15)',
    borderRadius: 12,
  };

  return (
    <>
      {/* ── Top bar ──────────────────────────────── */}
      <div style={{
        position: 'fixed', top: 20, left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 10,
        zIndex: 100,
        padding: '10px 16px',
        ...glassBase,
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 'calc(100vw - 48px)',
      }}>
        {/* Logo */}
        <span style={{
          fontSize: 13, fontWeight: 600,
          letterSpacing: '0.2em',
          color: '#80b4ff',
          marginRight: 6,
          fontFamily: 'system-ui, sans-serif',
        }}>
          ☀️ SOLAR SYSTEM
        </span>

        <div style={{ width: 1, height: 20, background: 'rgba(80,120,255,0.2)' }} />

        <Toggle label="Orbits"   value={showOrbits}       onToggle={() => setShowOrbits(!showOrbits)} />
        <Toggle label="Labels"   value={showLabels}       onToggle={() => setShowLabels(!showLabels)} />
        <Toggle label="Asteroids" value={showAsteroidBelt} onToggle={() => setShowAsteroidBelt(!showAsteroidBelt)} />

        {focusedPlanet && (
          <>
            <div style={{ width: 1, height: 20, background: 'rgba(80,120,255,0.2)' }} />
            <button
              onClick={clearFocus}
              style={{
                background: 'rgba(255,100,80,0.15)',
                border: '1px solid rgba(255,100,80,0.3)',
                borderRadius: 8,
                padding: '7px 14px',
                color: 'rgba(255,180,160,0.8)',
                fontSize: 12,
                fontFamily: 'system-ui, sans-serif',
                cursor: 'pointer',
                letterSpacing: '0.06em',
              }}
            >
              ✕ {focusedPlanet.name}
            </button>
          </>
        )}
      </div>

      {/* ── Bottom time controls ─────────────────── */}
      <div style={{
        position: 'fixed', bottom: 24, left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 8,
        zIndex: 100,
        padding: '10px 16px',
        ...glassBase,
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 'calc(100vw - 48px)',
      }}>
        {/* Pause/Play */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          style={{
            width: 36, height: 36,
            borderRadius: 8,
            background: isPaused ? 'rgba(255,200,80,0.2)' : 'rgba(80,255,160,0.15)',
            border: `1px solid ${isPaused ? 'rgba(255,200,80,0.4)' : 'rgba(80,255,160,0.3)'}`,
            color: isPaused ? '#ffd060' : '#60ffb0',
            fontSize: 15,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          title={isPaused ? 'Resume' : 'Pause'}
        >
          {isPaused ? '▶' : '⏸'}
        </button>

        <div style={{ width: 1, height: 20, background: 'rgba(80,120,255,0.2)' }} />

        {/* Speed options */}
        <span style={{ fontSize: 11, color: 'rgba(160,200,255,0.4)', letterSpacing: '0.1em', marginRight: 2 }}>
          SPEED
        </span>
        {SPEED_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setTimeMultiplier(opt.value)}
            style={{
              padding: '5px 10px',
              borderRadius: 7,
              background: timeMultiplier === opt.value ? 'rgba(79,142,247,0.25)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${timeMultiplier === opt.value ? 'rgba(79,142,247,0.4)' : 'rgba(255,255,255,0.08)'}`,
              color: timeMultiplier === opt.value ? '#80b4ff' : 'rgba(180,210,255,0.4)',
              fontSize: 12,
              fontFamily: 'system-ui, sans-serif',
              cursor: 'pointer',
              transition: 'all 0.2s',
              letterSpacing: '0.04em',
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* ── Bottom-left hint ─────────────────────── */}
      <div style={{
        position: 'fixed', bottom: 24, left: 24,
        zIndex: 100,
        ...glassBase,
        padding: '10px 16px',
      }}>
        <p style={{
          fontSize: 11, color: 'rgba(160,200,255,0.4)',
          fontFamily: 'system-ui, sans-serif',
          lineHeight: 1.8,
          letterSpacing: '0.04em',
        }}>
          🖱 Scroll to zoom<br />
          ✋ Drag to rotate<br />
          🪐 Click planet to focus
        </p>
      </div>
    </>
  );
}
