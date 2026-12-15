export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ExpertiseCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  technologies: string[];
  highlightMetric: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  technologies: string[];
}

export type ProjectPresentation = "landscape" | "mobile-showcase" | "square";
export type ProjectSurface = "dark" | "emerald" | "light";

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  shortTitle?: string;
  heroTagline?: string;
  category: string;
  /** Extra filter categories for unified multi-platform (Web + Mobile) products. */
  additionalCategories?: string[];
  role?: string;
  tags: string[];
  description: string;
  image: string;
  screenshots?: string[];
  screenshotLabels?: string[];
  /** Screenshots that already include a transparent hardware device frame (skip outer CSS bezel). */
  preframedScreenshots?: string[];
  liveUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  githubUrl?: string;
  /** Explicit release status placeholder when a store listing is pending review. */
  statusBadge?: string;
  featured: boolean;
  presentation: ProjectPresentation;
  surface: ProjectSurface;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ContactChannel {
  id: "email" | "phone" | "location";
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
}

export interface SocialLinkItem {
  name: string;
  handle: string;
  href: string;
}

export const BRAND = {
  name: "DevDave Solutions",
  shortName: "DEVDAVE",
  owner: "David Akanang",
  tagline: "Engineering. Innovation. Digital Experiences.",
  location: "Abuja, Nigeria",
  resumePath: "/Akanang_David_Ignatius_master_resume.pdf",
  resumeFilename: "Akanang_David_Ignatius_master_resume.pdf",
  heroCutoutImage: "/images/david-hero-cutout.png",
  siteUrl: "https://devdave-portfolio.vercel.app/",
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Expertise", href: "#expertise", sectionId: "expertise" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "Work", href: "#projects", sectionId: "projects" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

/**
 * Strictly verified statistics already present on the existing portfolio.
 */
export const VERIFIED_STATS: readonly StatItem[] = [
  {
    value: "33+",
    label: "Projects Completed",
    detail: "Production web, mobile, backend, and AI systems shipped.",
  },
  {
    value: "5+",
    label: "Years Experience",
    detail: "Engineering products for startups, agencies, and enterprises.",
  },
  {
    value: "30+",
    label: "Happy Clients",
    detail: "Long-term partnerships built on reliability and execution.",
  },
] as const;

export const TECHNICAL_EXPERTISE: readonly ExpertiseCategory[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend Engineering",
    summary:
      "Design-faithful interfaces engineered for fluid motion, instant responsiveness, and accessible semantic markup.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    highlightMetric: "App Router · SSR · Design Systems",
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Engineering",
    summary:
      "High-concurrency APIs, resilient relational data models, caching pipelines, and secure payment integrations built for real load.",
    technologies: [
      "Python",
      "Django",
      "FastAPI",
      "Flask",
      "PHP",
      "Laravel",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
    ],
    highlightMetric: "REST · GraphQL · Caching · Payments",
  },
  {
    id: "mobile",
    index: "03",
    title: "Mobile Engineering",
    summary:
      "Cross-platform iOS and Android applications delivered to production stores with native-grade feel and real-time sync.",
    technologies: ["Flutter", "Dart", "Android", "iOS"],
    highlightMetric: "Google Play · Cross-Platform · Realtime",
  },
  {
    id: "infrastructure",
    index: "04",
    title: "Infrastructure & DevOps",
    summary:
      "Containerized deployments, automated CI/CD pipelines, Linux server administration, and cloud tuning for dependable uptime.",
    technologies: ["Docker", "Git", "AWS", "CI/CD", "Linux", "Deployment Infrastructure"],
    highlightMetric: "Zero-Downtime · Containers · Cloud Ops",
  },
  {
    id: "data-ai",
    index: "05",
    title: "Data & AI",
    summary:
      "Applied LLM workflows, predictive ML pipelines, multilingual inference APIs, and intelligent business automation.",
    technologies: [
      "AI Integrations",
      "Automation",
      "Data Processing",
      "Intelligent Application Development",
    ],
    highlightMetric: "LLM Agents · ML Inference · Pipelines",
  },
] as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "web-application-development",
    number: "01",
    title: "Web Application Development",
    description:
      "Custom, production-grade web applications and digital platforms engineered for speed, clarity, and commercial scale.",
    deliverables: [
      "React & Next.js platforms",
      "Responsive editorial & SaaS interfaces",
      "Progressive Web Apps",
      "E-commerce & payment checkout flows",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Paystack"],
  },
  {
    id: "mobile-application-development",
    number: "02",
    title: "Mobile Application Development",
    description:
      "Polished cross-platform iOS and Android applications designed for everyday reliability, real-time tracking, and store readiness.",
    deliverables: [
      "Flutter cross-platform apps",
      "iOS & Android production builds",
      "App Store & Play Store delivery",
      "Push notifications & offline flows",
    ],
    technologies: ["Flutter", "Dart", "Android", "iOS", "Firebase"],
  },
  {
    id: "backend-engineering-api",
    number: "03",
    title: "Backend Engineering & API Development",
    description:
      "Fault-tolerant server architectures, database optimization, caching strategies, and clean APIs that power demanding applications.",
    deliverables: [
      "RESTful & GraphQL API architecture",
      "Relational & spatial database design",
      "Authentication, roles & security",
      "Third-party & payment integrations",
    ],
    technologies: ["Python", "Django", "FastAPI", "Laravel", "PostgreSQL", "Redis"],
  },
  {
    id: "cloud-infrastructure-devops",
    number: "04",
    title: "Cloud Infrastructure & DevOps",
    description:
      "Automated delivery pipelines, containerized infrastructure, and server performance engineering that keep mission-critical systems online.",
    deliverables: [
      "AWS, GCP & cloud deployments",
      "Docker & CI/CD automation",
      "Linux server administration",
      "Latency & concurrency optimization",
    ],
    technologies: ["Docker", "AWS", "Linux", "CI/CD", "Supabase", "Vercel"],
  },
  {
    id: "technical-consulting",
    number: "05",
    title: "Technical Consulting",
    description:
      "Hands-on architectural guidance for founders and engineering teams navigating scale, legacy bottlenecks, or product launches.",
    deliverables: [
      "System & product architecture",
      "Codebase & security reviews",
      "Database & API performance audits",
      "Engineering mentorship & team enablement",
    ],
    technologies: ["Architecture", "Performance Audits", "Code Review", "AI Strategy"],
  },
] as const;

