import React, { useEffect, useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  Terminal,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import type { ProjectEntry } from '../../data/portfolioData';
import { publicApi } from '../../services/api';
import type { ProjectDto } from '../../services/api';

interface LaptopScreenProps {
  isFocused: boolean;
}

type TabMode = 'projects' | 'stack' | 'experience';
type FilterCategory = 'all' | 'fullstack' | 'systems';

function mapDtoToProjectEntry(dto: ProjectDto): ProjectEntry & { subtitle?: string } {
  return {
    id: dto.id,
    title: dto.title,
    subtitle: dto.category || 'System',
    shortDesc: dto.shortDescription,
    longDesc: dto.description,
    category:
      dto.category === 'frontend' || dto.category === 'systems' ? dto.category : 'fullstack',
    categoryLabel: dto.category ? dto.category.toUpperCase() : 'FULL STACK',
    tags: dto.technologies || [],
    features: [
      dto.shortDescription,
      dto.technologies.length > 0 ? `Core Stack: ${dto.technologies.join(', ')}` : '',
    ].filter(Boolean),
    demoUrl: dto.liveDemoUrl || undefined,
    githubUrl: dto.githubUrl || undefined,
    highlights: dto.featured ? 'FEATURED' : (dto.category || 'SYSTEM').toUpperCase(),
    hasShine: dto.featured,
  };
}

export const LaptopScreen: React.FC<LaptopScreenProps> = ({ isFocused }) => {
  const [activeTab, setActiveTab] = useState<TabMode>('projects');
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<(ProjectEntry & { subtitle?: string }) | null>(null);
  const [projects, setProjects] = useState<(ProjectEntry & { subtitle?: string })[]>(
    PORTFOLIO_DATA.projects
  );
  const [isSyncing, setIsSyncing] = useState(true);

  const { profile, skills, experience, education } = PORTFOLIO_DATA;

  useEffect(() => {
    let mounted = true;
    publicApi
      .getProjects()
      .then((res) => {
        if (!mounted) return;
        if (res && res.data && res.data.length > 0) {
          const apiProjects = res.data.map(mapDtoToProjectEntry);
          const apiTitles = new Set(apiProjects.map((p) => p.title.toLowerCase()));
          const localExtras = PORTFOLIO_DATA.projects.filter(
            (p) => !apiTitles.has(p.title.toLowerCase())
          );
          setProjects([...apiProjects, ...localExtras].slice(0, 6));
        }
      })
      .catch(() => {
        // Graceful fallback to PORTFOLIO_DATA.projects
      })
      .finally(() => {
        if (mounted) setIsSyncing(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div
      className={`w-full h-full rounded-lg overflow-hidden bg-[#020617] text-slate-100 border flex flex-col select-none transition-colors ${
        isFocused ? 'border-emerald-500/60' : 'border-slate-800'
      }`}
    >
      {/* Compact Browser Title Bar */}
      <div className="h-9 bg-[#0f172a] border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          <div className="ml-2 px-2.5 py-0.5 rounded bg-[#020617] border border-slate-800 text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
            {isSyncing ? (
              <Loader2 size={10} className="text-emerald-400 animate-spin" />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            )}
            <span>bharani.dev/{activeTab}</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {(
            [
              { id: 'projects', label: 'Projects', icon: FolderGit2 },
              { id: 'stack', label: 'Stack', icon: Code2 },
              { id: 'experience', label: 'Experience', icon: Briefcase },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setSelectedProject(null);
              }}
              className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                activeTab === id
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon size={12} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Viewport */}
      <div className="flex-1 overflow-y-auto desk-scroll p-3.5 bg-gradient-to-b from-[#020617] to-[#0b1224]">
        {activeTab === 'projects' && !selectedProject && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-2.5">
              <div>
                <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles size={11} />
                  <span>Production Systems &amp; Enterprise Builds</span>
                </div>
                <h2 className="text-sm font-bold text-white mt-0.5">
                  {profile.fullName} — Engineering Portfolio
                </h2>
              </div>

              <div className="flex items-center gap-1">
                {(
                  [
                    { key: 'all', label: `All (${projects.length})` },
                    { key: 'fullstack', label: 'ERP & Full-Stack' },
                    { key: 'systems', label: 'OCR & Systems' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`px-2 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                      filter === tab.key
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'bg-[#0f172a] text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group rounded-lg bg-[#0f172a]/90 border border-slate-800 hover:border-emerald-500/50 p-3 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[9px] font-mono uppercase truncate">
                        {project.categoryLabel || project.highlights}
                      </span>
                      <ExternalLink
                        size={11}
                        className="text-slate-500 group-hover:text-emerald-400 shrink-0 transition-colors"
                      />
                    </div>
                    <h3 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-3 leading-snug">
                      {project.shortDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-slate-800/80">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 text-[9px] font-mono border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && selectedProject && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>Back to All Projects</span>
            </button>

            <div className="rounded-lg bg-[#0f172a] border border-slate-800 p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono">
                    {selectedProject.categoryLabel || selectedProject.highlights}
                  </span>
                  <h2 className="text-base font-bold text-white mt-1.5">{selectedProject.title}</h2>
                </div>
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 rounded bg-emerald-500 text-slate-950 text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-emerald-400"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{selectedProject.longDesc}</p>

              <div>
                <h4 className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider mb-1.5">
                  Architecture &amp; Key Capabilities
                </h4>
                <ul className="grid grid-cols-1 gap-1">
                  {selectedProject.features.slice(0, 5).map((feat, i) => (
                    <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                      <CheckCircle2 size={12} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-800">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-emerald-300 text-[10px] font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stack' && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px] uppercase">
              <Terminal size={13} />
              <span>Technical Stack &amp; Core Proficiencies</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {skills.slice(0, 15).map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-lg bg-[#0f172a] border border-slate-800 p-2.5 flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[11px] font-semibold text-white truncate">{skill.name}</span>
                    <span className="text-[10px] font-mono text-emerald-400">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              {experience.map((exp, i) => (
                <div key={i} className="rounded-lg bg-[#0f172a] border border-slate-800 p-3">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-emerald-400">{exp.period}</span>
                    <span className="text-slate-400">{exp.location}</span>
                  </div>
                  <h3 className="text-xs font-bold text-white mt-1">{exp.title}</h3>
                  <p className="text-[11px] text-emerald-300/90 font-medium">{exp.institution}</p>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-snug line-clamp-4">{exp.description}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg bg-[#0f172a] border border-slate-800 p-3">
              <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-mono mb-1.5">
                <GraduationCap size={13} />
                <span>EDUCATION</span>
              </div>
              {education.map((edu, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{edu.title}</h4>
                    <p className="text-[11px] text-slate-400">
                      {edu.institution} • {edu.period}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">{edu.grade}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
