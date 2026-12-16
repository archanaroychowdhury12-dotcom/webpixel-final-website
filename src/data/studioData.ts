export interface ServicePostcard {
  id: string;
  index: string;
  titleLines: [string, string];
  shortTitle: string;
  tags: string[];
  description: string;
  image: string;
  theme: "light" | "mist" | "slate" | "dark";
  accent: string;
  timeline: string;
  deliverables: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export const SERVICE_POSTCARDS: ServicePostcard[] = [
  {
    id: "mobile-development",
    index: "01",
    titleLines: ["Mobile", "development"],
    shortTitle: "Mobile development",
    tags: ["iOS", "Android", "Native", "SwiftUI"],
    description:
      "Many years of expertise in mobile development allow us to design architecture and create bespoke native applications for Apple iOS and Google Android.",
    image: "/images/card-mobile.jpg",
    theme: "light",
    accent: "#1d4ed8",
    timeline: "8–16 weeks",
    deliverables: [
      "Product architecture & technical specification",
      "Bespoke Swift & Kotlin native interfaces",
      "60fps micro-interactions & haptic feedback",
      "Offline sync, biometric security & push pipelines",
      "App Store & Google Play release management",
    ],
    stack: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "React Native", "CoreMotion"],
    metrics: [
      { label: "Avg. App Rating", value: "4.9 ★" },
      { label: "Crash-free Sessions", value: "99.94%" },
      { label: "Apps Launched", value: "85+" },
    ],
  },
  {
    id: "frontend-development",
    index: "02",
    titleLines: ["Frontend", "development"],
    shortTitle: "Frontend development",
    tags: ["Web", "Platforms", "Motion", "Design Systems"],
    description:
      "Our adaptive design components are built using perfectly structured and readable code. We develop web services based on React.js, Next.js, Angular and Vue.js.",
    image: "/images/card-frontend.jpg",
    theme: "mist",
    accent: "#0c0c0c",
    timeline: "6–12 weeks",
    deliverables: [
      "Scalable React / Next.js / TypeScript architecture",
      "Custom WebGL & Framer Motion choreography",
      "Accessible multi-brand component libraries",
      "Core Web Vitals & edge performance optimization",
      "Headless CMS & real-time API orchestration",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
    metrics: [
      { label: "Lighthouse Score", value: "98+" },
      { label: "Time to Interactive", value: "<1.1s" },
      { label: "UI Systems Shipped", value: "140+" },
    ],
  },
  {
    id: "quality-assurance",
    index: "03",
    titleLines: ["Quality", "Assurance"],
    shortTitle: "Quality Assurance",
    tags: ["A/B testing", "Checklist", "Automation"],
    description:
      "We control the quality of products at all stages of development. We cover the code with tests, conduct functional and acceptance testing.",
    image: "/images/card-qa.jpg",
    theme: "slate",
    accent: "#0f766e",
    timeline: "Continuous / Sprint-based",
    deliverables: [
      "Automated E2E & visual regression suites",
      "Cross-device & OS matrix verification",
      "Load, stress & API latency benchmarking",
      "A/B experiment instrumentation & telemetry",
      "Zero-defect pre-launch release checklists",
    ],
    stack: ["Playwright", "Cypress", "Vitest", "BrowserStack", "Appium", "Sentry"],
    metrics: [
      { label: "Regression Coverage", value: "96%" },
      { label: "Escaped P0 Bugs", value: "0.0%" },
      { label: "Test Cycles Run", value: "12K+" },
    ],
  },
  {
    id: "backend-development",
    index: "04",
    titleLines: ["Backend", "development"],
    shortTitle: "Backend development",
    tags: ["Architecture", "Database", "Cloud", "APIs"],
    description:
      "We create architecture and thought-over business logic of online services. Our team helps you select the best internal and external integration solutions.",
    image: "/images/card-backend.jpg",
    theme: "dark",
    accent: "#3b82f6",
    timeline: "6–14 weeks",
    deliverables: [
      "Distributed microservices & GraphQL / REST APIs",
      "Relational & in-memory database modeling",
      "Zero-downtime CI/CD & cloud infrastructure",
      "Third-party payments, auth & webhook engines",
      "Observability, security audits & auto-scaling",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "Go", "Docker", "AWS / Edge"],
    metrics: [
      { label: "API Uptime SLA", value: "99.99%" },
      { label: "Median Latency", value: "28ms" },
      { label: "Requests / Month", value: "420M+" },
    ],
  },
];

export interface AreaItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export const STUDIO_AREAS: AreaItem[] = [
  {
    id: "brand-identities",
    number: "01",
    title: "Brand identities",
    description:
      "The only thing that matters in a brand is what you feel when interacting with a product. We assist established and emerging brands in creating identities that reflect the brand's true identity.",
    image: "/images/area-brand.jpg",
    highlights: ["Visual Systems", "Typography Direction", "Brand Guidelines", "Tone of Voice"],
  },
  {
    id: "art-direction",
    number: "02",
    title: "Art direction",
    description:
      "Creating digital products from scratch is a team effort. Each of the specialists can bring something new to the project, but they must all work as a single mechanism. Well-established processes and a well-coordinated team are the main keys to success.",
    image: "/images/area-artdir.jpg",
    highlights: ["3D & Motion Systems", "Editorial Layouts", "Interactive Storytelling", "Design QA"],
  },
];

export interface TechItem {
  name: string;
  category: "mobile" | "web";
  badge: string;
  accent: string;
  symbol: string;
}

export const MOBILE_STACK: TechItem[] = [
  { name: "Mobile", category: "mobile", badge: "Native", accent: "#111111", symbol: "mob" },
  { name: "Swift", category: "mobile", badge: "iOS", accent: "#f05138", symbol: "swift" },
  { name: "Kotlin", category: "mobile", badge: "Android", accent: "#7f52ff", symbol: "kotlin" },
  { name: "React Native", category: "mobile", badge: "Cross-Platform", accent: "#06b6d4", symbol: "react" },
  { name: "Java", category: "mobile", badge: "Enterprise", accent: "#e76f00", symbol: "java" },
  { name: "SwiftUI", category: "mobile", badge: "UI Engine", accent: "#007aff", symbol: "swift" },
];

export const WEB_STACK: TechItem[] = [
  { name: "Web", category: "web", badge: "Platforms", accent: "#111111", symbol: "web" },
  { name: "JavaScript", category: "web", badge: "ESNext", accent: "#eab308", symbol: "js" },
  { name: "Node.js", category: "web", badge: "Runtime", accent: "#16a34a", symbol: "node" },
  { name: "HTML5", category: "web", badge: "Semantics", accent: "#e34f26", symbol: "html" },
  { name: "Redis", category: "web", badge: "In-Memory", accent: "#dc2626", symbol: "redis" },
  { name: "Next.js", category: "web", badge: "Framework", accent: "#111111", symbol: "next" },
];

export interface MetricStat {
  id: string;
  prefix: string;
  target: number;
  suffix: string;
  label: string;
  description: string;
}

export const STUDIO_METRICS: MetricStat[] = [
  {
    id: "investments",
    prefix: "$",
    target: 150,
    suffix: "M",
    label: "Startup investments raised",
    description:
      "We help startups test out their hypotheses. Not all end up as viable, but those who do have reached investments beyond $150 mln.",
  },
  {
    id: "projects",
    prefix: "",
    target: 300,
    suffix: "+",
    label: "Projects delivered globally",
    description:
      "We have successfully completed a total of 300+ projects from various industries. The most persistent stayed with us on a long-term basis.",
  },
  {
    id: "reviews",
    prefix: "",
    target: 100,
    suffix: "K",
    label: "Verified user reviews",
    description:
      "We've gathered dozens of positive reviews from clients and more than 100k reviews from their users. Trying to make this world a little bit better.",
  },
];

export const SOCIAL_LINKS = [
  { name: "Instagram", handle: "@webtech.studio", url: "https://instagram.com" },
  { name: "Dribbble", handle: "webtech-digital", url: "https://dribbble.com" },
  { name: "Behance", handle: "webtechstudio", url: "https://behance.net" },
  { name: "GitHub", handle: "webtech-dev", url: "https://github.com" },
  { name: "LinkedIn", handle: "Webtech Digital Studio", url: "https://linkedin.com" },
  { name: "X / Twitter", handle: "@webtechstudio", url: "https://x.com" },
];

export const OFFICES = [
  {
    label: "Main office",
    line1: "901 N Pitt Street, Suite 420",
    line2: "Alexandria VA, 22314",
    timezone: "EST (UTC-5)",
    phone: "+1 (202) 555-0194",
  },
  {
    label: "Second office",
    line1: "Na Perstyne 342/1",
    line2: "110 00 Prague 1",
    timezone: "CET (UTC+1)",
    phone: "+420 228 880 142",
  },
];

export interface AboutPillar {
  num: string;
  tag: string;
  title: string;
  desc: string;
  stat: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    num: "01",
    tag: "About Webtech",
    title: "AI Automation Studio",
    desc: "We build autonomous AI agents, GPT support desks, automated CRM lead pipelines, and zero-touch operations that save teams 30+ hours every week.",
    stat: "4.2x faster ops",
  },
  {
    num: "02",
    tag: "Engineering",
    title: "Websites & Phone Apps",
    desc: "High-converting marketing sites, custom SaaS web apps, and native iOS & Android phone apps crafted with 60fps motion and clean TypeScript.",
    stat: "99.9% uptime SLA",
  },
  {
    num: "03",
    tag: "Outcomes",
    title: "Full Digital Growth",
    desc: "Every launch combines technical SEO, conversion UX, funnel analytics, and performance engineering designed to turn traffic into compounding revenue.",
    stat: "+148% avg growth",
  },
];

