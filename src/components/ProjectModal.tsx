import React, { useEffect } from 'react';
import { CheckCircle2, Layers, MessageSquare, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartInquiry: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onStartInquiry }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020612]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-400/35 bg-[#061129] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Top Visual Banner */}
        <div className="relative h-44 w-full overflow-hidden border-b border-cyan-400/20">
          <ProjectArtwork type={project.artworkType} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061129] via-[#061129]/45 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#040c1f]/85 text-white transition-colors hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute right-6 bottom-4 left-6">
            <p className="text-xs font-medium text-cyan-300">
              {project.category} · {project.year} · {project.platform}
            </p>
            <h3 id="project-modal-title" className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-slate-300">{project.subtitle}</p>
          </div>
        </div>

        {/* Body Content */}
        <div className="space-y-6 p-6">
          {/* Quantitative Metrics Row */}
          <div className="grid grid-cols-3 gap-3 border-b border-white/10 pb-5">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-cyan-400/15 bg-[#091938]/75 p-3">
                <p className="font-mono text-lg font-bold tabular-nums text-cyan-300 sm:text-xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Overview & Architecture */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-semibold text-white">Product Overview</h4>
            <p className="text-sm leading-relaxed text-slate-300">{project.summary}</p>
          </div>

          <div className="space-y-2 rounded-xl border border-cyan-500/20 bg-[#081533]/80 p-4">
            <div className="flex items-center gap-2 text-cyan-300">
              <Layers className="h-4 w-4" />
              <h4 className="font-display text-sm font-semibold text-white">Engineering Architecture</h4>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{project.architecture}</p>
          </div>

          {/* Key Deliverables */}
          <div className="space-y-2.5">
            <h4 className="font-display text-sm font-semibold text-white">Key Highlights</h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean unboxed technology list */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="text-xs text-slate-300">
              <span className="font-semibold text-white">Built with: </span>
              <span>{project.techStack.join(' · ')}</span>
            </div>

            <button
              type="button"
              onClick={() => onStartInquiry(project.title)}
              className="btn-shimmer hero-cta-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap text-slate-950 transition-transform duration-200 hover:scale-[1.02]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Discuss a Similar Build</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
