'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { ATMOS_VERT, ATMOS_FRAG } from '@/lib/data/shaders';

export default function AtmosphereGlow({ radius, color }) {
  const uniforms = useMemo(() => ({
    atmColor: { value: new THREE.Color(color) },
    atmPower: { value: 3.5 },
  }), [color]);

  return (
    <mesh renderOrder={3}>
      <sphereGeometry args={[radius * 1.12, 32, 24]} />
      <shaderMaterial
        vertexShader={ATMOS_VERT}
        fragmentShader={ATMOS_FRAG}
        uniforms={uniforms}
        transparent
        side={THREE.BackSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