export interface PortfolioWebsite {
  id: string;
  title: string;
  client: string;
  category: "Websites" | "AI Automation" | "Mobile Apps" | "Digital Work";
  domain: string;
  accent: string;
  surface: string;
  summary: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  stack: string[];
  service: string;
}

export const PORTFOLIO_WEBSITES: PortfolioWebsite[] = [
  {
    id: "novapulse-ai",
    title: "NovaPulse AI SaaS & Automation Portal",
    client: "NovaPulse Cloud",
    category: "AI Automation",
    domain: "novapulse.ai",
    accent: "#e0fd60",
    surface: "#121510",
    summary: "Interactive AI workflow builder, multi-agent CRM orchestration dashboard, and ultra-fast product website that doubled enterprise demo bookings.",
    metrics: [
      { label: "Demo Conversions", value: "+214%" },
      { label: "Manual Ops Saved", value: "38 hrs/wk" },
      { label: "Lighthouse Speed", value: "99 / 100" },
    ],
    deliverables: ["AI Agent Pipeline", "SaaS Marketing Site", "WebGL Hero", "Billing Portal"],
    stack: ["React", "TypeScript", "OpenAI API", "Node.js", "GSAP"],
    service: "AI Automation & Workflows",
  },
  {
    id: "velora-commerce",
    title: "Velora Luxury Flagship Commerce",
    client: "Velora Maison",
    category: "Websites",
    domain: "veloramaison.com",
    accent: "#c8f04e",
    surface: "#141418",
    summary: "Headless editorial e-commerce flagship with sub-second page transitions, 3D product inspect views, and one-tap global checkout.",
    metrics: [
      { label: "Checkout Lift", value: "+64%" },
      { label: "Page Load Time", value: "0.7s" },
      { label: "Average Order Value", value: "+29%" },
    ],
    deliverables: ["Custom Storefront", "3D Product Viewer", "Headless CMS", "CRO Funnel"],
    stack: ["Next.js", "Three.js", "Shopify API", "Lenis", "Stripe"],
    service: "Website & Web App Development",
  },
  {
    id: "finflow-mobile",
    title: "FinFlow Mobile Banking & Phone Suite",
    client: "FinFlow Pay",
    category: "Mobile Apps",
    domain: "finflow.app",
    accent: "#a5b4fc",
    surface: "#111322",
    summary: "Cross-platform iOS & Android phone app plus companion web portal for instant multi-currency transfers, biometric cards, and AI spend coaching.",
    metrics: [
      { label: "App Store Rating", value: "4.9 ★" },
      { label: "Active Users", value: "120K+" },
      { label: "Transfer Latency", value: "180ms" },
    ],
    deliverables: ["iOS & Android Apps", "Launch Website", "Biometric Auth", "Design System"],
    stack: ["Swift", "Kotlin", "React", "Node.js", "Redis"],
    service: "Mobile & Phone App Development",
  },
  {
    id: "medisync-clinic",
    title: "MediSync Telehealth & Intake Platform",
    client: "MediSync Health",
    category: "Digital Work",
    domain: "medisync.care",
    accent: "#6ee7b7",
    surface: "#0d1715",
    summary: "HIPAA-ready web scheduling portal, AI triage assistant, and automated WhatsApp/SMS patient reminders reducing no-shows across 14 clinics.",
    metrics: [
      { label: "No-Show Reduction", value: "-52%" },
      { label: "Booking Speed", value: "45 sec" },
      { label: "Clinic Adoption", value: "14 Sites" },
    ],
    deliverables: ["Booking Web App", "AI Triage Bot", "Patient CRM", "Analytics Suite"],
    stack: ["React", "TypeScript", "WebRTC", "PostgreSQL", "Tailwind"],
    service: "All-in-One Digital Work",
  },
  {
    id: "kinetix-growth",
    title: "Kinetix B2B Growth & Interactive Web",
    client: "Kinetix Logistics",
    category: "Websites",
    domain: "kinetixfreight.io",
    accent: "#fde047",
    surface: "#18150e",
    summary: "High-authority B2B corporate website with real-time freight quote calculators, interactive route maps, and programmatic SEO landing hubs.",
    metrics: [
      { label: "Qualified Leads", value: "3.4x" },
      { label: "Organic Traffic", value: "+185%" },
      { label: "Bounce Drop", value: "-41%" },
    ],
    deliverables: ["Corporate Website", "Quote Calculator", "SEO Architecture", "HubSpot Sync"],
    stack: ["React", "Vite", "GSAP", "Mapbox", "HubSpot API"],
    service: "Business Growth & Scaling",
  },
  {
    id: "orbit-creative",
    title: "Orbit Studio AI Content & Brand Hub",
    client: "Orbit Media Group",
    category: "AI Automation",
    domain: "orbitmedia.studio",
    accent: "#f0abfc",
    surface: "#171019",
    summary: "Automated campaign production portal combining brand asset management, AI copy/localization pipelines, and interactive client pitch rooms.",
    metrics: [
      { label: "Campaign Output", value: "5x faster" },
      { label: "Client Retention", value: "96%" },
      { label: "Markets Served", value: "18 Regions" },
    ],
    deliverables: ["AI Studio Portal", "Interactive Pitch Web", "Brand Guidelines", "CMS Workflows"],
    stack: ["React", "Three.js", "Python", "Redis", "Vercel"],
    service: "AI Automation & Workflows",
  },
];

