'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SUN_VERT, SUN_FRAG, CORONA_VERT, CORONA_FRAG } from '@/lib/data/shaders';
import { SUN_RADIUS } from '@/lib/data/planets';

export default function Sun() {
  const meshRef   = useRef();
  const coronaRef = useRef();

  // Sun shader uniforms
  const sunUniforms = useMemo(() => ({
    time: { value: 0 },
  }), []);

  // Corona (glow shell) uniforms
  const coronaUniforms = useMemo(() => ({
    glowColor: { value: new THREE.Color('#ff8c00') },
    intensity:  { value: 2.2 },
  }), []);

  useFrame((_, delta) => {
    sunUniforms.time.value += delta;
    if (coronaRef.current) {
      coronaRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group name="sun">
      {/* Point light — illuminates all planets */}
      <pointLight
        intensity={4000}
        distance={0}
        decay={2}
        color="#fff8e8"
        castShadow={false}
      />

      {/* A softer ambient-ish fill near the Sun */}
      <pointLight intensity={80} distance={60} decay={2} color="#ff9040" />

      {/* Sun sphere */}
      <mesh ref={meshRef} renderOrder={0}>
        <sphereGeometry args={[SUN_RADIUS, 64, 64]} />
        <shaderMaterial
          vertexShader={SUN_VERT}
          fragmentShader={SUN_FRAG}
          uniforms={sunUniforms}
        />
      </mesh>

      {/* Inner corona */}
      <mesh ref={coronaRef} renderOrder={1}>
        <sphereGeometry args={[SUN_RADIUS * 1.18, 48, 48]} />
        <shaderMaterial
          vertexShader={CORONA_VERT}
          fragmentShader={CORONA_FRAG}
          uniforms={{
            glowColor: { value: new THREE.Color('#ffb030') },
            intensity: { value: 1.8 },
          }}
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer corona — larger, softer */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[SUN_RADIUS * 1.55, 48, 48]} />
        <shaderMaterial
          vertexShader={CORONA_VERT}
          fragmentShader={CORONA_FRAG}
          uniforms={coronaUniforms}
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