/**
 * Prioritized 10 flagship projects in exact Master Redesign Prompt order,
 * preserving actual screenshots, descriptions, technologies, and valid URLs.
 */
export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: 13,
    slug: "oya-riyders",
    title: "Oya Riyders Mobility Platform",
    shortTitle: "Oya Riyders",
    heroTagline: "Real-time mobility & cashless ride dispatch",
    category: "Logistics & E-commerce",
    role: "Lead Developer",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Paystack", "Google Maps"],
    description:
      "Lead developer for a full-scale mobility solution offering safe, reliable, and affordable rides. Built with real-time tracking, automated dispatching, and a secure cashless payment ecosystem.",
    image: "/projects/oya_landing.png",
    liveUrl: "https://oyariyders.com/",
    featured: true,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 9,
    slug: "vendrush",
    title: "VendRush Delivery Platform",
    shortTitle: "VendRush",
    heroTagline: "Serverless hyperlocal delivery & rider dispatch",
    category: "Logistics & E-commerce",
    role: "Lead Architect",
    tags: ["TypeScript", "Supabase", "Next.js", "PostGIS", "Edge Functions"],
    description:
      "Lead architect for a serverless hyperlocal delivery infrastructure. Built complex rider dispatch algorithms, real-time tracking systems, and secure end-to-end payment flows.",
    image: "/projects/vendrush.png",
    liveUrl: "https://vendrush.com",
    featured: true,
    presentation: "landscape",
    surface: "light",
  },
  {
    id: 18,
    slug: "eventafrika",
    title: "EventAfrika",
    heroTagline: "Event discovery, live polls & QR ticketing (Web + Mobile)",
    category: "Web Apps",
    additionalCategories: ["Mobile Apps"],
    role: "Full-Stack & Mobile Engineer",
    tags: ["Next.js", "Flutter", "Ticketing", "QR Passes", "Live Polls", "Payments"],
    description:
      "A comprehensive event discovery, live polling, and ticketing ecosystem across web and mobile for Nigeria—enabling users to discover concerts, tech summits, and cultural festivals with secure checkout and verified QR boarding passes.",
    image: "/projects/eventafrika-web.png",
    screenshots: [
      "/projects/eventafrika-web.png",
      "/projects/eventafrika-app-home.png",
      "/projects/eventafrika-app-pass.png",
      "/projects/eventafrika-app-festival.png",
      "/projects/eventafrika-app-live.png",
      "/projects/eventafrika-app-heritage.png",
      "/projects/eventafrika-app-signin.png",
    ],
    screenshotLabels: [
      "Overview",
      "Home",
      "QR Pass",
      "Festival",
      "Live Polls",
      "Heritage",
      "Sign In",
    ],
    preframedScreenshots: [
      "/projects/eventafrika-app-home.png",
      "/projects/eventafrika-app-pass.png",
      "/projects/eventafrika-app-festival.png",
      "/projects/eventafrika-app-live.png",
      "/projects/eventafrika-app-heritage.png",
    ],
    liveUrl: "https://eventafrika.com/",
    statusBadge: "App Under Google Play Review",
    featured: true,
    presentation: "mobile-showcase",
    surface: "emerald",
  },
  {
    id: 20,
    slug: "auto-rentals",
    title: "Auto Rentals",
    shortTitle: "Auto Rentals",
    heroTagline: "Car rental & ride-booking across Web, iOS & Android",
    category: "Mobile Apps",
    additionalCategories: ["Web Apps"],
    role: "Mobile & Full-Stack Engineer",
    tags: ["Flutter", "iOS", "Android", "App Store", "Google Play", "Car Rental"],
    description:
      "Published on-demand vehicle rental and e-hailing ecosystem across web, Apple App Store, and Google Play—featuring car discovery, hourly & daily booking calculators, live ride search, and biometric sign-in.",
    image: "/projects/autorentals-web.png",
    screenshots: [
      "/projects/autorentals-web.png",
      "/projects/autorentals-app-home.png",
      "/projects/autorentals-app-booking.png",
      "/projects/autorentals-app-ride.png",
      "/projects/autorentals-app-services.png",
      "/projects/autorentals-app-signin.png",
    ],
    screenshotLabels: ["Overview", "Browse", "Booking", "Find Ride", "Services", "Sign In"],
    preframedScreenshots: [
      "/projects/autorentals-app-home.png",
      "/projects/autorentals-app-booking.png",
      "/projects/autorentals-app-ride.png",
      "/projects/autorentals-app-services.png",
      "/projects/autorentals-app-signin.png",
    ],
    liveUrl: "https://autorentalsng.com/",
    appStoreUrl: "https://apps.apple.com/ng/app/autorentals-rent-cars-ride/id6833532289",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.autorentals.app&pcampaignid=web_share",
    featured: true,
    presentation: "mobile-showcase",
    surface: "dark",
  },
  {
    id: 19,
    slug: "nuri",
    title: "Nuri",
    heroTagline: "Community surplus food marketplace app",
    category: "Mobile Apps",
    additionalCategories: ["Web Apps"],
    role: "Mobile & Product Engineer",
    tags: ["Flutter", "Android", "Google Play", "Sustainability", "Food Tech", "E-commerce"],
    description:
      "A community food marketplace mobile app and web platform that empowers restaurants, bakeries, and food businesses to share surplus meals at discounted prices—reducing waste and recovering value.",
    image: "/projects/nuri.png",
    screenshots: [
      "/projects/nuri.png",
      "/projects/nuri_home.png",
      "/projects/nuri_search.png",
      "/projects/nuri_orders.png",
      "/projects/nuri_wallet.png",
    ],
    screenshotLabels: ["Overview", "Home Feed", "Discovery", "Orders", "Wallet"],
    liveUrl: "https://thenuriapp.com/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.nuri.app&hl=en",
    featured: true,
    presentation: "mobile-showcase",
    surface: "light",
  },
  {
    id: 11,
    slug: "gonar-lafiya",
    title: "Gonar Lafiya Livestock AI",
    shortTitle: "Gonar Lafiya",
    heroTagline: "Multilingual AI livestock diagnostics API",
    category: "AI & ML Solutions",
    role: "AI & Backend Engineer",
    tags: ["FastAPI", "Python", "ML Model", "GCP"],
    description:
      "AI-driven disease prediction API for farmers, providing multilingual disease advice (English and Hausa) based on symptom analysis and historical livestock data.",
    image: "/projects/gonar-lafiya.png",
    liveUrl: "https://gonar-lafiya-api.onrender.com/docs",
    featured: true,
    presentation: "landscape",
    surface: "emerald",
  },
  {
    id: 12,
    slug: "camplearn",
    title: "CampLearn EdTech Core",
    category: "Web Apps",
    role: "Backend Engineer",
    tags: ["Django", "PostgreSQL", "Redis", "Flutter"],
    description:
      "Scalable EdTech backend for high-concurrency exam results and interactive learning, managing real-time data synchronization between cross-platform clients.",
    image: "/projects/camplearn.png",
    liveUrl: "https://camplearn-backend.onrender.com/api/docs/",
    featured: true,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 7,
    slug: "bauchi-bece-portal",
    title: "Ministry of Education Bauchi BECE Portal",
    category: "Web Apps",
    role: "Backend Engineer",
    tags: ["PHP", "MySQL", "Redis", "Backend", "Performance Tuning"],
    description:
      "Architected the backend for the BECE Result Portal, handling concurrent traffic for over 50,000 students. Introduced Redis caching to resolve legacy bottlenecks and optimized indexed queries for reliable real-time access.",
    image: "/projects/bece.png",
    liveUrl: "https://moebauchi.bu.gov.ng/bece_result/",
    featured: true,
    presentation: "landscape",
    surface: "light",
  },
  {
    id: 1,
    slug: "zambis-petroleum",
    title: "Zambis Petroleum Operations Portal",
    category: "Oil & Gas Solutions",
    role: "Full-Stack Engineer",
    tags: ["Django", "Paystack", "Next.js", "PostgreSQL"],
    description:
      "An integrated digital operations platform for Zambis Petroleum, streamlining oilfield logistics, real-time equipment utilization tracking, rentals, and multi-location field inventory.",
    image: "/projects/zambis-web.png",
    liveUrl: "https://zambispetroleum.com",
    featured: true,
    presentation: "landscape",
    surface: "emerald",
  },
  {
    id: 8,
    slug: "zac-motors",
    title: "Zac Motors Platform",
    category: "Web Apps",
    role: "Backend Engineer",
    tags: ["Backend", "RESTful API", "Database Design", "Automotive"],
    description:
      "Designed and implemented backend APIs powering the Zac Motors automotive platform—delivering secure, scalable RESTful services for vehicle listings, inventory, inquiries, and administrative workflows.",
    image: "/projects/zacmotors.png",
    liveUrl: "https://zacmotors.com/",
    featured: true,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 16,
    slug: "chatbot-pro",
    title: "ChatBot Pro",
    category: "AI & ML Solutions",
    role: "Product & Full-Stack Engineer",
    tags: ["Next.js", "OpenAI", "Tailwind CSS", "SaaS", "WhatsApp API"],
    description:
      "An AI-powered chatbot SaaS platform that captures leads, answers questions, and books appointments 24/7. Built for real estate, hotels, and logistics companies in Abuja — 3 mins to first lead, 0 missed inquiries.",
    image: "/projects/chatbot-pro.png",
    liveUrl: "https://chatbot-pro-phi.vercel.app/",
    featured: true,
    presentation: "square",
    surface: "light",
  },
] as const;

