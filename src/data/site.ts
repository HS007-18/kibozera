export const SITE_URL = "https://kibozera.com" as const;

export const BRAND = {
  name: "Kibozera",
  alternateNames: [
    "Kibozera AI",
    "Kibozera AI & Automations",
    "Kibozera Software & AI",
  ],
  legalLine: "Registered MSME Enterprise",
  addressLocality: "Nachipalayam, Tiruppur",
  addressRegion: "Tamil Nadu",
  postalCode: "641606",
  addressCountry: "IN",
  locationFull: "Tiruppur, Tamil Nadu, India · Serving Worldwide",
  locationShort: "Tiruppur, India · Serving Worldwide",
  email: "contact@kibozera.com",
  emailHref: "mailto:contact@kibozera.com",
  phoneDisplay: "+91 73395 68730",
  phoneHref: "tel:+917339568730",
  phoneSchema: "+91-73395-68730",
  logoPath: "/kz.png",
  logoUrl: `${SITE_URL}/kz.png`,
  instagram: "https://www.instagram.com/kibo_zera",
  linkedin: "https://www.linkedin.com/company/kibozera/",
  sameAs: [
    "https://www.linkedin.com/company/kibozera/",
    "https://www.instagram.com/kibo_zera",
    "https://github.com/HS007-18/kibozera",
  ],
} as const;

export const SEO_KEYWORDS: readonly string[] = [
  "Kibozera",
  "Kibozera AI",
  "Kibozera AI & Automations",
  "software company",
  "AI company",
  "AI and automations",
  "AI automation company",
  "custom software development",
  "full-stack web development",
  "web design and development",
  "UI/UX product design",
  "SaaS platform engineering",
  "private AI assistants",
  "generative AI application development",
  "workflow and process automation",
  "business process automation",
  "backend and API engineering",
  "Automated Question Paper Generator",
  "COE Examination Portal",
  "software company in Tiruppur",
  "AI company in Tiruppur",
  "AI automation company Tamil Nadu",
  "software company India",
  "Nachipalayam Tiruppur 641606",
  "free remote software AI internship",
] as const;

export const KNOWS_ABOUT: readonly string[] = [
  "Software Engineering",
  "Full-Stack Web Development",
  "Website Design & Web Engineering",
  "UI/UX & Product Design",
  "Artificial Intelligence",
  "Machine Learning Engineering",
  "Generative AI & LLM Applications",
  "Private AI Assistants & Retrieval Systems",
  "Business Process Automation & Systems Integration",
  "Workflow Automation",
  "SaaS Platforms & Client Portals",
  "Backend & API Engineering",
  "Controller of Examinations (COE) Portals",
  "Automated Question Paper Generation",
] as const;

export const PROJECT_TYPES = [
  "Website or Full-Stack App",
  "Custom Operational Portal",
  "Private AI Assistant",
  "Question Paper Generator Demo",
  "COE Portal Demo",
  "Other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export interface CustomSolution {
  index: string;
  id: string;
  wheelLabel: string;
  title: string;
  summary: string;
  description: string;
  deliverables: readonly [string, string, string];
  projectType: ProjectType;
}

