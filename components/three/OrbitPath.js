'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { useSolarStore } from '@/lib/store';

export default function OrbitPath({ semiMajorAxis: a, semiMinorAxis: b }) {
  const showOrbits = useSolarStore((s) => s.showOrbits);

  const points = useMemo(() => {
    const pts = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const θ = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(a * Math.cos(θ), 0, b * Math.sin(θ)));
    }
    return pts;
  }, [a, b]);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(points);
    return g;
  }, [points]);

  if (!showOrbits) return null;

  return (
    <line>
      <primitive object={geo} />
      <lineBasicMaterial color="#2a4080" transparent opacity={0.35} />
    </line>
  );
}
