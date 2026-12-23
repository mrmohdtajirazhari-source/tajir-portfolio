import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Download,
  Globe,
  Layers,
  MessageCircle,
  Rocket,
} from 'lucide-react';
import {
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECTS,
  TECH_STACK,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { filterProjects } from './utils/portfolioLogic';
import { Navbar } from './components/Navbar';
import { WaveParticlesCanvas } from './components/WaveParticlesCanvas';
import { NeuralHeroVisual } from './components/NeuralHeroCanvas';
import { TechStackBar } from './components/TechStackBar';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { PortfolioSections } from './components/PortfolioSections';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showMoreTech, setShowMoreTech] = useState<boolean>(false);
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [prefilledInquirySubject, setPrefilledInquirySubject] = useState<string | null>(null);

  // Sync active nav underline as user scrolls through sections
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTechFilter = (techName: string) => {
    setActiveTech((prev) => {
      const next = prev?.toLowerCase() === techName.toLowerCase() ? null : techName;
      if (next) {
        setShowAllProjects(true);
      }
      return next;
    });
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleAllProjects = () => {
    setShowAllProjects((prev) => {
      const next = !prev;
      if (!next) {
        setSelectedCategory('All');
        setActiveTech(null);
        setSearchQuery('');
      }
      return next;
    });
  };

  const filteredProjects = useMemo(() => {
    const isDefaultFeatured =
      !showAllProjects &&
      activeTech === null &&
      selectedCategory === 'All' &&
      searchQuery.trim().length === 0;

    return filterProjects(PROJECTS, {
      category: selectedCategory,
      techFilter: activeTech,
      searchQuery,
      featuredOnly: isDefaultFeatured,
    });
  }, [showAllProjects, activeTech, selectedCategory, searchQuery]);

  const handleStartProjectInquiry = (projectTitle: string) => {
    setSelectedProject(null);
    setPrefilledInquirySubject(projectTitle);
    scrollToSection('contact');
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#030816] text-slate-100">
      {/* Ambient Cosmic Neon Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="animate-pulse-glow absolute top-10 right-[8%] h-[520px] w-[520px] rounded-full bg-blue-600/16 blur-[140px]" />
        <div className="absolute top-[22%] right-[24%] h-[360px] w-[360px] rounded-full bg-violet-600/14 blur-[120px]" />
      </div>

      {/* Top Navigation */}
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10">
        {/* HERO + TECH STACK + FEATURED PROJECTS (Matches Uploaded Reference Composition) */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="relative overflow-hidden pt-3 pb-2 sm:pt-4"
        >
          {/* Animated Flowing Dot-Wave Horizon Canvas */}
          <WaveParticlesCanvas />

          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
            <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-4">
              {/* Left Hero Content */}
              <div className="animate-fade-up space-y-3.5 lg:col-span-6">
                {/* Greeting Chip matching reference */}
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-[#071633]/85 px-4 py-1.5 text-[13.5px] font-medium text-slate-100 shadow-[0_0_20px_rgba(0,229,255,0.14)] backdrop-blur-md">
                  <span role="img" aria-label="Waving hand">
                    👋
                  </span>
                  <span>Hello, I&apos;m</span>
                </div>

                {/* Display Name & Role */}
                <div>
                  <h1
                    id="hero-heading"
                    className="font-display text-5xl leading-[1.04] font-extrabold tracking-tight text-balance sm:text-[58px] xl:text-[64px]"
                  >
                    <span className="text-white">{PORTFOLIO_PROFILE.firstName} </span>
                    <span className="bg-gradient-to-r from-[#22D3EE] via-[#00E5FF] to-[#38BDF8] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,229,255,0.35)]">
                      {PORTFOLIO_PROFILE.lastName}
                    </span>
                  </h1>
                  <p className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                    {PORTFOLIO_PROFILE.role}
                  </p>
                  <p className="mt-1.5 text-[14.5px] font-medium text-slate-200 sm:text-[15.5px]">
                    {PORTFOLIO_PROFILE.specialties.map((item, idx) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {idx < PORTFOLIO_PROFILE.specialties.length - 1 && (
                          <span aria-hidden="true" className="mx-2.5 text-cyan-400/65">
                            |
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                {/* Value Proposition Copy */}
                <p className="max-w-[560px] text-[15px] leading-relaxed text-slate-300">
                  {PORTFOLIO_PROFILE.bio}
                </p>

                {/* 3 Highlight Metrics Row */}
                <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-cyan-400/20">
                  {PORTFOLIO_PROFILE.metrics.map((metric, idx) => (
                    <div
                      key={metric.id}
                      className={`flex items-center gap-3 ${idx > 0 ? 'sm:pl-4' : ''} ${idx < 2 ? 'sm:pr-3' : ''}`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                        {metric.icon === 'calendar' && <Calendar className="h-4.5 w-4.5" />}
                        {metric.icon === 'layers' && <Layers className="h-4.5 w-4.5" />}
                        {metric.icon === 'globe' && <Globe className="h-4.5 w-4.5" />}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[13.5px] leading-tight font-bold whitespace-nowrap text-white">
                          {metric.title}
                        </p>
                        <p className="mt-0.5 text-[11.5px] leading-tight text-slate-300/85">
                          {metric.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Primary & Secondary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="btn-shimmer hero-cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold whitespace-nowrap text-slate-950 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    <Rocket className="h-4 w-4" />
                    <span>Explore My Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/55 bg-[#061836]/80 px-5 py-3 text-[13.5px] font-semibold whitespace-nowrap text-white shadow-[0_0_20px_rgba(6,182,212,0.16)] transition-all duration-200 hover:border-cyan-300 hover:bg-cyan-500/15 hover:shadow-[0_0_26px_rgba(6,182,212,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Download className="h-4 w-4 text-cyan-300" />
                    <span>Download My Resume</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-400/60 bg-[#140e34]/80 px-5 py-3 text-[13.5px] font-semibold whitespace-nowrap text-white shadow-[0_0_20px_rgba(139,92,246,0.18)] transition-all duration-200 hover:border-violet-300 hover:bg-violet-500/20 hover:shadow-[0_0_26px_rgba(139,92,246,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                  >
                    <MessageCircle className="h-4 w-4 text-violet-300" />
                    <span>Contact Me</span>
                  </button>
                </div>
              </div>

              {/* Right Hero Animated 3D Neural Brain & Floating Tech Ecosystem */}
              <div className="lg:col-span-6">
                <NeuralHeroVisual onSelectTech={handleSelectTechFilter} />
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY STACK BAR */}
        <TechStackBar
          items={TECH_STACK}
          activeTech={activeTech}
          showMore={showMoreTech}
          onToggleMore={() => setShowMoreTech((prev) => !prev)}
          onSelectTech={handleSelectTechFilter}
        />

        {/* FEATURED PROJECTS (7-Card Showcase Row + Expandable Filters) */}
        <FeaturedProjectsSection
          projects={filteredProjects}
          showAllControls={showAllProjects}
          selectedCategory={selectedCategory}
          activeTech={activeTech}
          searchQuery={searchQuery}
          onToggleAllControls={handleToggleAllProjects}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onClearTechFilter={() => setActiveTech(null)}
          onOpenProject={setSelectedProject}
        />

        {/* BELOW-THE-FOLD PORTFOLIO SECTIONS (About, Experience, Skills, Resume, Contact, Footer) */}
        <PortfolioSections
          prefilledProjectSubject={prefilledInquirySubject}
          onClearPrefilledSubject={() => setPrefilledInquirySubject(null)}
          onOpenResume={() => setResumeOpen(true)}
          onSelectTechToFilter={handleSelectTechFilter}
          onNavigate={scrollToSection}
        />
      </main>

      {/* INTERACTIVE MODALS */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartInquiry={handleStartProjectInquiry}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
