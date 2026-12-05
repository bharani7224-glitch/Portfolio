import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Lock,
  ArrowLeft,
  Coffee,
  X,
} from 'lucide-react';
import { Github, Linkedin } from '../components/SocialIcons';
import { DeskScene } from '../components/3d/DeskScene';
import { BottomDock } from '../components/ui/BottomDock';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { FocusTarget } from '../data/portfolioData';
import bharaniImg from '../assets/bharani.jpg';

const HOVER_LABELS: Record<Exclude<FocusTarget, 'overview'>, string> = {
  laptop: 'Laptop — View Projects, Stack & Experience',
  tablet: 'Tablet — Try TallyBridge OCR Demo',
  phone: 'Phone & Smart Speaker — Chat with Jarvis AI',
  mug: 'Coffee Mug — About & Contact Details',
};

export const PortfolioPage: React.FC = () => {
  const [activeFocus, setActiveFocus] = useState<FocusTarget>('overview');
  const [hoveredTarget, setHoveredTarget] = useState<FocusTarget | null>(null);
  const { profile } = PORTFOLIO_DATA;

  const githubUrl = profile.socials.find((s) => s.platform === 'GitHub')?.url;
  const linkedinUrl = profile.socials.find((s) => s.platform === 'LinkedIn')?.url;

  // Press Escape to smoothly return to Desk Overview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeFocus !== 'overview') {
        setActiveFocus('overview');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFocus]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#020617] text-slate-100">
      {/* Full-Viewport Interactive 3D Desk */}
      <DeskScene
        activeFocus={activeFocus}
        onSelectFocus={setActiveFocus}
        onHoverTarget={setHoveredTarget}
      />

      {/* Minimal Top Glassmorphic HUD */}
      <header className="fixed top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80">
          <img
            src={bharaniImg}
            alt={profile.fullName}
            className="w-8 h-8 rounded-full object-cover border border-emerald-500/40"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-tight">{profile.fullName}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Available for hire" />
            </div>
            <p className="text-[10px] text-slate-400 font-mono">{profile.headline}</p>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {activeFocus !== 'overview' && (
            <button
              type="button"
              onClick={() => setActiveFocus('overview')}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold flex items-center gap-1.5 shadow-lg cursor-pointer transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Back to Desk</span>
              <span className="hidden sm:inline text-[10px] font-mono opacity-75">(ESC)</span>
            </button>
          )}

          <div className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-1.5 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-slate-800/60 transition-colors"
              >
                <Github size={15} />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-1.5 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-slate-800/60 transition-colors"
              >
                <Linkedin size={15} />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="p-1.5 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-slate-800/60 transition-colors"
            >
              <Mail size={15} />
            </a>
            <Link
              to="/admin"
              className="ml-1 px-2 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1 transition-colors"
            >
              <Lock size={11} className="text-emerald-400" />
              <span>CMS</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Compact Hover Badge when hovering interactive 3D items in Overview */}
      {activeFocus === 'overview' && hoveredTarget && hoveredTarget !== 'overview' && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-full bg-[#0f172a]/90 backdrop-blur-xl border border-emerald-500/40 text-xs font-mono text-emerald-300 shadow-lg flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{HOVER_LABELS[hoveredTarget]}</span>
          </div>
        </div>
      )}

      {/* Contact / About Overlay Card when Coffee Mug is focused */}
      {activeFocus === 'mug' && (
        <aside className="fixed left-4 sm:left-8 top-20 bottom-24 w-[calc(100vw-2rem)] sm:w-96 z-30 flex items-center pointer-events-none">
          <div className="pointer-events-auto w-full max-h-full overflow-y-auto desk-scroll rounded-2xl bg-[#0f172a]/90 backdrop-blur-xl border border-emerald-500/40 p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase">
                <Coffee size={14} />
                <span>About &amp; Contact</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveFocus('overview')}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close contact panel"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={bharaniImg}
                alt={profile.fullName}
                className="w-12 h-12 rounded-xl object-cover border border-emerald-500/40"
              />
              <div>
                <h2 className="text-base font-bold text-white">{profile.fullName}</h2>
                <p className="text-xs text-emerald-400 font-mono">{profile.experienceSummary}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{profile.bioAbout1}</p>
            <p className="text-xs text-slate-400 leading-relaxed">{profile.bioAbout2}</p>

            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Mail size={14} className="text-emerald-400 shrink-0" />
                <span>{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Phone size={14} className="text-emerald-400 shrink-0" />
                <span>{profile.phone}</span>
              </a>
              <div className="flex items-center gap-2.5 text-slate-400">
                <MapPin size={14} className="text-emerald-400 shrink-0" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={profile.resumeUrl}
                download="Bharani's Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download size={14} />
                <span>Resume PDF</span>
              </a>
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </aside>
      )}

      {/* Floating Bottom Dock */}
      <BottomDock activeFocus={activeFocus} onSelectFocus={setActiveFocus} />
    </div>
  );
};
