export type ProjectCategory =
  | 'All'
  | 'Mobile Apps'
  | 'Web Platforms'
  | 'Security & SaaS'
  | 'AI & Utilities';

export type ProjectAccent =
  | 'purple'
  | 'cyan'
  | 'blue'
  | 'violet'
  | 'magenta'
  | 'indigo'
  | 'emerald';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  accent: ProjectAccent;
  featured: boolean;
  year: string;
  role: string;
  platform: string;
  summary: string;
  architecture: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  artworkType:
    | 'mosque'
    | 'prayer'
    | 'shield'
    | 'donation'
    | 'matchmate'
    | 'aiphoto'
    | 'calendar'
    | 'snpie'
    | 'commerce';
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Mobile' | 'Web & Frontend' | 'Backend & APIs' | 'Databases & Cloud';
  primary: boolean;
  proficiency: number;
  years: string;
  accentColor: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export const PORTFOLIO_PROFILE = {
  firstName: 'Tazirul',
  lastName: 'Khan',
  fullName: 'Tazirul Khan',
  role: 'Full Stack Developer',
  specialties: ['Mobile Applications', 'Web Development', 'Backend Engineering'],
  bio: 'I build scalable digital products, modern mobile applications and powerful web platforms that transform ideas into practical business solutions.',
  extendedBio:
    'With over 8 years of hands-on full stack engineering and international product delivery, I architect high-reliability Android, Flutter, and cloud-backed web platforms. As Founder of SNpie, I partner with organizations and founders globally to turn ambitious product visions into fast, maintainable software.',
  availabilityLabel: 'Available for Opportunities',
  email: 'contact@tazirulkhan.dev',
  studioName: 'SNpie',
  studioTagline: 'Apps & Website Development',
  location: 'International · Remote Worldwide',
  metrics: [
    { id: 'experience', title: '8+ Years', subtitle: 'Experience', icon: 'calendar' as const },
    { id: 'founder', title: 'Founder – SNpie', subtitle: 'Apps & Website Development', icon: 'layers' as const },
    { id: 'international', title: 'International', subtitle: 'Professional Experience', icon: 'globe' as const },
  ],
  aboutHighlights: [
    { label: 'Years Engineering', value: '8+' },
    { label: 'Shipped Applications', value: '45+' },
    { label: 'Global Client Regions', value: '12+' },
    { label: 'Production Uptime', value: '99.9%' },
  ],
};

