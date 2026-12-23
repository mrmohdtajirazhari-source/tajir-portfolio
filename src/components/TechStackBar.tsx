import React from 'react';
import { ChevronUp, Plus } from 'lucide-react';
import type { TechStackItem } from '../data/portfolioData';
import { TechBrandIcon } from './TechIcons';

interface TechStackBarProps {
  items: TechStackItem[];
  activeTech: string | null;
  showMore: boolean;
  onToggleMore: () => void;
  onSelectTech: (techName: string) => void;
}

export function TechStackBar({
  items,
  activeTech,
  showMore,
  onToggleMore,
  onSelectTech,
}: TechStackBarProps) {
  const primaryItems = items.filter((item) => item.primary);
  const extendedItems = items.filter((item) => !item.primary);

  return (
    <section aria-label="Technology Stack" className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
      <div className="tech-bar-surface rounded-2xl border border-cyan-400/30 px-4 py-2.5 backdrop-blur-xl sm:px-6">
        <div className="flex flex-col items-stretch gap-4 xl:flex-row xl:items-center xl:justify-between">
          {/* Left Title */}
          <div className="flex shrink-0 items-center justify-between xl:border-r xl:border-cyan-400/20 xl:pr-6">
            <h2 className="font-display text-[17px] font-bold tracking-tight whitespace-nowrap text-cyan-300">
              Technology Stack
            </h2>
            <button
              type="button"
              onClick={onToggleMore}
              aria-expanded={showMore}
              className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-950/40 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-cyan-100 transition-colors hover:border-cyan-300 hover:bg-cyan-900/50 xl:hidden"
            >
              {showMore ? <ChevronUp className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{showMore ? 'Less' : 'More'}</span>
            </button>
          </div>

          {/* 10 Core Tech Icons matching reference */}
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-5 md:grid-cols-10 xl:flex xl:flex-1 xl:items-center xl:justify-between xl:gap-2">
            {primaryItems.map((tech) => {
              const isSelected = activeTech?.toLowerCase() === tech.name.toLowerCase();
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => onSelectTech(tech.name)}
                  aria-pressed={isSelected}
                  title={`Filter projects using ${tech.name}`}
                  className={`group flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? 'bg-cyan-400/20 ring-1 ring-cyan-300/70'
                      : 'hover:-translate-y-0.5 hover:bg-white/5'
                  }`}
                >
                  <TechBrandIcon
                    id={tech.id}
                    className="h-6 w-6 transition-transform duration-200 group-hover:scale-110 sm:h-7 sm:w-7"
                  />
                  <span
                    className={`text-[11px] font-medium whitespace-nowrap transition-colors sm:text-[11.5px] ${
                      isSelected ? 'text-cyan-200' : 'text-slate-200 group-hover:text-white'
                    }`}
                  >
                    {tech.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop "+ More" Button */}
          <div className="hidden shrink-0 xl:block">
            <button
              type="button"
              onClick={onToggleMore}
              aria-expanded={showMore}
              aria-label={showMore ? 'Hide extended technology stack' : 'Show more technologies'}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-[#071a3a]/80 px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-cyan-100 transition-all duration-200 hover:border-cyan-300 hover:bg-cyan-500/20 hover:shadow-[0_0_18px_rgba(0,229,255,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              {showMore ? <ChevronUp className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{showMore ? 'Less' : 'More'}</span>
            </button>
          </div>
        </div>

        {/* Expandable Additional Stack Drawer */}
        {showMore && (
          <div
            data-testid="extended-tech-stack"
            className="mt-4 border-t border-cyan-400/20 pt-4 animate-fade-up"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-xs font-medium text-slate-300">
                Extended Cloud, Frontend & Real-Time Ecosystem — click any technology to filter projects
              </p>
              {activeTech && (
                <button
                  type="button"
                  onClick={() => onSelectTech(activeTech)}
                  className="text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Clear filter ({activeTech})
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {extendedItems.map((tech) => {
                const isSelected = activeTech?.toLowerCase() === tech.name.toLowerCase();
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => onSelectTech(tech.name)}
                    aria-pressed={isSelected}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-cyan-300 bg-cyan-500/20 text-white'
                        : 'border-cyan-500/20 bg-[#05122b]/80 text-slate-200 hover:border-cyan-400/50 hover:bg-[#091d42]'
                    }`}
                  >
                    <span className="truncate text-xs font-semibold">{tech.name}</span>
                    <span className="font-mono text-[11px] tabular-nums text-cyan-300/85">
                      {tech.years}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
