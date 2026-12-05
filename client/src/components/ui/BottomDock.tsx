import React from 'react';
import { Monitor, Tablet, Smartphone, Coffee, LayoutGrid } from 'lucide-react';
import type { FocusTarget } from '../../data/portfolioData';

interface BottomDockProps {
  activeFocus: FocusTarget;
  onSelectFocus: (target: FocusTarget) => void;
}

const DOCK_ITEMS: { id: FocusTarget; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'overview', label: 'Desk Overview', icon: LayoutGrid },
  { id: 'laptop', label: 'Laptop', icon: Monitor },
  { id: 'tablet', label: 'Tablet OCR', icon: Tablet },
  { id: 'phone', label: 'Jarvis AI', icon: Smartphone },
  { id: 'mug', label: 'Contact / About', icon: Coffee },
];

export const BottomDock: React.FC<BottomDockProps> = ({ activeFocus, onSelectFocus }) => {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-3">
      <nav
        aria-label="3D Desk Camera Controls"
        className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#0f172a]/80 backdrop-blur-xl border border-slate-700/60 shadow-2xl shadow-black/60"
      >
        {DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeFocus === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectFocus(id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/25'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Icon size={15} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
