import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const TWILIGHT_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TWILIGHT_FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    // Vertical gradient: deep midnight blue -> twilight indigo -> warm dusk amber
    vec3 topColor = vec3(0.015, 0.03, 0.09);
    vec3 midColor = vec3(0.11, 0.10, 0.28);
    vec3 horizonColor = vec3(0.85, 0.44, 0.16);
    vec3 glowColor = vec3(0.98, 0.72, 0.28);

    float h = clamp(vUv.y, 0.0, 1.0);
    vec3 col = mix(horizonColor, midColor, smoothstep(0.16, 0.52, h));
    col = mix(col, topColor, smoothstep(0.48, 0.92, h));

    // Warm sunset glow near center horizon
    float sunDist = length(vec2((vUv.x - 0.48) * 1.4, h - 0.19));
    float sunGlow = exp(-sunDist * 4.5) * 0.55;
    col += glowColor * sunGlow;

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface BuildingSpec {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  windowColor: string;
  hasSpire: boolean;
}

const CITY_BUILDINGS: BuildingSpec[] = [
  { x: -6.2, z: -7.2, w: 0.7, h: 2.3, d: 0.6, windowColor: '#fbbf24', hasSpire: false },
  { x: -5.2, z: -7.6, w: 0.85, h: 3.1, d: 0.7, windowColor: '#10b981', hasSpire: true },
  { x: -4.2, z: -6.9, w: 0.65, h: 2.0, d: 0.6, windowColor: '#fbbf24', hasSpire: false },
  { x: -3.3, z: -7.5, w: 0.9, h: 3.4, d: 0.7, windowColor: '#fbbf24', hasSpire: true },
  { x: -2.3, z: -7.1, w: 0.7, h: 2.4, d: 0.6, windowColor: '#10b981', hasSpire: false },
  { x: -1.4, z: -7.8, w: 0.95, h: 3.7, d: 0.75, windowColor: '#fbbf24', hasSpire: true },
  { x: -0.4, z: -7.3, w: 0.75, h: 2.6, d: 0.6, windowColor: '#38bdf8', hasSpire: false },
  { x: 0.5, z: -7.9, w: 0.9, h: 3.9, d: 0.8, windowColor: '#fbbf24', hasSpire: true },
  { x: 1.5, z: -7.2, w: 0.75, h: 2.7, d: 0.65, windowColor: '#10b981', hasSpire: false },
  { x: 2.4, z: -7.6, w: 0.85, h: 3.2, d: 0.7, windowColor: '#fbbf24', hasSpire: false },
  { x: 3.4, z: -7.0, w: 0.7, h: 2.2, d: 0.6, windowColor: '#fbbf24', hasSpire: false },
  { x: 4.3, z: -7.7, w: 0.95, h: 3.3, d: 0.75, windowColor: '#10b981', hasSpire: true },
  { x: 5.4, z: -7.2, w: 0.8, h: 2.5, d: 0.65, windowColor: '#fbbf24', hasSpire: false },
  { x: 6.4, z: -7.5, w: 0.75, h: 2.8, d: 0.65, windowColor: '#38bdf8', hasSpire: false },
];

const CLOUD_LAYERS = [
  { x: -3.2, y: 2.2, z: -10.2, w: 2.8, h: 0.35, speed: 0.04 },
  { x: 1.8, y: 2.6, z: -10.6, w: 3.4, h: 0.4, speed: 0.03 },
  { x: -0.6, y: 1.7, z: -9.8, w: 2.5, h: 0.28, speed: 0.05 },
  { x: 4.2, y: 2.1, z: -10.4, w: 2.6, h: 0.32, speed: 0.035 },
];

