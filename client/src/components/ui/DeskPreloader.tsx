import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';

export const DeskPreloader: React.FC = () => {
  const { active, progress } = useProgress();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!active && progress >= 100) {
      const timer = setTimeout(() => setHidden(true), 350);
      return () => clearTimeout(timer);
    }
    // Safety fallback so preloader never stalls on cached/procedural scenes
    const safety = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(safety);
  }, [active, progress]);

  if (hidden) return null;

  const pct = Math.min(100, Math.round(progress));

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#020617] flex flex-col items-center justify-center transition-opacity duration-500 pointer-events-none ${
        !active && progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-64 space-y-3 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f172a] border border-emerald-500/30 text-emerald-400 text-[11px] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>INITIALIZING 3D WORKSPACE</span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 ease-out"
            style={{ width: `${Math.max(12, pct)}%` }}
          />
        </div>

        <p className="text-[11px] font-mono text-slate-400">
          Loading Studio Lighting &amp; Shaders ({pct}%)
        </p>
      </div>
    </div>
  );
};
