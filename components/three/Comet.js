'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSolarStore } from '@/lib/store';
import { COMET, EARTH_ORBIT_SECONDS } from '@/lib/data/planets';

const TAIL_PARTICLES = 120;

export default function Comet() {
  const cometRef = useRef();
  const tailRef  = useRef();
  const angleRef = useRef(0);
  const timeRef  = useRef(0);

  const timeMultiplier = useSolarStore((s) => s.timeMultiplier);
  const isPaused       = useSolarStore((s) => s.isPaused);

  const { semiMajorAxis: a, eccentricity: e, orbitalPeriod } = COMET;
  const b = a * Math.sqrt(1 - e * e);
  const angSpeed = (2 * Math.PI) / (orbitalPeriod * EARTH_ORBIT_SECONDS);

  // Build tail geometry — points trailing behind comet
  const tailPositions = useMemo(() => new Float32Array(TAIL_PARTICLES * 3), []);
  const tailAlphas    = useMemo(() => {
    const a = new Float32Array(TAIL_PARTICLES);
    for (let i = 0; i < TAIL_PARTICLES; i++) a[i] = 1 - i / TAIL_PARTICLES;
    return a;
  }, []);

  useFrame((_, delta) => {
    if (isPaused) return;
    const dt = delta * timeMultiplier;
    timeRef.current += dt;
    angleRef.current += angSpeed * dt;
    const θ = angleRef.current;

    // Focal ellipse position
    const x = a * Math.cos(θ);
    const z = b * Math.sin(θ);

    if (cometRef.current) {
      cometRef.current.position.set(x, Math.sin(θ * 0.5) * 8, z);
    }

    // Update tail — particles stream away from Sun
    if (tailRef.current) {
      const dist = Math.sqrt(x * x + z * z);
      const tailDir = new THREE.Vector3(-x, 0, -z).normalize(); // away from Sun

      for (let i = 0; i < TAIL_PARTICLES; i++) {
        const t = i / TAIL_PARTICLES;
        const spread = (Math.random() - 0.5) * 0.4 * t;
        tailPositions[i * 3]     = x + tailDir.x * t * 12 + spread;
        tailPositions[i * 3 + 1] = (cometRef.current?.position.y ?? 0) + spread * 0.5;
        tailPositions[i * 3 + 2] = z + tailDir.z * t * 12 + spread;
      }
      tailRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Comet nucleus */}
      <mesh ref={cometRef}>
        <sphereGeometry args={[0.18, 12, 8]} />
        <meshStandardMaterial color="#c8e8ff" emissive="#80c8ff" emissiveIntensity={1.5} roughness={0.6} />
      </mesh>

      {/* Ion tail */}
      <points ref={tailRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[tailPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#80c8ff"
          size={0.25}
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
