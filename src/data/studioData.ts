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