export const CUSTOM_SOLUTIONS: readonly CustomSolution[] = [
  {
    index: "01",
    id: "websites",
    wheelLabel: "Websites",
    title: "Business & Product Websites",
    summary:
      "High-speed websites structured for clarity, search visibility, and direct inquiry conversion.",
    description:
      "We design and engineer dependable company and product websites built around clean hierarchy, responsive layout discipline, and technical SEO. Visitors immediately understand what your organization builds and can submit qualified project briefs without friction.",
    deliverables: [
      "Corporate & Product Websites",
      "Technical SEO & Schema Setup",
      "Lead Capture & Inquiry Routing",
    ],
    projectType: "Website or Full-Stack App",
  },
  {
    index: "02",
    id: "saas",
    wheelLabel: "SaaS",
    title: "SaaS Platforms & Client Portals",
    summary:
      "Multi-tenant software products with role-scoped workspaces, account isolation, and resilient architecture.",
    description:
      "From organization onboarding to permission boundaries and administrative oversight, we build subscription-ready software platforms meant for daily customer operations. Every workspace ships with maintainable code, audit clarity, and full client ownership.",
    deliverables: [
      "Multi-Tenant Workspaces",
      "Subscription & Access Roles",
      "Usage Reporting & Admin Views",
    ],
    projectType: "Custom Operational Portal",
  },
  {
    index: "03",
    id: "full-stack",
    wheelLabel: "Full-Stack",
    title: "Full-Stack Applications",
    summary:
      "End-to-end operational software unifying interfaces, business logic, APIs, and relational data.",
    description:
      "When spreadsheets and disconnected tools create errors, we build unified custom web applications tailored to your internal rules. User views, server validation, and persistent databases operate seamlessly in one secure, maintainable platform.",
    deliverables: [
      "API & Database Architecture",
      "Role-Based Operational Dashboards",
      "Audit Trails & Data Validation",
    ],
    projectType: "Website or Full-Stack App",
  },
  {
    index: "04",
    id: "ai",
    wheelLabel: "AI",
    title: "Private AI Assistants",
    summary:
      "Support and internal knowledge assistants grounded strictly in your organization's verified records.",
    description:
      "Deploy customer-facing assistants and internal document search scoped strictly to your approved policies, manuals, and catalogs. Deployments remain isolated per account with controlled escalation to human operators and zero external training reuse.",
    deliverables: [
      "Customer Support Assistants",
      "Private Document Search & Q&A",
      "Controlled Human Handoff",
    ],
    projectType: "Private AI Assistant",
  },
  {
    index: "05",
    id: "automation",
    wheelLabel: "Automation",
    title: "Workflow & Process Automation",
    summary:
      "Automated pipelines that replace manual data entry, scheduling, approvals, and repetitive handoffs.",
    description:
      "We connect forms, internal records, notification channels, and recurring reporting schedules into reliable background pipelines. Your team saves hours each week while maintaining traceable logs and immediate exception alerts.",
    deliverables: [
      "Intake & Approval Pipelines",
      "Scheduled Document Generation",
      "System Sync & Error Alerts",
    ],
    projectType: "Custom Operational Portal",
  },
] as const;

export const SERVICE_PRACTICES = CUSTOM_SOLUTIONS;

export interface ShippedProduct {
  id: string;
  tag: string;
  name: string;
  description: string;
  highlights: readonly [string, string, string];
  demoProjectType: ProjectType;
  previewVariant: "qgen" | "coe";
  imageAlt: string;
}

