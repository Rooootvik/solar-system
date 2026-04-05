'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useSolarStore } from '@/lib/store';

const INTRO_DURATION = 5.0; // seconds
const INTRO_START    = new THREE.Vector3(0, 380, 700);
const INTRO_END      = new THREE.Vector3(0, 90, 260);

// Camera lerp speed when focusing a planet
const FOCUS_LERP = 0.04;

export default function CameraController() {
  const { camera, scene } = useThree();

  const introComplete  = useSolarStore((s) => s.introComplete);
  const setIntroComplete = useSolarStore((s) => s.setIntroComplete);
  const focusedPlanet  = useSolarStore((s) => s.focusedPlanet);

  const introTimeRef   = useRef(null);
  const focusTarget    = useRef(new THREE.Vector3());
  const isFocusing     = useRef(false);
  const worldPos       = useRef(new THREE.Vector3());

  // When focused planet changes, start moving
  useEffect(() => {
    if (focusedPlanet) {
      isFocusing.current = true;
    } else {
      isFocusing.current = false;
    }
  }, [focusedPlanet]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // ── Cinematic intro ────────────────────────────────
    if (!introComplete) {
      if (introTimeRef.current === null) {
        introTimeRef.current = t;
        camera.position.copy(INTRO_START);
      }
      const elapsed  = t - introTimeRef.current;
      const progress = Math.min(elapsed / INTRO_DURATION, 1);
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);

      camera.position.lerpVectors(INTRO_START, INTRO_END, eased);
      camera.lookAt(0, 0, 0);

      if (progress >= 1) {
        setIntroComplete(true);
      }
      return; // skip focus logic during intro
    }

    // ── Planet focus ───────────────────────────────────
    if (!isFocusing.current || !focusedPlanet) return;

    // Get the planet's current world position
    const planetObj = scene.getObjectByName(focusedPlanet.id);
    if (!planetObj) return;
    planetObj.getWorldPosition(worldPos.current);

    // Camera should hover at 3× the planet radius away
    const dist   = focusedPlanet.radius * 10 + focusedPlanet.distance * 0.1;
    const offset = new THREE.Vector3(dist, dist * 0.5, dist).normalize().multiplyScalar(dist);

    focusTarget.current.copy(worldPos.current).add(offset);

    // Smooth lerp to target
    camera.position.lerp(focusTarget.current, FOCUS_LERP);
    camera.lookAt(worldPos.current);

    // Stop if close enough
    const distToTarget = camera.position.distanceTo(focusTarget.current);
    if (distToTarget < 0.5) isFocusing.current = false;
  });

  return null;
}
