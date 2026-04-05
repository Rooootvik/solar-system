'use client';

import { useEffect } from 'react';
import { OrbitControls } from '@react-three/drei';
import { PLANETS } from '@/lib/data/planets';
import { useSolarStore } from '@/lib/store';

import Sun from './Sun';
import Planet from './Planet';
import StarField from './StarField';
import AsteroidBelt from './AsteroidBelt';
import Comet from './Comet';
import CameraController from './CameraController';

export default function Scene() {
  const setIsLoading = useSolarStore((s) => s.setIsLoading);
  const introComplete = useSolarStore((s) => s.introComplete);

  // Mark loading complete after a brief mount delay
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(t);
  }, [setIsLoading]);

  return (
    <>
      {/* Ambient fill — very dim so the Sun's point light is the key light */}
      <ambientLight intensity={0.04} />

      {/* Sun — emits the scene's main light */}
      <Sun />

      {/* All 8 planets */}
      {PLANETS.map((planet) => (
        <Planet key={planet.id} data={planet} />
      ))}

      {/* Background */}
      <StarField />
      <AsteroidBelt />
      <Comet />

      {/* Camera */}
      <CameraController />
      <OrbitControls
        enabled={introComplete}
        makeDefault
        enablePan={false}
        minDistance={5}
        maxDistance={600}
        zoomSpeed={0.8}
        rotateSpeed={0.5}
        dampingFactor={0.08}
        enableDamping
      />
    </>
  );
}