/**
 * Additional real engineering projects preserved from the existing portfolio.
 */
export const ARCHIVE_PROJECTS: readonly ProjectItem[] = [
  {
    id: 14,
    slug: "dvcehf",
    title: "DVCEHF Humanitarian Portal",
    category: "Web Apps",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Supabase"],
    description:
      "NGO platform for the Displaced and Vulnerable Children Education and Health Foundation facilitating donations, impact tracking, and community outreach for IDPs.",
    image: "/projects/dvcehf.png",
    liveUrl: "https://www.dvcehf.org/",
    featured: false,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 17,
    slug: "foodrescue",
    title: "FoodRescue (Open Source)",
    category: "Web Apps",
    tags: ["Open Source", "Collaboration", "Code Review", "Frontend"],
    description:
      "Open-source collaboration platform connecting communities to reduce food waste; contributed feature implementation, code reviews, and quality improvements with an international team.",
    image: "/projects/foodrescue.png",
    liveUrl: "https://foodrescue-deploy-client.vercel.app/",
    featured: false,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 15,
    slug: "remote-job-automator",
    title: "Remote Job Automator",
    category: "AI & ML Solutions",
    tags: ["Python", "Google Gemini", "Web Scraping", "Automation"],
    description:
      "Automated 7-phase pipeline built to scan remote job openings, identify recruiter contacts, and generate personalized AI-driven pitches using Google Gemini.",
    image: "/projects/remote-jobs-automator.png",
    liveUrl: "https://github.com/DavidBugger/remote-jobs-automator",
    githubUrl: "https://github.com/DavidBugger/remote-jobs-automator",
    featured: false,
    presentation: "square",
    surface: "dark",
  },
  {
    id: 10,
    slug: "intelligent-flood-warning",
    title: "Intelligent Flood Warning System",
    category: "AI & ML Solutions",
    tags: ["Python", "XGBoost", "LSTM", "Next.js", "FastAPI"],
    description:
      "Environmental AI pipeline predicting coastal flooding via XGBoost and LSTM models, paired with an interactive dashboard displaying real-time risk assessment maps.",
    image: "/projects/flood.png",
    githubUrl: "https://github.com/DavidBugger/intelligent-flood-prediction",
    featured: false,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 5,
    slug: "mabiz-global",
    title: "Mabiz Global",
    category: "Tax & Audit Solutions",
    tags: ["Django", "Paystack", "PostgreSQL"],
    description:
      "Designed and implemented both the frontend and backend architecture for the Mabiz Global tax and audit web platform.",
    image: "/projects/mabiz.png",
    liveUrl: "https://mabizglobal.com",
    featured: false,
    presentation: "landscape",
    surface: "dark",
  },
  {
    id: 6,
    slug: "learn-hausa-backend",
    title: "Learn Hausa Backend",
    category: "Web Apps",
    tags: ["Python", "Django", "GraphQL", "WebSocket", "PostgreSQL"],
    description:
      "Real-time GraphQL and WebSocket API backend for learning the Hausa language with integrated AI assistance.",
    image: "/projects/learn-hausa-backend.png",
    githubUrl: "https://github.com/DavidBugger/learn-hausa-backend",
    featured: false,
    presentation: "landscape",
    surface: "dark",
  },
] as const;

