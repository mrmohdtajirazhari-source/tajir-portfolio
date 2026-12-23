import React from 'react';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  type ProjectAccent,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface FeaturedProjectsSectionProps {
  projects: ProjectItem[];
  showAllControls: boolean;
  selectedCategory: ProjectCategory;
  activeTech: string | null;
  searchQuery: string;
  onToggleAllControls: () => void;
  onSelectCategory: (cat: ProjectCategory) => void;
  onSearchChange: (value: string) => void;
  onClearTechFilter: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

const ACCENT_CARD_STYLES: Record<ProjectAccent, string> = {
  purple:
    'border-indigo-400/45 bg-gradient-to-b from-[#171642]/90 via-[#0c1130]/95 to-[#070b22] hover:border-indigo-300/80 hover:shadow-[0_12px_34px_rgba(129,140,248,0.28)]',
  cyan:
    'border-sky-400/45 bg-gradient-to-b from-[#0b254a]/90 via-[#081733]/95 to-[#050d21] hover:border-cyan-300/85 hover:shadow-[0_12px_34px_rgba(34,211,238,0.28)]',
  blue:
    'border-blue-400/45 bg-gradient-to-b from-[#0b2352]/90 via-[#081636]/95 to-[#050c22] hover:border-blue-300/85 hover:shadow-[0_12px_34px_rgba(59,130,246,0.3)]',
  violet:
    'border-violet-400/50 bg-gradient-to-b from-[#1c134a]/90 via-[#110d33]/95 to-[#08071f] hover:border-violet-300/85 hover:shadow-[0_12px_34px_rgba(139,92,246,0.3)]',
  magenta:
    'border-fuchsia-400/50 bg-gradient-to-b from-[#2b104b]/90 via-[#180a32]/95 to-[#0b061d] hover:border-fuchsia-300/85 hover:shadow-[0_12px_34px_rgba(217,70,239,0.3)]',
  indigo:
    'border-sky-500/45 bg-gradient-to-b from-[#0c2150]/90 via-[#081434]/95 to-[#050b20] hover:border-sky-300/85 hover:shadow-[0_12px_34px_rgba(56,189,248,0.28)]',
  emerald:
    'border-emerald-400/45 bg-gradient-to-b from-[#08302b]/90 via-[#071f20]/95 to-[#041216] hover:border-emerald-300/85 hover:shadow-[0_12px_34px_rgba(16,185,129,0.28)]',
};

export function FeaturedProjectsSection({
  projects,
  showAllControls,
  selectedCategory,
  activeTech,
  searchQuery,
  onToggleAllControls,
  onSelectCategory,
  onSearchChange,
  onClearTechFilter,
  onOpenProject,
}: FeaturedProjectsSectionProps) {
  const isFilteredView = showAllControls || activeTech !== null || selectedCategory !== 'All' || searchQuery.trim().length > 0;

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="relative z-10 mx-auto max-w-[1380px] px-5 pt-5 pb-10 sm:px-8"
    >
      {/* Header Row matching uploaded reference */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="featured-projects-heading"
            className="font-display text-[24px] font-bold tracking-tight text-white sm:text-[26px]"
          >
            Featured Projects
          </h2>
          <div
            aria-hidden="true"
            className="mt-1.5 h-[3px] w-14 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_12px_rgba(0,229,255,0.85)]"
          />
        </div>

        <button
          type="button"
          onClick={onToggleAllControls}
          aria-expanded={showAllControls}
          className="group inline-flex items-center gap-1.5 text-[14px] font-semibold whitespace-nowrap text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <span>{showAllControls ? 'Show Featured Row' : 'View All Projects'}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Expandable Filter & Search Bar (revealed when user clicks View All Projects or filters by Tech) */}
      {isFilteredView && (
        <div
          data-testid="projects-filter-bar"
          className="mb-6 flex flex-col gap-3 rounded-2xl border border-cyan-400/20 bg-[#06122c]/85 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between animate-fade-up"
        >
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  aria-pressed={active}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    active
                      ? 'bg-cyan-400 text-slate-950 shadow-[0_0_16px_rgba(0,229,255,0.45)]'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeTech && (
              <button
                type="button"
                onClick={onClearTechFilter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
              >
                <span>Tech: {activeTech}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search projects"
                placeholder="Search projects or stack..."
                className="w-full rounded-lg border border-cyan-500/25 bg-[#030b1c] py-2 pr-3 pl-9 text-xs text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Project Cards Grid: 7 columns in one crisp horizontal row on 1440px when in default Featured view */}
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-cyan-400/20 bg-[#06122c]/70 p-10 text-center">
          <p className="font-display text-lg font-semibold text-white">No matching projects found</p>
          <p className="mt-1 text-sm text-slate-300">
            Try clearing your active technology filter or search query to view all portfolio builds.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onSearchChange('');
              onClearTechFilter();
            }}
            className="mt-4 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          data-testid="projects-grid"
          className={
            !isFilteredView
              ? 'grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7'
              : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              style={{ animationDelay: `${index * 45}ms` }}
              aria-label={`View case study for ${project.title}, ${project.subtitle}`}
              className={`group animate-fade-up relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${ACCENT_CARD_STYLES[project.accent]}`}
            >
              {/* Artwork Header */}
              <div className="relative h-[86px] w-full overflow-hidden border-b border-white/10">
                <ProjectArtwork type={project.artworkType} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#080e26] to-transparent"
                />
              </div>

              {/* Card Footer Text & External Icon */}
              <div className="flex flex-1 flex-col justify-between px-3.5 py-2.5">
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display truncate text-[15px] font-bold tracking-tight text-white group-hover:text-cyan-200">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[11.5px] font-medium text-slate-300/85">
                      {project.subtitle}
                    </p>
                  </div>
                  <ExternalLink
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-slate-300/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                  />
                </div>

                {isFilteredView && (
                  <p className="mt-2.5 line-clamp-2 text-[12px] leading-relaxed text-slate-300/85">
                    {project.summary}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
