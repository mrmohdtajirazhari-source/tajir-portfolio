import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Expand,
  FileText,
  Globe,
  Layers,
  Mail,
  Send,
  X,
} from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  TECH_STACK,
  type TechStackItem,
} from '../data/portfolioData';
import {
  createInquiryRecord,
  filterSkills,
  validateContactForm,
  type ContactFormInput,
  type StoredInquiry,
} from '../utils/portfolioLogic';
import { TechBrandIcon, TKLogo } from './TechIcons';

const UPLOADED_CONCEPT_IMG = '/assets/aistudio/Tazirul_Khan_s_Neon_Tech_Portfolio_be12d8e7.png';
const STORAGE_KEY = 'tk_portfolio_inquiries_v1';

const SKILL_CATEGORIES: ('All' | TechStackItem['category'])[] = [
  'All',
  'Mobile',
  'Web & Frontend',
  'Backend & APIs',
  'Databases & Cloud',
];

const PROJECT_TYPES = [
  'Mobile App Development (Flutter / Android)',
  'Full Stack Web Platform (Laravel / Node.js)',
  'SaaS & Backend Architecture',
  'AI-Powered Application',
  'Technical Consulting & Hiring',
];

function RevealContainer({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-section ${visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-95'} ${className}`}
    >
      {children}
    </div>
  );
}

interface PortfolioSectionsProps {
  prefilledProjectSubject: string | null;
  onClearPrefilledSubject: () => void;
  onOpenResume: () => void;
  onSelectTechToFilter: (techName: string) => void;
  onNavigate: (sectionId: string) => void;
}

export function PortfolioSections({
  prefilledProjectSubject,
  onClearPrefilledSubject,
  onOpenResume,
  onSelectTechToFilter,
  onNavigate,
}: PortfolioSectionsProps) {
  const [skillCategory, setSkillCategory] = useState<'All' | TechStackItem['category']>('All');
  const [conceptLightboxOpen, setConceptLightboxOpen] = useState(false);
  const [conceptImgFailed, setConceptImgFailed] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [latestSubmitted, setLatestSubmitted] = useState<StoredInquiry | null>(null);
  const [inquiries, setInquiries] = useState<StoredInquiry[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return [];
  });

  useEffect(() => {
    if (!prefilledProjectSubject) return;
    setFormState((prev) => ({
      ...prev,
      message: `Hi Tazirul, I would like to discuss building a project similar to ${prefilledProjectSubject}.`,
    }));
    onClearPrefilledSubject();
  }, [prefilledProjectSubject, onClearPrefilledSubject]);

  useEffect(() => {
    if (!conceptLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConceptLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conceptLightboxOpen]);

  const visibleSkills = filterSkills(TECH_STACK, skillCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      setLatestSubmitted(null);
      return;
    }

    setFormErrors({});
    const record = createInquiryRecord(formState);
    const updated = [record, ...inquiries].slice(0, 5);
    setInquiries(updated);
    setLatestSubmitted(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
    setFormState({
      name: '',
      email: '',
      projectType: PROJECT_TYPES[0],
      message: '',
    });
  };

  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative z-10 mx-auto max-w-[1380px] border-t border-cyan-500/10 px-5 py-16 sm:px-8 lg:py-20"
      >
        <RevealContainer className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-cyan-300">About Tazirul Khan</p>
              <h2
                id="about-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl"
              >
                Engineering scalable products from mobile interfaces to cloud backends
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                {PORTFOLIO_PROFILE.extendedBio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PORTFOLIO_PROFILE.aboutHighlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-cyan-400/20 bg-[#071530]/75 p-4 transition-colors hover:border-cyan-400/45"
                >
                  <p className="font-mono text-2xl font-bold tabular-nums text-cyan-300">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#051026]/80 p-4">
                <Layers className="h-5 w-5 text-cyan-400" />
                <h3 className="font-display mt-2.5 text-sm font-bold text-white">Mobile First</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Native Android (Kotlin/Java) and cross-platform Flutter apps built for smooth 60fps interaction.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#051026]/80 p-4">
                <Globe className="h-5 w-5 text-sky-400" />
                <h3 className="font-display mt-2.5 text-sm font-bold text-white">Web Platforms</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  High-conversion portals, LMS/CMS suites, and interactive SaaS dashboards built for scale.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#051026]/80 p-4">
                <Briefcase className="h-5 w-5 text-violet-400" />
                <h3 className="font-display mt-2.5 text-sm font-bold text-white">Founder Mindset</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  As Founder of SNpie, every architecture decision prioritizes speed-to-market and ROI.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Showcase featuring the user's uploaded visual identity */}
          <div className="flex flex-col justify-between rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#081736]/90 via-[#051026]/95 to-[#090d28] p-5 lg:col-span-6">
            <div className="mb-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-base font-bold text-white">SNpie Visual Craft & Direction</p>
                <p className="text-xs text-slate-300">
                  Original neon-tech portfolio identity · Interactive live edition
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConceptLightboxOpen(true)}
                aria-label="Inspect full-resolution portfolio visual showcase"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-500/20"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Inspect Visual</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setConceptLightboxOpen(true)}
              aria-label="Open enlarged view of Tazirul Khan portfolio showcase artwork"
              className="group relative aspect-[1672/941] w-full overflow-hidden rounded-xl border border-cyan-400/25 bg-[#020612] text-left focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              {!conceptImgFailed ? (
                <img
                  src={UPLOADED_CONCEPT_IMG}
                  alt="Tazirul Khan neon tech full stack developer portfolio concept showcase"
                  referrerPolicy="no-referrer"
                  onError={() => setConceptImgFailed(true)}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071a3c] to-[#130d38] p-6 text-center">
                  <TKLogo className="h-12 w-16" />
                  <p className="font-display mt-3 text-base font-bold text-white">
                    SNpie — Apps & Website Development
                  </p>
                </div>
              )}
            </button>

            <p className="mt-3 text-xs font-medium text-slate-300">
              Built faithfully from the uploaded neon-tech visual direction with real-time 3D neural canvas, responsive grids, and interactive case studies.
            </p>
          </div>
        </RevealContainer>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="relative z-10 mx-auto max-w-[1380px] border-t border-cyan-500/10 px-5 py-16 sm:px-8 lg:py-20"
      >
        <RevealContainer>
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-cyan-300">Career Journey</p>
            <h2
              id="experience-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Professional Experience
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Over 8 years delivering production-grade mobile and web platforms for international startups, organizations, and SNpie studio clients.
            </p>
          </div>

          <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500/60 before:to-violet-500/20 sm:before:left-[19px]">
            {EXPERIENCE_TIMELINE.map((item) => (
              <article
                key={item.id}
                className="relative pl-11 sm:pl-14"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#030816] shadow-[0_0_12px_rgba(0,229,255,0.8)] sm:left-[13px]"
                />
                <div className="rounded-2xl border border-cyan-400/20 bg-[#06122c]/80 p-6 transition-all duration-200 hover:border-cyan-400/45 hover:bg-[#081736]/90">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-cyan-300">
                        {item.company} <span className="text-slate-500">·</span>{' '}
                        <span className="text-slate-300">{item.location}</span>
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-200">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {item.achievements.map((ach) => (
                      <li key={ach} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-white/10 pt-3.5 text-xs text-slate-400">
                    <span className="font-semibold text-slate-200">Core Stack: </span>
                    {item.technologies.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </RevealContainer>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="relative z-10 mx-auto max-w-[1380px] border-t border-cyan-500/10 px-5 py-16 sm:px-8 lg:py-20"
      >
        <RevealContainer>
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-cyan-300">Technical Capabilities</p>
              <h2
                id="skills-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Skills & Engineering Depth
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter skills by domain"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-cyan-500/20 bg-[#051026]/90 p-1.5"
            >
              {SKILL_CATEGORIES.map((cat) => {
                const isActive = skillCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSkillCategory(cat)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      isActive
                        ? 'bg-cyan-400 text-slate-950 shadow-[0_0_16px_rgba(0,229,255,0.4)]'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="skills-grid"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleSkills.map((skill) => (
              <div
                key={skill.id}
                className="group flex flex-col justify-between rounded-2xl border border-cyan-400/20 bg-[#06122c]/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_12px_30px_rgba(14,165,233,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#040c1f]">
                        <TechBrandIcon id={skill.id} className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-white">{skill.name}</h3>
                        <p className="text-[11.5px] text-slate-400">
                          {skill.category} · {skill.years}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-cyan-300">
                      {skill.proficiency}%
                    </span>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-slate-300">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-all duration-500"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTechToFilter(skill.name)}
                    className="text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    See {skill.name} projects →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </RevealContainer>
      </section>

      {/* RESUME SECTION */}
      <section
        id="resume"
        aria-labelledby="resume-heading"
        className="relative z-10 mx-auto max-w-[1380px] border-t border-cyan-500/10 px-5 py-16 sm:px-8"
      >
        <RevealContainer>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-[#07183a]/90 via-[#081433]/95 to-[#160f3a]/90 p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-cyan-300">
                <FileText className="h-4 w-4" />
                <span className="text-xs font-semibold">Curriculum Vitae & Technical Profile</span>
              </div>
              <h2
                id="resume-heading"
                className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Need a detailed overview of architecture, leadership, and shipped work?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Preview my complete 8+ year engineering track record, SNpie studio portfolio, and full technology matrix or download a clean copy immediately.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-shimmer hero-cta-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold whitespace-nowrap text-slate-950 transition-transform duration-200 hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" />
                <span>Preview & Download Resume</span>
              </button>
            </div>
          </div>
        </RevealContainer>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative z-10 mx-auto max-w-[1380px] border-t border-cyan-500/10 px-5 py-16 sm:px-8 lg:py-20"
      >
        <RevealContainer className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Contact Details & Recent Inquiries */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-cyan-300">Start a Conversation</p>
              <h2
                id="contact-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Let&apos;s build your next digital product
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Available for international full-stack roles, technical leadership, and custom mobile or web product development through SNpie.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-cyan-400/20 bg-[#06122c]/85 p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-400">Direct Email</p>
                    <p className="font-mono text-sm font-medium text-white">
                      {PORTFOLIO_PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-cyan-200 hover:bg-cyan-500/20"
                >
                  {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-[#06122c]/85 p-4">
                <Globe className="h-5 w-5 text-sky-400" />
                <div>
                  <p className="text-xs text-slate-400">Studio & Availability</p>
                  <p className="text-sm font-medium text-white">
                    {PORTFOLIO_PROFILE.studioName} · {PORTFOLIO_PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {inquiries.length > 0 && (
              <div
                data-testid="recent-inquiries"
                className="rounded-2xl border border-emerald-400/25 bg-[#051a24]/75 p-4"
              >
                <p className="text-xs font-semibold text-emerald-300">
                  Your Recent Sent Inquiries ({inquiries.length})
                </p>
                <ul className="mt-2.5 space-y-2">
                  {inquiries.map((inq) => (
                    <li
                      key={inq.id}
                      className="rounded-lg border border-white/10 bg-[#04101d]/90 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white">{inq.name}</span>
                        <span className="font-mono text-[11px] tabular-nums text-cyan-300">
                          {inq.referenceCode}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-slate-300">{inq.projectType}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Validated Interactive Contact Form */}
          <div className="rounded-2xl border border-cyan-400/25 bg-[#06122c]/85 p-6 sm:p-8 lg:col-span-7">
            {latestSubmitted && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/40 bg-emerald-950/50 p-4 text-emerald-100 animate-fade-up"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div className="text-sm">
                  <p className="font-semibold text-white">
                    Message received — Ticket {latestSubmitted.referenceCode}
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-100/85">
                    Thank you, {latestSubmitted.name}. Your inquiry regarding {latestSubmitted.projectType} has been logged for Tazirul Khan.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-200">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, name: e.target.value }));
                      if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Amina Rahman"
                    aria-invalid={Boolean(formErrors.name)}
                    className="mt-1.5 w-full rounded-xl border border-cyan-500/25 bg-[#030b1c] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {formErrors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-200">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, email: e.target.value }));
                      if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(formErrors.email)}
                    className="mt-1.5 w-full rounded-xl border border-cyan-500/25 bg-[#030b1c] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {formErrors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                      {formErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-project-type" className="block text-xs font-semibold text-slate-200">
                  Project / Opportunity Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={formState.projectType}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, projectType: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-cyan-500/25 bg-[#030b1c] px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-200">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, message: e.target.value }));
                    if (formErrors.message) {
                      setFormErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share your goals, target platforms (Flutter, Android, Laravel, Node.js), and timeline..."
                  aria-invalid={Boolean(formErrors.message)}
                  className="mt-1.5 w-full rounded-xl border border-cyan-500/25 bg-[#030b1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {formErrors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {formErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-shimmer hero-cta-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-slate-950 transition-transform duration-200 hover:scale-[1.01] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </RevealContainer>
      </section>

      {/* QUIET FOOTER */}
      <footer className="relative z-10 border-t border-cyan-500/15 bg-[#020612] py-8">
        <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3">
            <TKLogo className="h-6 w-9" />
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} {PORTFOLIO_PROFILE.fullName} · Founder of {PORTFOLIO_PROFILE.studioName}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {/* LIGHTBOX FOR UPLOADED VISUAL SHOWCASE */}
      {conceptLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Visual Showcase Fullscreen View"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020612]/90 p-4 backdrop-blur-lg"
          onClick={() => setConceptLightboxOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-5xl overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#040c1f] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <p className="font-display text-sm font-bold text-white">
                Tazirul Khan — Neon Tech Portfolio Visual Showcase
              </p>
              <button
                type="button"
                onClick={() => setConceptLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={UPLOADED_CONCEPT_IMG}
              alt="Full resolution preview of Tazirul Khan portfolio concept"
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-full object-contain bg-[#020612]"
            />
          </div>
        </div>
      )}
    </>
  );
}
