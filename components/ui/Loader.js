'use client';

import { useEffect, useState } from 'react';
import { useSolarStore } from '@/lib/store';

export default function Loader() {
  const isLoading = useSolarStore((s) => s.isLoading);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  // Animate fake progress bar
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 12;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Fade out once 3D is ready
  useEffect(() => {
    if (!isLoading) {
      const t = setTimeout(() => setVisible(false), 800);
      return () => clearTimeout(t);
    }
  }, [isLoading]);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#000010',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 32,
      opacity: isLoading ? 1 : 0,
      transition: 'opacity 0.8s ease',
      pointerEvents: isLoading ? 'all' : 'none',
    }}>
      {/* Animated solar system icon */}
      <div style={{ position: 'relative', width: 120, height: 120 }}>
        {/* Sun */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 28, height: 28, borderRadius: '50%',
          background: 'radial-gradient(circle, #fff8c0, #ff9020)',
          boxShadow: '0 0 24px #ffb040, 0 0 48px #ff6000',
          animation: 'sunPulse 2s ease-in-out infinite',
        }} />
        {/* Orbit rings */}
        {[40, 58, 78].map((r, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: r * 2, height: r * 2,
            marginLeft: -r, marginTop: -r,
            borderRadius: '50%',
            border: '1px solid rgba(80,140,255,0.25)',
          }}>
            {/* Orbiting dot */}
            <div style={{
              position: 'absolute',
              top: -3, left: '50%',
              width: 6, height: 6,
              borderRadius: '50%',
              background: ['#a0a0a0', '#4090ff', '#c03010'][i],
              boxShadow: `0 0 8px ${['#a0a0a0', '#4090ff', '#c03010'][i]}`,
              transform: 'translateX(-50%)',
              animation: `orbit${i} ${[2, 3.5, 5.5][i]}s linear infinite`,
              transformOrigin: `0 ${r}px`,
            }} />
          </div>
        ))}
      </div>

      {/* Title */}
      <div>
        <h1 style={{
          fontFamily: 'system-ui, sans-serif',
          fontSize: 28, fontWeight: 300,
          letterSpacing: '0.3em',
          color: '#c8d8ff',
          textAlign: 'center',
          marginBottom: 6,
        }}>
          SOLAR SYSTEM
        </h1>
        <p style={{
          fontSize: 12, letterSpacing: '0.25em',
          color: 'rgba(140,170,255,0.55)',
          textAlign: 'center',
          textTransform: 'uppercase',
        }}>
          Interactive 3D Simulation
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ width: 240 }}>
        <div style={{
          height: 1,
          background: 'rgba(80,120,255,0.2)',
          borderRadius: 1,
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${Math.min(progress, 100)}%`,
            background: 'linear-gradient(90deg, #4060ff, #80c0ff)',
            transition: 'width 0.15s ease',
            boxShadow: '0 0 8px #60a0ff',
          }} />
        </div>
        <p style={{
          marginTop: 10, fontSize: 11,
          color: 'rgba(140,170,255,0.4)',
          textAlign: 'center',
          letterSpacing: '0.15em',
        }}>
          {isLoading ? 'INITIALIZING' : 'READY'}
        </p>
      </div>

      <style>{`
        @keyframes sunPulse {
          0%,100% { transform: translate(-50%,-50%) scale(1); }
          50% { transform: translate(-50%,-50%) scale(1.12); }
        }
        @keyframes orbit0 { from { transform: translateX(-50%) rotate(0deg) translateY(-40px); } to { transform: translateX(-50%) rotate(360deg) translateY(-40px); } }
        @keyframes orbit1 { from { transform: translateX(-50%) rotate(0deg) translateY(-58px); } to { transform: translateX(-50%) rotate(360deg) translateY(-58px); } }
        @keyframes orbit2 { from { transform: translateX(-50%) rotate(120deg) translateY(-78px); } to { transform: translateX(-50%) rotate(480deg) translateY(-78px); } }
      `}</style>
    </div>
  );
}
