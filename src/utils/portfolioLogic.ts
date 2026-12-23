import type { ProjectCategory, ProjectItem, TechStackItem } from '../data/portfolioData';

export interface ProjectFilterCriteria {
  category: ProjectCategory;
  techFilter: string | null;
  searchQuery: string;
  featuredOnly: boolean;
}

export interface ContactFormInput {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface StoredInquiry extends ContactFormInput {
  id: string;
  referenceCode: string;
  submittedAt: string;
}

/**
 * Pure filtering logic for projects across category, technology tag, search query, and featured toggle.
 */
export function filterProjects(
  projects: ProjectItem[],
  criteria: ProjectFilterCriteria
): ProjectItem[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();
  const normalizedTech = criteria.techFilter?.trim().toLowerCase() ?? null;

  return projects.filter((project) => {
    if (criteria.featuredOnly && !project.featured) {
      return false;
    }

    if (criteria.category !== 'All' && project.category !== criteria.category) {
      return false;
    }

    if (normalizedTech) {
      const hasTech = project.techStack.some(
        (tech) => tech.toLowerCase() === normalizedTech || tech.toLowerCase().includes(normalizedTech)
      );
      if (!hasTech) {
        return false;
      }
    }

    if (normalizedQuery) {
      const searchable = [
        project.title,
        project.subtitle,
        project.summary,
        project.category,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Filters technical skills by category.
 */
export function filterSkills(
  skills: TechStackItem[],
  category: 'All' | TechStackItem['category']
): TechStackItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

/**
 * Strict validation for the contact inquiry form. Never bypasses empty or malformed inputs.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.projectType.trim()) {
    errors.projectType = 'Please select an inquiry type.';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Please share a brief project description (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Generates a deterministic readable reference ticket code for submitted inquiries.
 */
export function createInquiryRecord(input: ContactFormInput, timestampMs: number = Date.now()): StoredInquiry {
  const suffix = String(timestampMs).slice(-4);
  return {
    id: `inq-${timestampMs}`,
    referenceCode: `SNPIE-${suffix}`,
    name: input.name.trim(),
    email: input.email.trim(),
    projectType: input.projectType.trim(),
    message: input.message.trim(),
    submittedAt: new Date(timestampMs).toISOString(),
  };
}

/**
 * Builds a clean, formatted plain-text resume document for download.
 */
export function generateResumeDocument(
  profile: {
    fullName: string;
    role: string;
    specialties: string[];
    email: string;
    location: string;
    extendedBio: string;
  },
  experience: {
    role: string;
    company: string;
    period: string;
    achievements: string[];
  }[],
  skills: TechStackItem[],
  projects: ProjectItem[]
): string {
  const lines: string[] = [
    `${profile.fullName.toUpperCase()} — ${profile.role}`,
    `${profile.specialties.join(' | ')}`,
    `Email: ${profile.email} | Location: ${profile.location}`,
    '====================================================================',
    '',
    'EXECUTIVE SUMMARY',
    profile.extendedBio,
    '',
    'CORE TECHNOLOGY STACK',
    skills.map((s) => `${s.name} (${s.years})`).join(', '),
    '',
    'PROFESSIONAL EXPERIENCE',
    ...experience.flatMap((item) => [
      `${item.role} — ${item.company} (${item.period})`,
      ...item.achievements.map((a) => `  • ${a}`),
      '',
    ]),
    'FEATURED PROJECTS',
    ...projects
      .filter((p) => p.featured)
      .map(
        (p) =>
          `  • ${p.title} (${p.subtitle}) — ${p.summary} [${p.techStack.join(', ')}]`
      ),
    '',
    '====================================================================',
    'Generated from Tazirul Khan Portfolio · Founder of SNpie',
  ];

  return lines.join('\n');
}
