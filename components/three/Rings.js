'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

// Build a radial ring texture from a canvas gradient
function buildRingTexture(color, opacity) {
  const size = 256;
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = 1;
  const ctx = cv.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, size, 0);

  // Parse hex color to rgb
  const c = new THREE.Color(color);
  const r = Math.round(c.r * 255);
  const g = Math.round(c.g * 255);
  const b = Math.round(c.b * 255);
  const rgb = `${r},${g},${b}`;

  grad.addColorStop(0.00, `rgba(${rgb},0.0)`);
  grad.addColorStop(0.10, `rgba(${rgb},${opacity * 0.6})`);
  grad.addColorStop(0.28, `rgba(${rgb},${opacity})`);
  grad.addColorStop(0.45, `rgba(${rgb},${opacity * 0.7})`);
  grad.addColorStop(0.60, `rgba(${rgb},${opacity * 0.9})`);
  grad.addColorStop(0.75, `rgba(${rgb},${opacity * 0.5})`);
  grad.addColorStop(0.88, `rgba(${rgb},${opacity * 0.25})`);
  grad.addColorStop(1.00, `rgba(${rgb},0.0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, 1);

  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export default function Rings({ radius, ringData }) {
  const { innerRadius, outerRadius, color, opacity } = ringData;

  const rInner = radius * innerRadius;
  const rOuter = radius * outerRadius;

  const geo = useMemo(() => {
    const g = new THREE.RingGeometry(rInner, rOuter, 180, 4);
    // Remap UVs radially
    const pos = g.attributes.position;
    const uv  = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const rr = Math.sqrt(x * x + y * y);
      uv.setXY(i, (rr - rInner) / (rOuter - rInner), 0.5);
    }
    return g;
  }, [rInner, rOuter]);

  const tex = useMemo(() => buildRingTexture(color, opacity), [color, opacity]);

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={2}>
      <primitive object={geo} />
      <meshBasicMaterial
        map={tex}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
