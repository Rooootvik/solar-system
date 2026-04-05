'use client';

import { useSolarStore } from '@/lib/store';

const PLANET_ICONS = {
  mercury: '⚫', venus: '🟡', earth: '🔵', mars: '🔴',
  jupiter: '🟠', saturn: '💛', uranus: '🩵', neptune: '🟦',
};

function FactRow({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      padding: '8px 0',
      borderBottom: '1px solid rgba(80,120,255,0.1)',
      gap: 12,
    }}>
      <span style={{ fontSize: 11, color: 'rgba(180,210,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {label}
      </span>
      <span style={{ fontSize: 13, color: '#d0e4ff', textAlign: 'right' }}>
        {value}
      </span>
    </div>
  );
}

export default function PlanetPanel() {
  const focusedPlanet = useSolarStore((s) => s.focusedPlanet);
  const clearFocus    = useSolarStore((s) => s.clearFocus);

  const visible = !!focusedPlanet;

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      right: visible ? 24 : -380,
      transform: 'translateY(-50%)',
      width: 320,
      maxHeight: 'calc(100vh - 48px)',
      overflowY: 'auto',
      background: 'rgba(6, 12, 30, 0.85)',
      backdropFilter: 'blur(24px) saturate(1.4)',
      WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
      border: '1px solid rgba(80,130,255,0.18)',
      borderRadius: 18,
      padding: 24,
      zIndex: 100,
      transition: 'right 0.45s cubic-bezier(0.34,1.56,0.64,1)',
      boxShadow: '0 8px 48px rgba(0,0,80,0.6)',
    }}>
      {focusedPlanet && (
        <>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 32 }}>{PLANET_ICONS[focusedPlanet.id] ?? '🪐'}</span>
              <div>
                <h2 style={{
                  fontSize: 22, fontWeight: 600,
                  background: 'linear-gradient(135deg, #80b4ff, #c0d8ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                }}>
                  {focusedPlanet.name}
                </h2>
                <p style={{ fontSize: 11, color: 'rgba(160,200,255,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  {focusedPlanet.isGasGiant ? 'Gas Giant' : focusedPlanet.isIceGiant ? 'Ice Giant' : 'Terrestrial'}
                </p>
              </div>
            </div>

            <button
              onClick={clearFocus}
              style={{
                background: 'rgba(80,120,255,0.15)',
                border: '1px solid rgba(80,120,255,0.25)',
                borderRadius: 8,
                color: 'rgba(180,210,255,0.7)',
                width: 32, height: 32,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                fontSize: 16,
                transition: 'all 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(80,120,255,0.3)'}
              onMouseOut={(e)  => e.currentTarget.style.background = 'rgba(80,120,255,0.15)'}
            >
              ×
            </button>
          </div>

          {/* Description */}
          <p style={{
            fontSize: 13,
            color: 'rgba(180,210,255,0.65)',
            lineHeight: 1.75,
            marginBottom: 20,
            borderLeft: '2px solid rgba(80,130,255,0.35)',
            paddingLeft: 12,
          }}>
            {focusedPlanet.description}
          </p>

          {/* Divider */}
          <div style={{ height: 1, background: 'rgba(80,120,255,0.15)', marginBottom: 16 }} />

          {/* Facts */}
          <div style={{ marginBottom: 8 }}>
            {Object.entries(focusedPlanet.facts).map(([k, v]) => (
              <FactRow key={k} label={k.replace(/([A-Z])/g, ' $1').trim()} value={v} />
            ))}
          </div>

          {/* Moons list */}
          {focusedPlanet.moons?.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.15em', color: 'rgba(160,200,255,0.45)', marginBottom: 10, textTransform: 'uppercase' }}>
                Notable Moons
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {focusedPlanet.moons.map((m) => (
                  <span key={m.id} style={{
                    fontSize: 12,
                    padding: '3px 10px',
                    background: 'rgba(80,120,255,0.12)',
                    border: '1px solid rgba(80,120,255,0.22)',
                    borderRadius: 20,
                    color: 'rgba(200,220,255,0.7)',
                  }}>
                    {m.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
