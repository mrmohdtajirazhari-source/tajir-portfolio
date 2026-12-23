import React, { useEffect, useState } from 'react';
import { Check, Download, FileText, X } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  PORTFOLIO_PROFILE,
  PROJECTS,
  TECH_STACK,
} from '../data/portfolioData';
import { generateResumeDocument } from '../utils/portfolioLogic';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const resumeText = generateResumeDocument(
      PORTFOLIO_PROFILE,
      EXPERIENCE_TIMELINE,
      TECH_STACK,
      PROJECTS
    );
    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Tazirul_Khan_Full_Stack_Developer_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020612]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-cyan-400/35 bg-[#061129] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2 text-cyan-300">
              <FileText className="h-4 w-4" />
              <span className="text-xs font-semibold">Curriculum Vitae · 2026 Edition</span>
            </div>
            <h3 id="resume-modal-title" className="font-display mt-1 text-2xl font-bold text-white">
              {PORTFOLIO_PROFILE.fullName} — {PORTFOLIO_PROFILE.role}
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              {PORTFOLIO_PROFILE.specialties.join(' · ')} · {PORTFOLIO_PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              className="btn-shimmer hero-cta-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap text-slate-950"
            >
              {downloaded ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
              <span>{downloaded ? 'Resume Downloaded' : 'Download Resume (.txt)'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6 text-sm text-slate-300">
          <div>
            <h4 className="font-display text-sm font-bold text-cyan-300">Executive Summary</h4>
            <p className="mt-1.5 leading-relaxed">{PORTFOLIO_PROFILE.extendedBio}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-cyan-300">Professional Experience</h4>
            <div className="mt-3 space-y-4">
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-white/10 bg-[#081635]/80 p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display font-bold text-white">{exp.role}</p>
                    <span className="font-mono text-xs tabular-nums text-cyan-300">{exp.period}</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-300">
                    {exp.achievements.map((ach) => (
                      <li key={ach}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-cyan-300">Core Technologies</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
              {TECH_STACK.map((t) => `${t.name} (${t.years})`).join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