export const StudioRoom: React.FC = () => {
  const cloudsRef = useRef<(THREE.Mesh | null)[]>([]);
  const windowLightsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: TWILIGHT_VERTEX_SHADER,
        fragmentShader: TWILIGHT_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
        },
        depthWrite: false,
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Gentle cloud drift across the twilight sky
    cloudsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = CLOUD_LAYERS[idx];
      const offset = ((t * spec.speed + idx * 2.5) % 14) - 7;
      mesh.position.x = offset;
    });

    // Subtle twinkling on select city skyline window strips
    windowLightsRef.current.forEach((mat, idx) => {
      if (!mat) return;
      mat.emissiveIntensity = 1.05 + Math.sin(t * 1.4 + idx * 1.7) * 0.25;
    });
  });

  return (
    <group>
      {/* ================= 1. STUDIO ROOM ENCLOSURE ================= */}
      {/* Matte Dark Wood/Concrete Floor */}
      <mesh position={[0, -2.2, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 12]} />
        <meshStandardMaterial color="#070d1c" roughness={0.88} metalness={0.08} />
      </mesh>

      {/* Left & Right Architectural Side Walls */}
      <mesh position={[-7.8, 1.1, 0.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 7.2]} />
        <meshStandardMaterial color="#091122" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh position={[7.8, 1.1, 0.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 7.2]} />
        <meshStandardMaterial color="#091122" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 4.4, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 12]} />
        <meshStandardMaterial color="#040814" roughness={0.95} />
      </mesh>

      {/* Rear Wall Framing Around Panoramic Window (z = -1.82) */}
      <group position={[0, 0, -1.82]}>
        {/* Lower Wall Below Window */}
        <mesh position={[0, -1.3, 0]} receiveShadow>
          <boxGeometry args={[16, 1.8, 0.14]} />
          <meshStandardMaterial color="#0b1324" roughness={0.86} metalness={0.08} />
        </mesh>

        {/* Upper Wall Header Above Window */}
        <mesh position={[0, 3.6, 0]} receiveShadow>
          <boxGeometry args={[16, 1.8, 0.14]} />
          <meshStandardMaterial color="#0b1324" roughness={0.86} metalness={0.08} />
        </mesh>

        {/* Left Wall Flank */}
        <mesh position={[-5.55, 1.15, 0]} receiveShadow>
          <boxGeometry args={[4.9, 3.1, 0.14]} />
          <meshStandardMaterial color="#0b1324" roughness={0.86} metalness={0.08} />
        </mesh>

        {/* Right Wall Flank */}
        <mesh position={[5.55, 1.15, 0]} receiveShadow>
          <boxGeometry args={[4.9, 3.1, 0.14]} />
          <meshStandardMaterial color="#0b1324" roughness={0.86} metalness={0.08} />
        </mesh>

        {/* Subtle Acoustic Wood-Slat Accents on Left & Right Flanks */}
        {[-3.95, -3.7, -3.45, 3.45, 3.7, 3.95].map((x, idx) => (
          <mesh key={idx} position={[x, 1.15, 0.08]} castShadow receiveShadow>
            <boxGeometry args={[0.1, 3.05, 0.03]} />
            <meshStandardMaterial color="#172033" roughness={0.72} metalness={0.12} />
          </mesh>
        ))}

        {/* Soft Emerald Bias LED Strip Behind Desk */}
        <mesh position={[0, 0.06, 0.1]}>
          <boxGeometry args={[5.9, 0.024, 0.02]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.35} />
        </mesh>
        <pointLight position={[0, 0.15, 0.3]} intensity={1.0} distance={3.2} decay={2} color="#10b981" />

        {/* Floating Shelf on Left Flank with Plant & Books */}
        <group position={[-4.55, 1.25, 0.22]}>
          <RoundedBox args={[1.15, 0.05, 0.34]} radius={0.01} castShadow receiveShadow>
            <meshStandardMaterial color="#1e293b" roughness={0.65} metalness={0.15} />
          </RoundedBox>

          {/* Small Potted Plant */}
          <group position={[-0.32, 0.025, 0]}>
            <mesh position={[0, 0.08, 0]} castShadow>
              <cylinderGeometry args={[0.085, 0.065, 0.16, 20]} />
              <meshStandardMaterial color="#334155" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.2, 0]} castShadow>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#065f46" roughness={0.8} />
            </mesh>
            <mesh position={[0.06, 0.26, 0.04]} castShadow>
              <sphereGeometry args={[0.075, 14, 14]} />
              <meshStandardMaterial color="#10b981" roughness={0.75} />
            </mesh>
          </group>

          {/* Stacked Books */}
          <RoundedBox args={[0.28, 0.05, 0.2]} radius={0.005} position={[0.2, 0.05, 0]} castShadow>
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </RoundedBox>
          <RoundedBox args={[0.25, 0.045, 0.19]} radius={0.005} position={[0.21, 0.098, 0]} rotation={[0, 0.08, 0]} castShadow>
            <meshStandardMaterial color="#0f766e" roughness={0.7} />
          </RoundedBox>
          <RoundedBox args={[0.22, 0.04, 0.18]} radius={0.005} position={[0.2, 0.14, 0]} rotation={[0, -0.05, 0]} castShadow>
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </RoundedBox>
        </group>
      </group>

      {/* ================= 2. PANORAMIC WINDOW FRAME & GLASS ================= */}
      <group position={[0, 1.15, -1.78]}>
        {/* Outer Aluminum Frame */}
        <mesh position={[0, -1.55, 0]} receiveShadow>
          <boxGeometry args={[6.3, 0.08, 0.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.7} />
        </mesh>
        <mesh position={[0, 1.55, 0]}>
          <boxGeometry args={[6.3, 0.08, 0.18]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.8} />
        </mesh>
        <mesh position={[-3.12, 0, 0]}>
          <boxGeometry args={[0.08, 3.1, 0.18]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.8} />
        </mesh>
        <mesh position={[3.12, 0, 0]}>
          <boxGeometry args={[0.08, 3.1, 0.18]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.8} />
        </mesh>

        {/* Sleek Mullions */}
        <mesh position={[-1.06, 0, 0]}>
          <boxGeometry args={[0.045, 3.06, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.85} />
        </mesh>
        <mesh position={[1.06, 0, 0]}>
          <boxGeometry args={[0.045, 3.06, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[6.2, 0.04, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.85} />
        </mesh>

        {/* Low-Opacity Reflective Window Glass */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[6.18, 3.04]} />
          <meshStandardMaterial
            color="#93c5fd"
            transparent
            opacity={0.08}
            roughness={0.08}
            metalness={0.25}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* ================= 3. OUTDOOR TWILIGHT MOUNTAIN & CITY VISTA ================= */}
      <group>
        {/* Twilight Sunset Sky Backdrop */}
        <mesh position={[0, 2.1, -14]} material={skyMaterial}>
          <planeGeometry args={[34, 18]} />
        </mesh>

        {/* Subtle Twinkling Stars in Upper Twilight Sky */}
        <Sparkles
          position={[0, 3.4, -12.5]}
          count={55}
          scale={[18, 4.5, 1]}
          size={1.6}
          speed={0.18}
          color="#e2e8f0"
          opacity={0.65}
        />

        {/* Gentle Drifting Clouds / Mist */}
        {CLOUD_LAYERS.map((cloud, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              cloudsRef.current[idx] = el;
            }}
            position={[cloud.x, cloud.y, cloud.z]}
          >
            <planeGeometry args={[cloud.w, cloud.h]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.08} depthWrite={false} />
          </mesh>
        ))}

        {/* Far Layered Mountain Silhouettes */}
        {[
          { x: -6.5, z: -11.8, r: 4.5, h: 3.4, color: '#0b1228' },
          { x: -2.2, z: -12.0, r: 5.2, h: 4.1, color: '#0a1024' },
          { x: 2.8, z: -11.6, r: 4.8, h: 3.8, color: '#0b1228' },
          { x: 7.0, z: -12.1, r: 4.4, h: 3.3, color: '#0a1024' },
          { x: -4.2, z: -9.8, r: 3.6, h: 2.7, color: '#0f172a' },
          { x: 0.6, z: -9.6, r: 3.8, h: 2.6, color: '#0f172a' },
          { x: 4.9, z: -9.9, r: 3.5, h: 2.5, color: '#0f172a' },
        ].map((m, idx) => (
          <mesh key={idx} position={[m.x, -1.2 + m.h / 2, m.z]} rotation={[0, idx * 0.4, 0]}>
            <coneGeometry args={[m.r, m.h, 5]} />
            <meshStandardMaterial color={m.color} roughness={0.95} metalness={0.05} />
          </mesh>
        ))}

        {/* Distant City Skyline with Glowing Windows */}
        {CITY_BUILDINGS.map((b, idx) => (
          <group key={idx} position={[b.x, -1.4 + b.h / 2, b.z]}>
            <mesh>
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial color="#070c1b" roughness={0.85} metalness={0.2} />
            </mesh>

            {/* Optional Rooftop Spire */}
            {b.hasSpire && (
              <mesh position={[0, b.h / 2 + 0.22, 0]}>
                <cylinderGeometry args={[0.012, 0.025, 0.44, 8]} />
                <meshStandardMaterial color="#1e293b" />
              </mesh>
            )}

            {/* Glowing Window Strips */}
            {[0.25, 0.0, -0.25].map((yOffset, rowIdx) => (
              <mesh key={rowIdx} position={[0, b.h * 0.2 + yOffset * b.h * 0.45, b.d / 2 + 0.01]}>
                <planeGeometry args={[b.w * 0.62, 0.08]} />
                <meshStandardMaterial
                  ref={(el) => {
                    if (rowIdx === 0) {
                      windowLightsRef.current[idx] = el;
                    }
                  }}
                  color={b.windowColor}
                  emissive={b.windowColor}
                  emissiveIntensity={1.1}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
};
