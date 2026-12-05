import React, { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import gsap from 'gsap';
import * as THREE from 'three';
import type { FocusTarget } from '../../data/portfolioData';

interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

const DESKTOP_PRESETS: Record<FocusTarget, CameraPreset> = {
  overview: {
    position: [0, 2.25, 4.45],
    target: [0, 0.34, -0.1],
  },
  laptop: {
    position: [0, 0.68, 0.68],
    target: [0, 0.49, -0.80],
  },
  tablet: {
    position: [-1.42, 0.88, 0.92],
    target: [-1.78, 0.28, 0.22],
  },
  phone: {
    position: [1.26, 0.62, 0.94],
    target: [1.55, 0.29, 0.26],
  },
  mug: {
    position: [1.95, 0.85, 0.95],
    target: [2.25, 0.18, -0.45],
  },
};

const MOBILE_PRESETS: Record<FocusTarget, CameraPreset> = {
  overview: {
    position: [0, 2.65, 6.4],
    target: [0, 0.28, -0.1],
  },
  laptop: {
    position: [0, 0.78, 1.55],
    target: [0, 0.5, -0.68],
  },
  tablet: {
    position: [-1.18, 1.05, 1.48],
    target: [-1.78, 0.28, 0.22],
  },
  phone: {
    position: [1.14, 0.68, 1.32],
    target: [1.55, 0.29, 0.26],
  },
  mug: {
    position: [1.85, 0.95, 1.38],
    target: [2.25, 0.18, -0.45],
  },
};

interface CameraRigProps {
  activeFocus: FocusTarget;
}

export const CameraRig: React.FC<CameraRigProps> = ({ activeFocus }) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, pointer } = useThree();
  const isAnimatingRef = useRef(false);
  const baseTargetRef = useRef(new THREE.Vector3(...DESKTOP_PRESETS.overview.target));
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const presets = isMobile ? MOBILE_PRESETS : DESKTOP_PRESETS;
    const preset = presets[activeFocus];
    const controls = controlsRef.current;

    isAnimatingRef.current = true;
    baseTargetRef.current.set(...preset.target);

    gsap.killTweensOf(camera.position);
    if (controls) {
      gsap.killTweensOf(controls.target);
    }

    gsap.to(camera.position, {
      x: preset.position[0],
      y: preset.position[1],
      z: preset.position[2],
      duration: 1.05,
      ease: 'power3.inOut',
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });

    if (controls) {
      gsap.to(controls.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: 1.05,
        ease: 'power3.inOut',
        onUpdate: () => {
          controls.update();
        },
      });
    }

    return () => {
      gsap.killTweensOf(camera.position);
      if (controls) {
        gsap.killTweensOf(controls.target);
      }
    };
  }, [activeFocus, isMobile, camera]);

  // Subtle pointer parallax in overview mode
  useFrame(() => {
    const controls = controlsRef.current;
    if (!controls || isAnimatingRef.current || activeFocus !== 'overview') return;

    const parallaxX = pointer.x * 0.14;
    const parallaxY = pointer.y * 0.07;

    controls.target.x = THREE.MathUtils.lerp(
      controls.target.x,
      baseTargetRef.current.x + parallaxX,
      0.04
    );
    controls.target.y = THREE.MathUtils.lerp(
      controls.target.y,
      baseTargetRef.current.y + parallaxY,
      0.04
    );
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      enableZoom={activeFocus === 'overview'}
      enableRotate={activeFocus === 'overview'}
      minDistance={1.8}
      maxDistance={8.5}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.1}
      minAzimuthAngle={-Math.PI / 3.5}
      maxAzimuthAngle={Math.PI / 3.5}
    />
  );
};
