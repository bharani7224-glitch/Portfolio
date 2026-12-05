import React, { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PerformanceMonitor,
  Sparkles,
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import type { FocusTarget } from '../../data/portfolioData';
import { CameraRig } from './CameraRig';
import { DeskItems } from './DeskItems';
import { DeskPreloader } from '../ui/DeskPreloader';
import { Monitor, ExternalLink, Mail, MapPin } from 'lucide-react';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface DeskSceneProps {
  activeFocus: FocusTarget;
  onSelectFocus: (target: FocusTarget) => void;
  onHoverTarget?: (target: FocusTarget | null) => void;
}

const WebGLFallbackView: React.FC = () => {
  const { profile, projects } = PORTFOLIO_DATA;
  return (
    <div className="min-h-screen w-full bg-[#020617] text-slate-100 p-6 md:p-12 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8 pb-24">
        <div className="rounded-2xl border border-emerald-500/30 bg-[#0f172a] p-6 md:p-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4">
            <Monitor size={14} />
            <span>2D FALLBACK MODE // WEBGL UNAVAILABLE</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            {profile.fullName} — <span className="text-emerald-400">{profile.headline}</span>
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl leading-relaxed">{profile.bioAbout1}</p>
          <div className="flex flex-wrap gap-4 mt-5 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-emerald-400" />
              {profile.location}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-emerald-400">
              <Mail size={15} className="text-emerald-400" />
              {profile.email}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-800 bg-[#0f172a] p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-semibold text-white">{p.title}</h2>
                {p.demoUrl && (
                  <a href={p.demoUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300">
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
              <p className="text-sm text-slate-400">{p.shortDesc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-slate-800 text-emerald-300 text-[11px] font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DeskScene: React.FC<DeskSceneProps> = ({ activeFocus, onSelectFocus, onHoverTarget }) => {
  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());
  const [dpr, setDpr] = useState<number>(1.5);
  const htmlPortalRef = useRef<HTMLDivElement>(null);

  if (!webglSupported) {
    return <WebGLFallbackView />;
  }

  return (
    <div className="fixed inset-0 w-full h-full bg-[#020617]">
      <DeskPreloader />

      {/* Dedicated Portal Layer Above Canvas for <Html transform> Screens */}
      <div
        ref={htmlPortalRef}
        className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
      />

      <Canvas
        shadows
        dpr={dpr}
        camera={{ position: [0, 2.25, 4.45], fov: 42, near: 0.1, far: 50 }}
        onPointerMissed={() => {
          if (activeFocus !== 'overview') {
            onSelectFocus('overview');
          }
        }}
      >
        <color attach="background" args={['#020617']} />
        <fog attach="fog" args={['#070b1a', 13, 28]} />

        {/* Adaptive GPU Performance Scaler */}
        <PerformanceMonitor
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(1.5)}
        />

        {/* Balanced Studio + Window Sunset Lighting Rig */}
        <ambientLight intensity={0.32} color="#cbd5e1" />
        <directionalLight
          position={[3.5, 5.2, 4]}
          intensity={1.0}
          color="#f8fafc"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
          shadow-camera-near={0.5}
          shadow-camera-far={16}
          shadow-camera-left={-4.5}
          shadow-camera-right={4.5}
          shadow-camera-top={4.5}
          shadow-camera-bottom={-4.5}
        />
        {/* Natural Twilight Light Streaming Through the Panoramic Window */}
        <directionalLight
          position={[0.4, 2.8, -5.5]}
          intensity={0.95}
          color="#fdba74"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0005}
          shadow-camera-near={1}
          shadow-camera-far={14}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
        />
        {/* Emerald Accent Rim Light */}
        <spotLight
          position={[-3.4, 3.8, -2.4]}
          angle={0.52}
          penumbra={0.9}
          intensity={2.6}
          color="#10b981"
        />
        {/* Cool Cyan Rim Light */}
        <spotLight
          position={[3.4, 3.2, -2.2]}
          angle={0.5}
          penumbra={0.9}
          intensity={1.5}
          color="#38bdf8"
        />

        <Suspense fallback={null}>
          {/* Custom Studio Lightformer Softbox Rig */}
          <Environment resolution={256} frames={1}>
            <group rotation={[-Math.PI / 3, 0, 0]}>
              {/* Overhead Softbox Key */}
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#f8fafc"
                scale={[6, 2.2, 1]}
                position={[0, 4.5, -1]}
              />
              {/* Warm Left Fill */}
              <Lightformer
                form="rect"
                intensity={1.2}
                color="#fde68a"
                scale={[3.5, 1.5, 1]}
                position={[-4, 2, 1]}
                rotation={[0, Math.PI / 3, 0]}
              />
              {/* Emerald Rim Strip */}
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#10b981"
                scale={[5, 0.8, 1]}
                position={[0, 2.5, -4.5]}
              />
              {/* Cool Cyan Right Accent */}
              <Lightformer
                form="rect"
                intensity={1.1}
                color="#38bdf8"
                scale={[3.5, 1.2, 1]}
                position={[4, 2, 0]}
                rotation={[0, -Math.PI / 3, 0]}
              />
            </group>
          </Environment>

          <DeskItems
            activeFocus={activeFocus}
            onSelectFocus={onSelectFocus}
            onHoverTarget={onHoverTarget}
            htmlPortal={htmlPortalRef}
          />

          <ContactShadows
            position={[0, 0.002, 0]}
            opacity={0.5}
            scale={10}
            blur={2.4}
            far={3}
            color="#020617"
          />
          <Sparkles count={36} scale={[6, 2.4, 4]} size={1.2} speed={0.2} color="#10b981" opacity={0.28} />

          {/* Selective Bloom (only emissive >= 1.0 glows) & Subtle Vignette */}
          <EffectComposer multisampling={0}>
            <Bloom
              mipmapBlur
              luminanceThreshold={1.0}
              luminanceSmoothing={0.2}
              intensity={0.42}
            />
            <Vignette eskil={false} offset={0.22} darkness={0.42} />
          </EffectComposer>
        </Suspense>

        <CameraRig activeFocus={activeFocus} />
      </Canvas>
    </div>
  );
};