export const ALL_PROJECTS: readonly ProjectItem[] = [
  ...FEATURED_PROJECTS,
  ...ARCHIVE_PROJECTS,
];

export const HERO_WORK_PREVIEW_SLUGS = [
  "oya-riyders",
  "vendrush",
  "eventafrika",
  "auto-rentals",
] as const;

export const HERO_WORK_PREVIEW: readonly ProjectItem[] = HERO_WORK_PREVIEW_SLUGS.map((slug) => {
  const match = FEATURED_PROJECTS.find((item) => item.slug === slug);
  if (!match) {
    throw new Error(`Missing hero preview project for slug: ${slug}`);
  }
  return match;
});

export const WORK_PROCESS: readonly ProcessStage[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understanding your goals, target audience, business constraints, and core product requirements.",
    deliverable: "Scope & Requirements Brief",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Defining system architecture, data models, milestones, and technical specifications for clear execution.",
    deliverable: "Architecture & Roadmap",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Crafting intuitive interfaces, cohesive visual systems, and deliberate interactive flows.",
    deliverable: "UI System & Prototypes",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Engineering clean, modular, maintainable frontend, backend, mobile, and AI systems.",
    deliverable: "Production Codebase",
  },
  {
    step: "05",
    title: "Testing",
    description:
      "Rigorous quality assurance, performance profiling, edge-case validation, and user testing.",
    deliverable: "Verified Release Candidate",
  },
  {
    step: "06",
    title: "Launch & Support",
    description:
      "Deploying reliably to production with monitoring, optimization, and ongoing technical partnership.",
    deliverable: "Live Product & Continuity",
  },
] as const;

