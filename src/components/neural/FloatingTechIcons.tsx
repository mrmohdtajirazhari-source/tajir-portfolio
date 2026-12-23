import React, { useState } from 'react';
import { TechBrandIcon } from '../TechIcons';

interface FloatingTechIconsProps {
  onSelectTech: (techName: string) => void;
}

const FLOATING_BADGES = [
  {
    id: 'flutter',
    name: 'Flutter',
    cardClass:
      'border-[#00E5FF]/45 bg-[#06152f]/90 shadow-[0_0_22px_rgba(0,229,255,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]',
    positionClass: 'top-[2%] right-[5%]',
    animClass: 'animate-float-slow',
    delay: '0s',
  },
  {
    id: 'android',
    name: 'Android',
    cardClass:
      'border-emerald-400/45 bg-[#061f24]/90 shadow-[0_0_22px_rgba(61,220,132,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]',
    positionClass: 'top-[21%] right-[0%]',
    animClass: 'animate-float-alt',
    delay: '0.6s',
  },
  {
    id: 'php',
    name: 'PHP',
    cardClass:
      'border-[#895CFF]/50 bg-[#11153a]/90 shadow-[0_0_22px_rgba(137,92,255,0.24),inset_0_1px_0_rgba(255,255,255,0.16)]',
    positionClass: 'top-[42%] right-[-1%]',
    animClass: 'animate-float-slow',
    delay: '1.15s',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    cardClass:
      'border-rose-500/50 bg-[#230c22]/90 shadow-[0_0_22px_rgba(244,63,94,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]',
    positionClass: 'top-[63%] right-[2%]',
    animClass: 'animate-float-alt',
    delay: '1.7s',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    cardClass:
      'border-green-400/45 bg-[#072120]/90 shadow-[0_0_22px_rgba(74,222,128,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]',
    positionClass: 'top-[81%] right-[11%]',
    animClass: 'animate-float-slow',
    delay: '2.25s',
  },
] as const;

/**
 * Preserves the floating glassmorphism technology cards (Flutter, Android, PHP, Laravel, Node.js)
 * and floating code window positioned cleanly around the perimeter so they never occlude the 3D brain or hero copy.
 * Uses crisp translucent fills without CSS backdrop-filter over the WebGL surface for lossless frame pacing.
 */
export function FloatingTechIcons({ onSelectTech }: FloatingTechIconsProps) {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <>
      {/* Floating Code Window Card (upper-left perimeter, clear of hero text & brain core) */}
      <div
        aria-hidden="true"
        className="animate-float-code pointer-events-none absolute top-[6%] left-[0%] z-10 hidden w-[138px] rounded-xl border border-[#00E5FF]/35 bg-[#06132e]/90 p-2.5 shadow-[0_0_24px_rgba(0,229,255,0.18),inset_0_1px_0_rgba(255,255,255,0.14)] sm:block"
      >
        <div className="mb-1.5 flex items-center justify-between border-b border-cyan-400/15 pb-1">
          <span className="font-mono text-[9.5px] font-semibold text-cyan-300">&lt;/&gt;</span>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-7 rounded bg-cyan-400/85" />
            <span className="h-1.5 w-11 rounded bg-indigo-400/75" />
          </div>
          <div className="flex items-center gap-1.5 pl-2">
            <span className="h-1.5 w-9 rounded bg-amber-300/75" />
            <span className="h-1.5 w-6 rounded bg-slate-300/60" />
          </div>
          <div className="flex items-center gap-1.5 pl-2">
            <span className="h-1.5 w-5 rounded bg-emerald-400/80" />
            <span className="h-1.5 w-12 rounded bg-cyan-300/65" />
          </div>
          <div className="flex items-center gap-1.5 pl-3.5">
            <span className="h-1.5 w-9 rounded bg-violet-400/80" />
            <span className="h-1.5 w-4 rounded bg-sky-300/75" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-8 rounded bg-cyan-400/75" />
            <span className="h-1.5 w-7 rounded bg-rose-400/75" />
          </div>
        </div>
      </div>

      {/* 5 Floating Glowing Technology Badges curving along the right arc */}
      {FLOATING_BADGES.map((badge) => (
        <button
          key={badge.id}
          type="button"
          onClick={() => onSelectTech(badge.name)}
          onMouseEnter={() => setHoveredTech(badge.name)}
          onMouseLeave={() => setHoveredTech(null)}
          aria-label={`Filter projects by ${badge.name}`}
          style={{ animationDelay: badge.delay }}
          className={`group absolute z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 hover:scale-110 hover:[animation-play-state:paused] focus-visible:[animation-play-state:paused] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:h-13 sm:w-13 ${badge.cardClass} ${badge.positionClass} ${badge.animClass}`}
        >
          <TechBrandIcon
            id={badge.id}
            className="h-6 w-6 transition-transform duration-200 group-hover:scale-110 sm:h-7 sm:w-7"
          />
          {hoveredTech === badge.name && (
            <span className="pointer-events-none absolute -left-2 -translate-x-full rounded-md border border-cyan-400/40 bg-[#040e24] px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-cyan-200 shadow-lg">
              {badge.name}
            </span>
          )}
        </button>
      ))}
    </>
  );
}
