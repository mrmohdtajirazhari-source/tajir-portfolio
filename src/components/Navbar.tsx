import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { TKLogo } from './TechIcons';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#030918]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[62px] max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Lockup (TK geometric logo + Tazirul Khan / Full Stack Developer) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <TKLogo className="h-8 w-11 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="font-display block text-[18px] font-bold tracking-tight text-white">
              {PORTFOLIO_PROFILE.fullName}
            </span>
            <span className="block text-[11.5px] font-medium text-slate-300/85">
              {PORTFOLIO_PROFILE.role}
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-cyan-300'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(0,229,255,0.95)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Availability CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden items-center gap-2.5 rounded-full border border-emerald-400/55 bg-emerald-950/40 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-900/50 hover:shadow-[0_0_26px_rgba(16,185,129,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]"
            />
            <span>{PORTFOLIO_PROFILE.availabilityLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-[#071530] text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-cyan-500/15 bg-[#040d21]/98 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-200'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/55 bg-emerald-950/45 px-4 py-2.5 text-sm font-medium text-emerald-100"
            >
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{PORTFOLIO_PROFILE.availabilityLabel}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