export const CONTACT_DETAILS = {
  email: "devdavesolutions@gmail.com",
  phoneDisplay: "+234 81 0770 1730",
  phoneHref: "tel:+2348107701730",
  location: "Abuja, Nigeria",
  calendlyEmbedUrl:
    "https://calendly.com/davidakanang/consultation-call?hide_landing_page_details=1&hide_gdpr_banner=1",
  calendlyUrl: "https://calendly.com/davidakanang/consultation-call",
  whatsappUrl:
    "https://wa.me/2348107701730?text=Thank%20you%20for%20your%20interest%20in%20my%20services.%20I%27m%20here%20to%20help%20you%20with%20any%20questions%20or%20inquiries%20you%20may%20have.",
} as const;

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: CONTACT_DETAILS.email,
    href: `mailto:${CONTACT_DETAILS.email}`,
    copyable: true,
  },
  {
    id: "phone",
    label: "Phone / WhatsApp",
    value: CONTACT_DETAILS.phoneDisplay,
    href: CONTACT_DETAILS.phoneHref,
    copyable: true,
  },
  {
    id: "location",
    label: "Base",
    value: CONTACT_DETAILS.location,
  },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    name: "GitHub",
    handle: "@DavidBugger",
    href: "https://github.com/DavidBugger",
  },
  {
    name: "LinkedIn",
    handle: "David Akanang",
    href: "https://www.linkedin.com/in/david-akanang-0789771a4/",
  },
  {
    name: "X (Twitter)",
    handle: "@Davekido3",
    href: "https://x.com/Davekido3",
  },
  {
    name: "Facebook",
    handle: "DevDave01",
    href: "https://facebook.com/DevDave01/",
  },
] as const;