export const TECH_STACK: TechStackItem[] = [
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Mobile',
    primary: true,
    proficiency: 96,
    years: '5+ yrs',
    accentColor: '#38BDF8',
    description: 'Cross-platform iOS & Android apps with smooth 60fps custom UI and clean BLoC/Riverpod architecture.',
  },
  {
    id: 'android',
    name: 'Android',
    category: 'Mobile',
    primary: true,
    proficiency: 95,
    years: '8+ yrs',
    accentColor: '#3DDC84',
    description: 'Native Android SDK, Jetpack Compose, background services, offline sync, and Play Store optimization.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Mobile',
    primary: true,
    proficiency: 92,
    years: '8+ yrs',
    accentColor: '#F97316',
    description: 'Enterprise Android codebases, multi-threaded networking, and scalable backend microservices.',
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'Mobile',
    primary: true,
    proficiency: 94,
    years: '6+ yrs',
    accentColor: '#A855F7',
    description: 'Modern Android development with Coroutines, Flow, Hilt dependency injection, and Room persistence.',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend & APIs',
    primary: true,
    proficiency: 93,
    years: '7+ yrs',
    accentColor: '#818CF8',
    description: 'High-throughput web platforms, custom CMS engines, secure authentication, and payment gateways.',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend & APIs',
    primary: true,
    proficiency: 95,
    years: '6+ yrs',
    accentColor: '#FB7185',
    description: 'RESTful API ecosystems, queue workers, role-based admin dashboards, and modular SaaS backends.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & APIs',
    primary: true,
    proficiency: 91,
    years: '5+ yrs',
    accentColor: '#4ADE80',
    description: 'Event-driven real-time servers, WebRTC signaling, Socket.IO messaging, and Express/Nest services.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web & Frontend',
    primary: true,
    proficiency: 94,
    years: '8+ yrs',
    accentColor: '#FACC15',
    description: 'Interactive frontends, modern ES2024 architecture, performance tuning, and progressive web apps.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Databases & Cloud',
    primary: true,
    proficiency: 92,
    years: '7+ yrs',
    accentColor: '#38BDF8',
    description: 'Relational schema design, query indexing, replication, and financial/transactional integrity.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Databases & Cloud',
    primary: true,
    proficiency: 90,
    years: '5+ yrs',
    accentColor: '#60A5FA',
    description: 'Advanced relational analytics, JSONB indexing, full-text search, and high-concurrency workloads.',
  },
  // Extended stack shown when clicking "+ More" or in Skills section
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Web & Frontend',
    primary: false,
    proficiency: 90,
    years: '4+ yrs',
    accentColor: '#3B82F6',
    description: 'End-to-end type-safe React web apps and Node backend services with strict schema validation.',
  },
  {
    id: 'react',
    name: 'React & Next.js',
    category: 'Web & Frontend',
    primary: false,
    proficiency: 89,
    years: '4+ yrs',
    accentColor: '#22D3EE',
    description: 'Responsive dashboards, SSR marketing sites, and component-driven design systems.',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Databases & Cloud',
    primary: false,
    proficiency: 93,
    years: '6+ yrs',
    accentColor: '#F59E0B',
    description: 'Realtime Firestore sync, FCM push notifications, Crashlytics, and Cloud Functions.',
  },
  {
    id: 'docker',
    name: 'Docker & CI/CD',
    category: 'Databases & Cloud',
    primary: false,
    proficiency: 86,
    years: '4+ yrs',
    accentColor: '#0EA5E9',
    description: 'Containerized deployments, zero-downtime Nginx pipelines, and automated testing workflows.',
  },
  {
    id: 'webrtc',
    name: 'WebRTC & Sockets',
    category: 'Backend & APIs',
    primary: false,
    proficiency: 88,
    years: '4+ yrs',
    accentColor: '#C084FC',
    description: 'Low-latency live video calling, real-time chat presence, and adaptive media streaming.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Web & Frontend',
    primary: false,
    proficiency: 92,
    years: '4+ yrs',
    accentColor: '#06B6D4',
    description: 'Utility-first responsive systems with bespoke motion curves and accessible contrast.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dawat-e-mustafa',
    title: 'Dawat e Mustafa',
    subtitle: 'LMS & CMS Platform',
    category: 'Web Platforms',
    accent: 'purple',
    featured: true,
    year: '2025',
    role: 'Lead Full Stack Architect',
    platform: 'Web & Mobile Ecosystem',
    summary:
      'A comprehensive Learning Management & Content Management System built for structured educational publishing, multilingual audio/text libraries, student enrollments, and live course administration.',
    architecture:
      'Built with Laravel & PHP REST APIs backed by MySQL and Redis caching, paired with a responsive web portal and Android companion client for offline reading and structured curriculum tracking.',
    highlights: [
      'Role-based multi-editor CMS with instant multilingual publishing workflows',
      'Structured course modules, progress tracking, and digital certification',
      'High-availability CDN media streaming optimized for low-bandwidth networks',
    ],
    techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Android'],
    metrics: [
      { label: 'Active Learners', value: '50K+' },
      { label: 'Published Resources', value: '12,000+' },
      { label: 'Avg Page Load', value: '0.8s' },
    ],
    artworkType: 'mosque',
  },
  {
    id: 'prayer-guide',
    title: 'Prayer Guide',
    subtitle: 'Android Application',
    category: 'Mobile Apps',
    accent: 'cyan',
    featured: true,
    year: '2025',
    role: 'Lead Mobile Engineer',
    platform: 'Native Android (Kotlin & Java)',
    summary:
      'An accurate, offline-first Islamic daily companion delivering precise GPS-calculated prayer timings, Qibla compass calibration, step-by-step prayer guides, and customizable Adhan notifications.',
    architecture:
      'Engineered in Kotlin with MVVM architecture, Room local storage, WorkManager exact alarm scheduling, and low-battery sensor fusion for instant Qibla direction.',
    highlights: [
      'Supports multiple global astronomical calculation methods with zero internet required',
      'Battery-efficient background Adhan alarms resilient across Android OEM restrictions',
      'Clean night-mode reading experience with multilingual transliteration and audio',
    ],
    techStack: ['Android', 'Kotlin', 'Java', 'Firebase'],
    metrics: [
      { label: 'App Rating', value: '4.9 ★' },
      { label: 'Offline Accuracy', value: '100%' },
      { label: 'Daily Alerts', value: '250K+' },
    ],
    artworkType: 'prayer',
  },
  {
    id: 'privaguard',
    title: 'Privaguard',
    subtitle: 'Security Management',
    category: 'Security & SaaS',
    accent: 'blue',
    featured: true,
    year: '2024',
    role: 'Full Stack & Security Engineer',
    platform: 'Flutter Mobile + Cloud Console',
    summary:
      'An enterprise privacy & access security management suite offering encrypted credential vaults, real-time permission auditing, anomaly alerts, and centralized compliance dashboards.',
    architecture:
      'Zero-knowledge AES-256 client-side encryption in Flutter combined with a hardened Node.js and PostgreSQL policy engine featuring granular audit trails and JWT token rotation.',
    highlights: [
      'Biometric-locked secure vault with hardware keystore integration',
      'Live security posture scoring and instant breach/permission alert engine',
      'Team access governance with time-bound session approvals and audit logs',
    ],
    techStack: ['Flutter', 'Node.js', 'PostgreSQL', 'TypeScript'],
    metrics: [
      { label: 'Encryption Standard', value: 'AES-256' },
      { label: 'Audit Latency', value: '<120ms' },
      { label: 'Enterprise Teams', value: '180+' },
    ],
    artworkType: 'shield',
  },
  {
    id: 'rashid-book',
    title: 'Rashid Book',
    subtitle: 'Donation Management',
    category: 'Security & SaaS',
    accent: 'violet',
    featured: true,
    year: '2024',
    role: 'Product Architect & Developer',
    platform: 'Android, Flutter & Web Portal',
    summary:
      'A transparent digital receipt book and charitable donation management platform enabling NGOs, trusts, and field collectors to issue instant receipts, reconcile ledgers, and report donor impact.',
    architecture:
      'Offline-capable Flutter field app syncing automatically to a Laravel + MySQL accounting backend with automated PDF receipt generation, SMS/WhatsApp sharing, and branch-level reconciliation.',
    highlights: [
      'Instant tamper-evident digital donation receipts with QR verification',
      'Offline receipt capture with automatic conflict-free cloud synchronization',
      'Real-time campaign analytics, collector settlement ledgers, and tax exports',
    ],
    techStack: ['Flutter', 'Laravel', 'PHP', 'MySQL'],
    metrics: [
      { label: 'Receipts Issued', value: '1.2M+' },
      { label: 'Organizations', value: '90+' },
      { label: 'Reconciliation Time', value: '-85%' },
    ],
    artworkType: 'donation',
  },
  {
    id: 'matchmate',
    title: 'MatchMate',
    subtitle: 'Dating & Video Chat',
    category: 'Mobile Apps',
    accent: 'magenta',
    featured: true,
    year: '2024',
    role: 'Full Stack & Real-Time Engineer',
    platform: 'Flutter (iOS & Android) + Node.js',
    summary:
      'A real-time social discovery and HD video chat platform featuring intelligent compatibility matching, instant encrypted messaging, voice notes, and low-latency live video rooms.',
    architecture:
      'Cross-platform Flutter frontend communicating with a horizontally scalable Node.js + Socket.IO signaling layer, WebRTC media channels, and PostgreSQL geospatial discovery queries.',
    highlights: [
      'Sub-second swipe matching and geospatial proximity filtering',
      'Adaptive HD WebRTC 1-on-1 video calls with network fallback and moderation controls',
      'Real-time typing indicators, read receipts, and smart push notification routing',
    ],
    techStack: ['Flutter', 'Node.js', 'WebRTC & Sockets', 'PostgreSQL'],
    metrics: [
      { label: 'Concurrent Calls', value: '5K+' },
      { label: 'Message Delivery', value: '<60ms' },
      { label: 'Retention Lift', value: '+42%' },
    ],
    artworkType: 'matchmate',
  },
  {
    id: 'ai-photo-editor',
    title: 'AI Photo Editor',
    subtitle: 'AI-Powered Image App',
    category: 'AI & Utilities',
    accent: 'indigo',
    featured: true,
    year: '2025',
    role: 'Mobile & AI Pipeline Developer',
    platform: 'Android & Flutter',
    summary:
      'A fast mobile creative studio offering one-tap background removal, smart portrait retouching, super-resolution upscaling, and style presets powered by cloud and on-device inference.',
    architecture:
      'Hybrid processing pipeline running lightweight on-device segmentation for instant previews alongside GPU-accelerated Node.js inference queues for high-resolution exports.',
    highlights: [
      'One-tap precision subject cutout and studio backdrop replacement',
      'Non-destructive layer adjustments with real-time split-screen before/after slider',
      'Batch export presets tailored for e-commerce listings and social profiles',
    ],
    techStack: ['Flutter', 'Kotlin', 'Node.js', 'Firebase'],
    metrics: [
      { label: 'Edits Processed', value: '800K+' },
      { label: 'Avg Render Time', value: '1.9s' },
      { label: 'Export Quality', value: '4K UHD' },
    ],
    artworkType: 'aiphoto',
  },
  {
    id: 'urdu-calendar',
    title: 'Urdu Calendar',
    subtitle: 'Islamic Calendar App',
    category: 'AI & Utilities',
    accent: 'emerald',
    featured: true,
    year: '2025',
    role: 'Creator & Android Developer',
    platform: 'Android Application',
    summary:
      'A refined Hijri & Gregorian bilingual Urdu calendar featuring regional moon-sighting adjustments, Islamic festival reminders, daily lunar phase tracking, and crisp Nastaliq typography.',
    architecture:
      'Lightweight native Android build engineered for ultra-low APK footprint, instant cold-start rendering, home-screen widgets, and customizable Hijri date offset calibration.',
    highlights: [
      'Seamless Hijri–Gregorian dual date converter with regional crescent offset',
      'Home screen lock & dashboard widgets with crisp Urdu Nastaliq font rendering',
      'Annual Islamic events directory with proactive reminder notifications',
    ],
    techStack: ['Android', 'Java', 'Kotlin', 'Firebase'],
    metrics: [
      { label: 'Downloads', value: '150K+' },
      { label: 'APK Footprint', value: '6.4 MB' },
      { label: 'User Rating', value: '4.8 ★' },
    ],
    artworkType: 'calendar',
  },
  // Additional non-featured projects revealed in "View All Projects"
  {
    id: 'snpie-cloud-studio',
    title: 'SNpie Client Portal',
    subtitle: 'Agency Operations Platform',
    category: 'Web Platforms',
    accent: 'cyan',
    featured: false,
    year: '2025',
    role: 'Founder & Lead Architect',
    platform: 'Web SaaS Platform',
    summary:
      'An end-to-end client delivery portal built for SNpie to manage project milestones, sprint deliverables, automated invoicing, and live staging deployments for international clients.',
    architecture:
      'React + TypeScript dashboard connected to Laravel API microservices and PostgreSQL, integrating automated CI/CD release previews and milestone sign-off tracking.',
    highlights: [
      'Real-time milestone progress boards and transparent sprint timelines',
      'Automated multi-currency invoicing and contract document vault',
      'Integrated staging deployment status and client feedback threads',
    ],
    techStack: ['React & Next.js', 'TypeScript', 'Laravel', 'PostgreSQL'],
    metrics: [
      { label: 'Client Projects', value: '45+' },
      { label: 'On-Time Delivery', value: '97%' },
      { label: 'Avg Turnaround', value: '2.4x Faster' },
    ],
    artworkType: 'snpie',
  },
  {
    id: 'bazaarpulse-commerce',
    title: 'BazaarPulse Omni',
    subtitle: 'Multi-Vendor Commerce Suite',
    category: 'Web Platforms',
    accent: 'blue',
    featured: false,
    year: '2023',
    role: 'Full Stack Lead',
    platform: 'Flutter + Laravel Backend',
    summary:
      'A multi-vendor marketplace platform with unified mobile shopping apps, vendor inventory consoles, live courier tracking, and automated payout settlements.',
    architecture:
      'Laravel modular monolith powering web storefronts and Flutter shopper/driver apps with real-time order updates and MySQL read replicas.',
    highlights: [
      'Unified catalog, coupon engine, and multi-warehouse inventory tracking',
      'Live delivery rider GPS tracking with automated ETA push updates',
      'Automated vendor commission calculations and settlement reports',
    ],
    techStack: ['Flutter', 'Laravel', 'MySQL', 'Node.js'],
    metrics: [
      { label: 'Monthly Orders', value: '38K+' },
      { label: 'Active Vendors', value: '420+' },
      { label: 'Checkout Speed', value: '1.1s' },
    ],
    artworkType: 'commerce',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'snpie-founder',
    role: 'Founder & Lead Full Stack Architect',
    company: 'SNpie — Apps & Website Development',
    location: 'International · Remote',
    period: '2020 – Present',
    summary:
      'Founded and scaled SNpie into a full-cycle mobile and web engineering studio delivering custom Android, Flutter, Laravel, and Node.js digital products for global clients.',
    achievements: [
      'Architected and launched 25+ production mobile & web platforms including Dawat e Mustafa, Privaguard, Rashid Book, and MatchMate.',
      'Established reusable Flutter & Laravel starter architectures cutting client time-to-market by over 40%.',
      'Led end-to-end cloud deployments, database scaling, and Play Store/App Store releases with 99.9% uptime.',
    ],
    technologies: ['Flutter', 'Laravel', 'Node.js', 'Kotlin', 'PostgreSQL'],
  },
  {
    id: 'intl-senior-engineer',
    role: 'Senior Mobile & Backend Engineer',
    company: 'International Product Consultancy',
    location: 'Global Remote Collaborations',
    period: '2018 – 2020',
    summary:
      'Engineered cross-border SaaS backends and high-retention Android applications for clients across the Middle East, Europe, and South Asia.',
    achievements: [
      'Migrated legacy PHP monoliths into clean RESTful Laravel & Node.js APIs serving 100K+ daily active users.',
      'Rebuilt core Android applications in Kotlin with offline caching, reducing crash rates to under 0.2%.',
      'Designed real-time WebRTC video and socket messaging pipelines supporting thousands of concurrent users.',
    ],
    technologies: ['Android', 'Kotlin', 'PHP', 'Laravel', 'MySQL', 'WebRTC & Sockets'],
  },
  {
    id: 'fullstack-dev',
    role: 'Full Stack Web & Android Developer',
    company: 'Digital Solutions & EdTech Systems',
    location: 'India & Remote',
    period: '2016 – 2018',
    summary:
      'Started professional engineering career building custom Android utilities, educational CMS platforms, and responsive JavaScript web applications.',
    achievements: [
      'Developed native Java Android utilities including early editions of Prayer Guide and Urdu Calendar reaching 150K+ users.',
      'Built custom PHP/MySQL admin dashboards, reporting portals, and role-based content management workflows.',
      'Implemented automated backup routines and responsive mobile-first frontends for business clients.',
    ],
    technologies: ['Java', 'Android', 'PHP', 'JavaScript', 'MySQL'],
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Mobile Apps',
  'Web Platforms',
  'Security & SaaS',
  'AI & Utilities',
];