export interface ProcessCard {
  step: string;
  title: string;
  timeline: string;
  summary: string;
  points: string[];
}

export const PROCESS_CARDS: ProcessCard[] = [
  {
    step: "01",
    title: "Discovery & AI Strategy",
    timeline: "Week 1",
    summary: "We audit your bottlenecks, map revenue leaks, and blueprint your website, mobile app, or AI automation architecture.",
    points: ["Workflow & conversion audit", "Technical stack & AI model plan", "Clear milestones & fixed scope"],
  },
  {
    step: "02",
    title: "UI/UX & 3D Prototyping",
    timeline: "Weeks 2–3",
    summary: "Interactive wireframes, motion choreography, and Cuberto-grade visual systems tested before a single production line ships.",
    points: ["Brand & design system tokens", "Interactive Figma + motion proof", "Mobile-first responsive layouts"],
  },
  {
    step: "03",
    title: "Full-Stack & AI Build",
    timeline: "Weeks 4–6",
    summary: "Clean production engineering for React websites, native iOS/Android phone apps, APIs, and automated agent workflows.",
    points: ["60fps WebGL & GSAP polish", "Automated CRM & AI pipelines", "End-to-end QA & speed tuning"],
  },
  {
    step: "04",
    title: "Launch & Growth Scaling",
    timeline: "Ongoing",
    summary: "Zero-downtime deployment, SEO indexing, conversion telemetry, and rapid iteration to keep compounding your growth.",
    points: ["Global edge hosting & CI/CD", "Funnel analytics & A/B optimization", "Dedicated growth support"],
  },
];