/**
 * Derive deduplicated category filter pills starting with "All".
 */
export function getProjectCategories(items: readonly ProjectItem[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = ["All"];
  for (const item of items) {
    const categories = [item.category, ...(item.additionalCategories ?? [])];
    for (const category of categories) {
      if (!seen.has(category)) {
        seen.add(category);
        ordered.push(category);
      }
    }
  }
  return ordered;
}

/**
 * Filter projects by category name; "All" (case-insensitive) returns all projects.
 * Supports multi-platform products declaring additionalCategories (e.g. Web + Mobile).
 */
export function filterProjectsByCategory(
  items: readonly ProjectItem[],
  category: string
): ProjectItem[] {
  const normalized = category.trim();
  if (!normalized || normalized.toLowerCase() === "all") {
    return [...items];
  }
  return items.filter(
    (item) =>
      item.category === normalized ||
      Boolean(item.additionalCategories?.includes(normalized))
  );
}

/**
 * Resolve which projects appear in the primary flagship showcase vs. the archive grid.
 * When a specific category is selected (e.g. "Tax & Audit Solutions"), all matching
 * projects across featured + archive promote directly into the primary showcase so
 * results render immediately below the filter bar in the same flagship layout.
 */
export function resolveVisibleProjects(
  featured: readonly ProjectItem[],
  archive: readonly ProjectItem[],
  category: string
): {
  primary: ProjectItem[];
  archive: ProjectItem[];
  isFiltered: boolean;
} {
  const normalized = category.trim();
  const isFiltered = Boolean(normalized) && normalized.toLowerCase() !== "all";

  if (!isFiltered) {
    return {
      primary: [...featured],
      archive: [...archive],
      isFiltered: false,
    };
  }

  return {
    primary: filterProjectsByCategory([...featured, ...archive], normalized),
    archive: [],
    isFiltered: true,
  };
}

const FILTERED_SURFACE_CYCLE: readonly ProjectSurface[] = ["dark", "light", "emerald"];

/**
 * Resolve showcase plate surface so filtered category results alternate cleanly.
 */
export function getShowcaseSurface(
  project: Pick<ProjectItem, "surface">,
  displayIndex: number,
  isFiltered: boolean
): ProjectSurface {
  if (!isFiltered) return project.surface;
  const safeIndex = Math.max(0, Math.floor(displayIndex));
  return FILTERED_SURFACE_CYCLE[safeIndex % FILTERED_SURFACE_CYCLE.length];
}

/**
 * Resolve all visual slides for a project, guaranteeing at least the primary image.
 */
export function getProjectSlides(project: Pick<ProjectItem, "image" | "screenshots">): string[] {
  if (project.screenshots && project.screenshots.length > 0) {
    return [...project.screenshots];
  }
  return [project.image];
}

export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 1) return 0;
  const safeCurrent = ((currentIndex % totalSlides) + totalSlides) % totalSlides;
  return (safeCurrent + 1) % totalSlides;
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 1) return 0;
  const safeCurrent = ((currentIndex % totalSlides) + totalSlides) % totalSlides;
  return (safeCurrent - 1 + totalSlides) % totalSlides;
}

