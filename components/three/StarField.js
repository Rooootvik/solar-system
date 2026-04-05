'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STAR_VERT, STAR_FRAG } from '@/lib/data/shaders';

const STAR_COUNT = 6000;
const STAR_SPHERE_RADIUS = 900;

export default function StarField() {
  const pointsRef = useRef();
  const uniformsRef = useRef({ time: { value: 0 } });

  const { positions, sizes, phases } = useMemo(() => {
    const pos  = new Float32Array(STAR_COUNT * 3);
    const sz   = new Float32Array(STAR_COUNT);
    const ph   = new Float32Array(STAR_COUNT);

    for (let i = 0; i < STAR_COUNT; i++) {
      // Uniform sphere distribution
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = STAR_SPHERE_RADIUS * (0.6 + Math.random() * 0.4);

      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      sz[i] = 0.6 + Math.random() * 2.0;  // star size variety
      ph[i] = Math.random();               // twinkling phase offset
    }
    return { positions: pos, sizes: sz, phases: ph };
  }, []);

  useFrame((_, delta) => {
    uniformsRef.current.time.value += delta * 0.5;
    if (pointsRef.current?.material?.uniforms) {
      pointsRef.current.material.uniforms.time.value = uniformsRef.current.time.value;
    }
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize"    args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase"   args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={STAR_VERT}
        fragmentShader={STAR_FRAG}
        uniforms={uniformsRef.current}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
