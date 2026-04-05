'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useSolarStore } from '@/lib/store';
import { EARTH_ORBIT_SECONDS } from '@/lib/data/planets';
import OrbitPath from './OrbitPath';
import Rings from './Rings';
import AtmosphereGlow from './AtmosphereGlow';
import {
  JUPITER_VERT, JUPITER_FRAG,
  EARTH_VERT, EARTH_FRAG,
} from '@/lib/data/shaders';

// ── Helper: build a material for a planet ───────────────
function buildMaterial(data) {
  if (data.id === 'earth') {
    return {
      type: 'shader',
      vertexShader: EARTH_VERT,
      fragmentShader: EARTH_FRAG,
      uniforms: {},
    };
  }
  if (data.id === 'jupiter') {
    return {
      type: 'shader',
      vertexShader: JUPITER_VERT,
      fragmentShader: JUPITER_FRAG,
      uniforms: { time: { value: 0 } },
    };
  }
  return { type: 'standard' };
}

// ── Moon sub-component ───────────────────────────────────
function Moon({ data, parentRadius }) {
  const pivotRef = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);
  const timeMultiplier = useSolarStore((s) => s.timeMultiplier);
  const isPaused = useSolarStore((s) => s.isPaused);

  const MOON_SPEED_FACTOR = 20; // moons orbit visibly faster

  useFrame((_, delta) => {
    if (isPaused) return;
    const dt = delta * timeMultiplier;
    const angularSpeed = ((2 * Math.PI) / (data.orbitalPeriod * EARTH_ORBIT_SECONDS)) * MOON_SPEED_FACTOR;
    angleRef.current += angularSpeed * dt;
    if (pivotRef.current) {
      pivotRef.current.position.x = data.distance * parentRadius * 3.5 * Math.cos(angleRef.current);
      pivotRef.current.position.z = data.distance * parentRadius * 3.5 * Math.sin(angleRef.current);
    }
  });

  return (
    <mesh ref={pivotRef}>
      <sphereGeometry args={[data.radius, 16, 12]} />
      <meshStandardMaterial
        color={data.color}
        roughness={0.9}
        metalness={0.0}
        emissive={new THREE.Color(data.color).multiplyScalar(0.04)}
      />
    </mesh>
  );
}

// ── Main Planet component ────────────────────────────────
export default function Planet({ data }) {
  const groupRef  = useRef();  // orbit pivot
  const meshRef   = useRef();  // planet sphere
  const angleRef  = useRef(Math.random() * Math.PI * 2);
  const matRef    = useRef();

  const timeMultiplier = useSolarStore((s) => s.timeMultiplier);
  const isPaused       = useSolarStore((s) => s.isPaused);
  const showLabels     = useSolarStore((s) => s.showLabels);
  const focusedPlanet  = useSolarStore((s) => s.focusedPlanet);
  const setFocused     = useSolarStore((s) => s.setFocusedPlanet);
  const clearFocus     = useSolarStore((s) => s.clearFocus);

  const { gl } = useThree();

  // Orbital parameters
  const a = data.distance;                                       // semi-major axis
  const b = useMemo(() => a * Math.sqrt(1 - data.eccentricity ** 2), [a, data.eccentricity]);
  const angularSpeed = (2 * Math.PI) / (data.orbitalPeriod * EARTH_ORBIT_SECONDS);

  const matSpec = useMemo(() => buildMaterial(data), [data]);
  const isShader = matSpec.type === 'shader';

  const isHovered = useRef(false);

  useFrame((_, delta) => {
    if (!groupRef.current || !meshRef.current) return;
    if (isPaused) return;
    const dt = delta * timeMultiplier;

    // Orbital motion
    angleRef.current += angularSpeed * dt;
    const θ = angleRef.current;
    groupRef.current.position.x = a * Math.cos(θ);
    groupRef.current.position.z = b * Math.sin(θ);

    // Axial rotation
    const rotSpeed = (2 * Math.PI) / (Math.abs(data.rotationPeriod) * 0.05);
    const rotDir = data.rotationPeriod < 0 ? -1 : 1;
    meshRef.current.rotation.y += rotSpeed * rotDir * dt * 0.002;

    // Shader time uniform
    if (isShader && matRef.current?.uniforms?.time) {
      matRef.current.uniforms.time.value += delta;
    }

    // Hover: scale up slightly
    const targetScale = isHovered.current ? 1.12 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  const handleClick = (e) => {
    e.stopPropagation();
    if (focusedPlanet?.id === data.id) {
      clearFocus();
    } else {
      setFocused(data);
    }
  };

  const isFocused = focusedPlanet?.id === data.id;

  return (
    <>
      {/* Orbit path (static, drawn at distance a/b) */}
      <OrbitPath semiMajorAxis={a} semiMinorAxis={b} />

      {/* Moving pivot */}
      <group ref={groupRef} name={data.id}>
        {/* Atmosphere */}
        {data.atmosphereColor && (
          <AtmosphereGlow radius={data.radius} color={data.atmosphereColor} />
        )}

        {/* Saturn / Uranus rings */}
        {data.ringData && (
          <Rings radius={data.radius} ringData={data.ringData} />
        )}

        {/* Planet sphere */}
        <mesh
          ref={meshRef}
          rotation={[THREE.MathUtils.degToRad(data.axialTilt), 0, 0]}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            isHovered.current = true;
            gl.domElement.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            isHovered.current = false;
            gl.domElement.style.cursor = 'auto';
          }}
          castShadow={false}
          receiveShadow={false}
        >
          <sphereGeometry args={[data.radius, 48, 36]} />

          {isShader ? (
            <shaderMaterial
              ref={matRef}
              vertexShader={matSpec.vertexShader}
              fragmentShader={matSpec.fragmentShader}
              uniforms={matSpec.uniforms}
            />
          ) : (
            <meshStandardMaterial
              color={data.color}
              emissive={data.emissive}
              emissiveIntensity={0.15}
              roughness={data.roughness}
              metalness={data.metalness ?? 0}
            />
          )}
        </mesh>

        {/* Focus ring */}
        {isFocused && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[data.radius * 1.5, data.radius * 1.6, 64]} />
            <meshBasicMaterial color="#80b4ff" transparent opacity={0.55} side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Label */}
        {showLabels && (
          <Html
            center
            position={[0, data.radius * 1.8 + 0.5, 0]}
            style={{ pointerEvents: 'none' }}
            distanceFactor={60}
            zIndexRange={[0, 10]}
          >
            <div style={{
              color: isFocused ? '#80b4ff' : 'rgba(200,220,255,0.7)',
              fontSize: '12px',
              fontWeight: isFocused ? 600 : 400,
              fontFamily: 'system-ui, sans-serif',
              textShadow: '0 0 8px rgba(60,120,255,0.8)',
              whiteSpace: 'nowrap',
              userSelect: 'none',
              transition: 'color 0.3s',
            }}>
              {data.name}
            </div>
          </Html>
        )}

        {/* Moons */}
        {data.moons.map((moon) => (
          <Moon key={moon.id} data={moon} parentRadius={data.radius} />
        ))}
      </group>
    </>
  );
}