export function isValidExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Extract a clean display host (without leading "www.") for studio browser frames.
 */
export function getDisplayHost(url: string | undefined): string | null {
  if (!isValidExternalUrl(url)) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "github.com") {
      const repoSegment = parsed.pathname.replace(/^\/+/, "").split("/").slice(0, 2).join("/");
      return repoSegment ? `github.com/${repoSegment}` : host;
    }
    if (host === "play.google.com") {
      return "play.google.com";
    }
    if (host === "apps.apple.com") {
      return "apps.apple.com";
    }
    return host;
  } catch {
    return null;
  }
}

/**
 * Determine whether a project screenshot already contains a transparent device frame.
 */
export function isPreframedMobileSlide(
  project: Pick<ProjectItem, "preframedScreenshots">,
  slideSrc: string
): boolean {
  return Boolean(project.preframedScreenshots?.includes(slideSrc));
}

/**
 * Determine whether a slide in a mobile-showcase project should render as a portrait phone screen
 * (Slide 0 is the landscape website/overview cover unless explicitly preframed as a phone).
 */
export function isPortraitMobileSlide(
  project: Pick<ProjectItem, "presentation" | "image" | "preframedScreenshots">,
  slideSrc: string,
  slideIndex: number
): boolean {
  if (project.presentation !== "mobile-showcase") return false;
  if (
    slideIndex === 0 &&
    slideSrc === project.image &&
    !isPreframedMobileSlide(project, slideSrc)
  ) {
    return false;
  }
  return true;
}