export const SHIPPED_PRODUCTS: readonly ShippedProduct[] = [
  {
    id: "question-paper-generator",
    tag: "EDUCATION INFRASTRUCTURE",
    name: "Automated Question Paper Generator",
    description:
      "A structured exam-authoring platform that generates formatted, syllabus-aligned question papers in minutes instead of days.",
    highlights: [
      "Custom institutional templates and mark distributions",
      "Zero formatting errors with instant print-ready exports",
      "Built for high-reliability institutional exam cycles",
    ],
    demoProjectType: "Question Paper Generator Demo",
    previewVariant: "qgen",
    imageAlt: "Automated Question Paper Generator workspace preview",
  },
  {
    id: "coe-examination-portal",
    tag: "INSTITUTIONAL MANAGEMENT",
    name: "COE Examination Portal",
    description:
      "A centralized web portal engineered for Controller of Examinations offices to manage exam operations, records, and institutional workflows securely.",
    highlights: [
      "Role-scoped access for examination administrators",
      "Centralized digital records and workflow tracking",
      "Clean interface built for zero-friction daily adoption",
    ],
    demoProjectType: "COE Portal Demo",
    previewVariant: "coe",
    imageAlt: "COE Examination Portal dashboard preview",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Scope",
    description:
      "We review your workflow, define deliverables, and lock a clear timeline.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "We design the interface, data structure, and security boundaries before coding.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We ship working milestones asynchronously so you test real software early.",
  },
  {
    number: "04",
    title: "Handover",
    description:
      "We deploy to production with clean documentation and full client ownership.",
  },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FAQItem[] = [
  {
    question: "What does Kibozera build?",
    answer:
      "Kibozera engineers three core solutions: full-stack websites and web applications, custom operational and institutional portals, and private AI assistants for customer support and internal document search. We also build dedicated education products including our Automated Question Paper Generator and COE Examination Portal.",
  },
  {
    question: "Does Kibozera work with clients outside India?",
    answer:
      "Yes. Kibozera is headquartered in Tiruppur, Tamil Nadu, India and delivers software projects remotely for clients across North America, Europe, the Middle East, and Asia. All scoping, sprint reviews, and handovers run online with direct asynchronous updates and scheduled milestone calls.",
  },
  {
    question: "How does Kibozera keep company data private in AI assistants?",
    answer:
      "Our private AI assistants are grounded strictly on your approved documents, catalogs, and policies using controlled retrieval architectures. Client data is isolated per deployment, never shared across accounts, and configured so proprietary records are not used to train external public models.",
  },
  {
    question: "Can colleges customize the Question Paper Generator and COE Portal?",
    answer:
      "Yes. Both the Automated Question Paper Generator and the COE Examination Portal are engineered to adapt to your institution's specific exam patterns, grading schemes, templates, and administrative approval workflows. Contact us to schedule a live walkthrough.",
  },
  {
    question: "How do I start a project with Kibozera?",
    answer:
      "Submit a brief summary using the project form below or email contact@kibozera.com. We review every inquiry personally, assess technical feasibility, and respond within one business day with a proposed scope or a scheduled discovery call for qualified projects.",
  },
] as const;

export const INTERNSHIP_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfHGoBvyrsQJIzBGCMKszK4nDuReROyfkMjgnXGPpNg2fX5cg/viewform?usp=send_form" as const;

export const INTERNSHIP_DEADLINE = {
  label: "Register Before",
  value: "22 Dec 2026",
  shortDate: "22/12/26",
} as const;

export interface InternshipHighlight {
  label: string;
  value: string;
  detail: string;
}

export const INTERNSHIP_HIGHLIGHTS: readonly InternshipHighlight[] = [
  {
    label: "Duration",
    value: "23 Dec 2026 – 23 Jan 2027",
    detail: "1 Month Program",
  },
  {
    label: "Mode",
    value: "100% Remote",
    detail: "Real-World Projects",
  },
  {
    label: "Fee",
    value: "Free",
    detail: "No registration or program fee",
  },
  {
    label: "Mentorship",
    value: "Guided + Weekly Reviews",
    detail: "Completion Certificate",
  },
] as const;

export type InternshipDomainVisualId =
  | "full-stack"
  | "frontend"
  | "ui-ux"
  | "ai-ml"
  | "genai-llm"
  | "automation"
  | "backend";

export interface InternshipDomain {
  id: InternshipDomainVisualId;
  title: string;
  summary: string;
}

export const INTERNSHIP_DOMAINS: readonly InternshipDomain[] = [
  {
    id: "full-stack",
    title: "Full-Stack Software Development",
    summary:
      "Build end-to-end web apps across UI, APIs, and databases in mentored sprints.",
  },
  {
    id: "frontend",
    title: "Frontend Development & Web Engineering",
    summary:
      "Craft fast, responsive interfaces with modern web frameworks and clean UI systems.",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Product Design",
    summary:
      "Design clear user flows, wireframes, and cohesive visual systems for live products.",
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning Engineering",
    summary:
      "Train, evaluate, and integrate practical ML models into real-world data pipelines.",
  },
  {
    id: "genai-llm",
    title: "Generative AI & LLM Application Development",
    summary:
      "Build LLM assistants, prompt workflows, and retrieval pipelines on real project data.",
  },
  {
    id: "automation",
    title: "Business Process Automation & Systems Integration",
    summary:
      "Automate workflows by linking forms, APIs, and tools into reliable pipelines.",
  },
  {
    id: "backend",
    title: "Backend & API Engineering",
    summary:
      "Architect secure server APIs, auth flows, and scalable database schemas for apps.",
  },
] as const;
