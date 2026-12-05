import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';
import type { FocusTarget } from '../../data/portfolioData';
import { GltfModel } from './GltfModel';
import { StudioRoom } from './StudioRoom';
import { LaptopScreen } from '../screens/LaptopScreen';
import { TabletScreen } from '../screens/TabletScreen';
import { PhoneScreen } from '../screens/PhoneScreen';

interface DeskItemsProps {
  activeFocus: FocusTarget;
  onSelectFocus: (target: FocusTarget) => void;
  onHoverTarget?: (target: FocusTarget | null) => void;
  htmlPortal?: React.RefObject<HTMLDivElement | null>;
}

export const DeskItems: React.FC<DeskItemsProps> = ({
  activeFocus,
  onSelectFocus,
  onHoverTarget,
  htmlPortal,
}) => {
  const [hovered, setHovered] = useState<FocusTarget | null>(null);
  const steamRef1 = useRef<THREE.Mesh>(null);
  const steamRef2 = useRef<THREE.Mesh>(null);
  const speakerRingRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Gentle coffee steam rise
    if (steamRef1.current) {
      steamRef1.current.position.y = 0.28 + ((t * 0.14) % 0.2);
      const mat = steamRef1.current.material as THREE.MeshStandardMaterial;
      mat.opacity = 0.28 * (1 - ((t * 0.14) % 0.2) / 0.2);
    }
    if (steamRef2.current) {
      steamRef2.current.position.y = 0.28 + (((t + 0.7) * 0.14) % 0.2);
      const mat = steamRef2.current.material as THREE.MeshStandardMaterial;
      mat.opacity = 0.22 * (1 - (((t + 0.7) * 0.14) % 0.2) / 0.2);
    }

    // Gentle breathing glow on the smart speaker LED ring
    if (speakerRingRef.current) {
      const mat = speakerRingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.85 + Math.sin(t * 2.2) * 0.55;
    }
  });

  const handleCursor = (target: FocusTarget | null) => {
    setHovered(target);
    onHoverTarget?.(target);
    document.body.style.cursor = target ? 'pointer' : 'auto';
  };

  return (
    <group>
      {/* ================= STUDIO ROOM & SCENIC WINDOW ================= */}
      <StudioRoom />

      {/* ================= DESK SURFACE & MAT ================= */}
      <group position={[0, -0.06, 0]}>
        <RoundedBox args={[6.4, 0.12, 3.1]} radius={0.03} smoothness={4} receiveShadow castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.65} metalness={0.18} />
        </RoundedBox>

        {/* Subtle Emerald Front Edge Strip */}
        <mesh position={[0, 0.015, 1.555]}>
          <boxGeometry args={[6.3, 0.016, 0.012]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.65} />
        </mesh>

        {/* Desk Legs */}
        {[
          [-2.95, -1.1, -1.3],
          [2.95, -1.1, -1.3],
          [-2.95, -1.1, 1.3],
          [2.95, -1.1, 1.3],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 2.1, 16]} />
            <meshStandardMaterial color="#020617" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Matte Desk Mat */}
      <RoundedBox args={[4.4, 0.01, 1.75]} radius={0.01} position={[0, 0.005, 0.08]} receiveShadow>
        <meshStandardMaterial color="#1e293b" roughness={0.92} metalness={0.05} />
      </RoundedBox>

      {/* Wireless Ergonomic Mouse */}
      <group position={[1.05, 0.012, 0.28]} rotation={[0, -0.12, 0]}>
        <RoundedBox args={[0.14, 0.042, 0.24]} radius={0.02} smoothness={4} position={[0, 0.021, 0]} castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.38} metalness={0.35} />
        </RoundedBox>
        {/* Scroll Wheel */}
        <mesh position={[0, 0.042, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.014, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Subtle Emerald DPI Indicator */}
        <mesh position={[0, 0.043, -0.01]}>
          <boxGeometry args={[0.014, 0.003, 0.022]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* ================= 1. LAPTOP (CENTER) ================= */}
      <group
        position={[0, 0.01, -0.22]}
        onClick={(e) => {
          if (activeFocus !== 'laptop') {
            e.stopPropagation();
            onSelectFocus('laptop');
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleCursor('laptop');
        }}
        onPointerOut={() => handleCursor(null)}
      >
        <RoundedBox args={[1.54, 0.032, 0.98]} radius={0.014} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            color={hovered === 'laptop' && activeFocus !== 'laptop' ? '#334155' : '#1e293b'}
            metalness={0.82}
            roughness={0.22}
          />
        </RoundedBox>

        <mesh position={[0, 0.017, -0.08]}>
          <boxGeometry args={[1.32, 0.004, 0.48]} />
          <meshStandardMaterial color="#020617" roughness={0.85} />
        </mesh>

        {/* Tactile Keycap Rows */}
        {[-0.24, -0.14, -0.04, 0.06].map((zPos, rowIdx) => (
          <mesh key={rowIdx} position={[0, 0.021, zPos]}>
            <boxGeometry args={[1.24, 0.006, 0.072]} />
            <meshStandardMaterial color="#0f172a" roughness={0.55} metalness={0.2} />
          </mesh>
        ))}

        {/* Trackpad */}
        <mesh position={[0, 0.017, 0.29]}>
          <boxGeometry args={[0.48, 0.004, 0.27]} />
          <meshStandardMaterial color="#0f172a" roughness={0.32} metalness={0.45} />
        </mesh>

        <mesh position={[0, 0.02, -0.47]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.014, 0.014, 1.12, 16]} />
          <meshStandardMaterial color="#020617" metalness={0.8} roughness={0.2} />
        </mesh>

        <group position={[0, 0.02, -0.47]} rotation={[-0.28, 0, 0]}>
          <RoundedBox args={[1.54, 0.96, 0.026]} radius={0.014} smoothness={4} position={[0, 0.48, 0]} castShadow>
            <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.2} />
          </RoundedBox>

          <mesh position={[0, 0.48, 0.014]}>
            <planeGeometry args={[1.47, 0.9]} />
            <meshStandardMaterial color="#020617" roughness={0.18} metalness={0.1} />
          </mesh>

          <mesh position={[0, 0.48, 0.015]}>
            <planeGeometry args={[1.42, 0.85]} />
            <meshStandardMaterial
              color="#020617"
              emissive="#10b981"
              emissiveIntensity={activeFocus === 'laptop' ? 0.07 : 0.03}
            />
          </mesh>

          <Html
            transform
            portal={htmlPortal as React.RefObject<HTMLElement>}
            distanceFactor={0.67}
            zIndexRange={[20, 1]}
            position={[0, 0.48, 0.022]}
            style={{
              pointerEvents: activeFocus === 'laptop' ? 'auto' : 'none',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              style={{ width: '840px', height: '500px' }}
            >
              <LaptopScreen isFocused={activeFocus === 'laptop'} />
            </div>
          </Html>
        </group>
      </group>

      {/* ================= 2. TABLET + THERMAL PRINTER (LEFT) ================= */}
      <group
        position={[-1.78, 0.01, 0.22]}
        rotation={[0, 0.38, 0]}
        onClick={(e) => {
          if (activeFocus !== 'tablet') {
            e.stopPropagation();
            onSelectFocus('tablet');
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleCursor('tablet');
        }}
        onPointerOut={() => handleCursor(null)}
      >
        <RoundedBox args={[0.52, 0.022, 0.38]} radius={0.01} position={[0, 0.011, 0]} castShadow>
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0.14, -0.08]} rotation={[-0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.12, 0.26, 0.022]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
        </mesh>

        <group position={[0, 0.27, 0.01]} rotation={[-0.68, 0, 0]}>
          <RoundedBox args={[0.78, 0.55, 0.024]} radius={0.02} smoothness={4} castShadow>
            <meshStandardMaterial
              color={hovered === 'tablet' && activeFocus !== 'tablet' ? '#334155' : '#0f172a'}
              metalness={0.78}
              roughness={0.22}
            />
          </RoundedBox>

          <mesh position={[0, 0, 0.013]}>
            <planeGeometry args={[0.72, 0.49]} />
            <meshStandardMaterial color="#020617" />
          </mesh>

          <Html
            transform
            portal={htmlPortal as React.RefObject<HTMLElement>}
            distanceFactor={0.5}
            zIndexRange={[20, 1]}
            position={[0, 0, 0.02]}
            style={{
              pointerEvents: activeFocus === 'tablet' ? 'auto' : 'none',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              style={{ width: '560px', height: '384px' }}
            >
              <TabletScreen isFocused={activeFocus === 'tablet'} />
            </div>
          </Html>
        </group>
      </group>

      {/* Compact Thermal Receipt Printer */}
      <group
        position={[-2.44, 0.01, -0.24]}
        rotation={[0, 0.22, 0]}
        onClick={(e) => {
          if (activeFocus !== 'tablet') {
            e.stopPropagation();
            onSelectFocus('tablet');
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleCursor('tablet');
        }}
        onPointerOut={() => handleCursor(null)}
      >
        <RoundedBox args={[0.32, 0.22, 0.34]} radius={0.02} smoothness={4} position={[0, 0.11, 0]} castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.35} />
        </RoundedBox>
        <mesh position={[0.11, 0.18, 0.172]}>
          <sphereGeometry args={[0.012, 12, 12]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[0, 0.25, 0.04]} rotation={[-0.18, 0, 0]} castShadow>
          <boxGeometry args={[0.17, 0.14, 0.004]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.85} />
        </mesh>
      </group>

      {/* ================= 3. SMARTPHONE + DOCK (RIGHT) ================= */}
      <group
        position={[1.55, 0.01, 0.26]}
        rotation={[0, -0.36, 0]}
        onClick={(e) => {
          if (activeFocus !== 'phone') {
            e.stopPropagation();
            onSelectFocus('phone');
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleCursor('phone');
        }}
        onPointerOut={() => handleCursor(null)}
      >
        <mesh position={[0, 0.014, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 0.028, 24]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.14, -0.04]} rotation={[-0.32, 0, 0]} castShadow>
          <boxGeometry args={[0.036, 0.26, 0.022]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
        </mesh>

        <group position={[0, 0.28, 0.01]} rotation={[-0.32, 0, 0]}>
          <RoundedBox args={[0.32, 0.63, 0.022]} radius={0.025} smoothness={4} castShadow>
            <meshStandardMaterial
              color={hovered === 'phone' && activeFocus !== 'phone' ? '#334155' : '#0f172a'}
              metalness={0.88}
              roughness={0.18}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.012]}>
            <planeGeometry args={[0.29, 0.59]} />
            <meshStandardMaterial color="#020617" />
          </mesh>

          <Html
            transform
            portal={htmlPortal as React.RefObject<HTMLElement>}
            distanceFactor={0.4}
            zIndexRange={[20, 1]}
            position={[0, 0, 0.019]}
            style={{
              pointerEvents: activeFocus === 'phone' ? 'auto' : 'none',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              style={{ width: '280px', height: '570px' }}
            >
              <PhoneScreen isFocused={activeFocus === 'phone'} />
            </div>
          </Html>
        </group>
      </group>

      {/* ================= 4. SMART SPEAKER WITH BREATHING RING ================= */}
      <group
        position={[1.38, 0.01, -0.82]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectFocus('phone');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleCursor('phone');
        }}
        onPointerOut={() => handleCursor(null)}
      >
        <mesh position={[0, 0.13, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.15, 0.26, 32]} />
          <meshStandardMaterial color="#0f172a" roughness={0.55} metalness={0.35} />
        </mesh>
        {/* Top cap */}
        <mesh position={[0, 0.262, 0]}>
          <cylinderGeometry args={[0.136, 0.136, 0.008, 32]} />
          <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.6} />
        </mesh>
        {/* Breathing Emerald LED Ring */}
        <mesh ref={speakerRingRef} position={[0, 0.265, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.008, 12, 40]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.1} />
        </mesh>
      </group>

      {/* ================= 5. COFFEE MUG (FAR RIGHT) ================= */}
      <group
        position={[2.25, 0.01, -0.45]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectFocus('mug');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleCursor('mug');
        }}
        onPointerOut={() => handleCursor(null)}
      >
        <mesh position={[0, 0.008, 0]} receiveShadow>
          <cylinderGeometry args={[0.19, 0.19, 0.016, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>

        {/* Optional Blender .glb coffee cup with procedural mesh fallback */}
        <GltfModel
          url="/models/coffee-cup.glb"
          targetSize={0.28}
          fallback={
            <group>
              <mesh position={[0, 0.125, 0]} castShadow>
                <cylinderGeometry args={[0.125, 0.11, 0.22, 28]} />
                <meshStandardMaterial
                  color={hovered === 'mug' ? '#1e293b' : '#0f172a'}
                  roughness={0.3}
                  metalness={0.2}
                />
              </mesh>

              <mesh position={[0, 0.232, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.123, 0.007, 12, 32]} />
                <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
              </mesh>

              <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.112, 24]} />
                <meshStandardMaterial color="#27160c" roughness={0.15} metalness={0.1} />
              </mesh>

              <mesh position={[0.135, 0.125, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <torusGeometry args={[0.06, 0.013, 12, 24, Math.PI]} />
                <meshStandardMaterial color="#0f172a" roughness={0.3} />
              </mesh>
            </group>
          }
        />

        <mesh ref={steamRef1} position={[-0.02, 0.29, 0]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshStandardMaterial color="#e2e8f0" transparent opacity={0.22} depthWrite={false} />
        </mesh>
        <mesh ref={steamRef2} position={[0.025, 0.34, 0.02]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshStandardMaterial color="#10b981" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      </group>

      {/* ================= 6. NOTEBOOK & STYLUS PROP (OR OPTIONAL DESK-SETUP GLB) ================= */}
      <group position={[-1.24, 0.01, -0.82]} rotation={[0, 0.18, 0]}>
        <GltfModel
          url="/models/desk-setup.glb"
          targetSize={0.55}
          fallback={
            <group>
              <RoundedBox args={[0.42, 0.028, 0.56]} radius={0.008} position={[0, 0.014, 0]} castShadow receiveShadow>
                <meshStandardMaterial color="#1e293b" roughness={0.75} metalness={0.1} />
              </RoundedBox>
              {/* Emerald bookmark ribbon */}
              <mesh position={[0.14, 0.029, 0.04]}>
                <boxGeometry args={[0.022, 0.003, 0.54]} />
                <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.25} />
              </mesh>
              {/* Metallic Stylus */}
              <mesh position={[0.26, 0.012, 0]} rotation={[Math.PI / 2, 0, -0.08]} castShadow>
                <cylinderGeometry args={[0.01, 0.01, 0.44, 16]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          }
        />
      </group>

      {/* ================= 7. WARM DESK LAMP (BACK LEFT) ================= */}
      <Float speed={1.2} rotationIntensity={0.02} floatIntensity={0.03}>
        <group position={[-2.48, 0.01, -1.04]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.17, 0.04, 24]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.016, 0.02, 1.0, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.14, 1.0, 0.12]} rotation={[0.42, 0, -0.38]} castShadow>
            <coneGeometry args={[0.15, 0.22, 24]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
          </mesh>
          {/* Warm Bulb Glow */}
          <mesh position={[0.16, 0.91, 0.14]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={1.6} />
          </mesh>
          {/* Warm Desk-Lamp Point Light */}
          <pointLight position={[0.18, 0.85, 0.18]} intensity={2.4} distance={5.5} decay={2} color="#fcd34d" />
        </group>
      </Float>
    </group>
  );
};
