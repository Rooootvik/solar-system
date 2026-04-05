'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSolarStore } from '@/lib/store';
import { ASTEROID_BELT } from '@/lib/data/planets';

const { innerRadius, outerRadius, count, ySpread } = ASTEROID_BELT;

export default function AsteroidBelt() {
  const meshRef = useRef();
  const showAsteroidBelt = useSolarStore((s) => s.showAsteroidBelt);
  const timeMultiplier   = useSolarStore((s) => s.timeMultiplier);
  const isPaused         = useSolarStore((s) => s.isPaused);

  // Pre-compute random orbit data per asteroid (angle, radius, speed, y)
  const asteroidData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        angle:  Math.random() * Math.PI * 2,
        radius: innerRadius + Math.random() * (outerRadius - innerRadius),
        speed:  (0.0002 + Math.random() * 0.0003),
        y:      (Math.random() - 0.5) * ySpread,
        scale:  0.04 + Math.random() * 0.12,
      });
    }
    return data;
  }, []);

  // Set initial transforms on mount
  useMemo(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    asteroidData.forEach((a, i) => {
      dummy.position.set(
        a.radius * Math.cos(a.angle),
        a.y,
        a.radius * Math.sin(a.angle)
      );
      dummy.scale.setScalar(a.scale);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current || isPaused) return;
    const dt = delta * timeMultiplier;
    const dummy = new THREE.Object3D();
    asteroidData.forEach((a, i) => {
      a.angle += a.speed * dt;
      dummy.position.set(
        a.radius * Math.cos(a.angle),
        a.y,
        a.radius * Math.sin(a.angle)
      );
      dummy.scale.setScalar(a.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!showAsteroidBelt) return null;

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} frustumCulled={false}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#6a6060"
        roughness={0.9}
        metalness={0.1}
        emissive="#100808"
        emissiveIntensity={0.1}
      />
    </instancedMesh>
  );
}
