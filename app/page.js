'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Loader from '@/components/ui/Loader';
import HUD from '@/components/ui/HUD';
import PlanetPanel from '@/components/ui/PlanetPanel';

// Dynamically import the 3D canvas — never SSR
const SolarSystem = dynamic(
  () => import('@/components/three/SolarSystem'),
  { ssr: false, loading: () => <Loader /> }
);

export default function Home() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#000' }}>
      {/* 3D Canvas */}
      <Suspense fallback={<Loader />}>
        <SolarSystem />
      </Suspense>

      {/* UI overlays — always client rendered */}
      <HUD />
      <PlanetPanel />
    </div>
  );
}
