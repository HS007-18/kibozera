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
  locationFull: "Tiruppur, Tamil Nadu, India",
  locationShort: "Tiruppur, India",
  email: "contact@kibozera.com",
  emailHref: "mailto:contact@kibozera.com",
  phoneDisplay: "+91 73395 68730",
  phoneHref: "tel:+917339568730",
  phoneSchema: "+91-73395-68730",
  whatsappHref:
    "https://wa.me/917339568730?text=Hi%20Kibozera%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  logoPath: "/kz.png",
  logoUrl: `${SITE_URL}/kz.png`,
  instagram: "https://www.instagram.com/kibozeraofficial/",
  facebook: "https://www.facebook.com/kibozera/",
  youtube: "https://www.youtube.com/@kibozeraofficial",
  linkedin: "https://www.linkedin.com/company/kibozera/",
  sameAs: [
    "https://www.linkedin.com/company/kibozera/",
    "https://www.instagram.com/kibozeraofficial/",
    "https://www.facebook.com/kibozera/",
    "https://www.youtube.com/@kibozeraofficial",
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
  "HR Management System",
  "Hospital Management System",
  "College Outpass System",
  "College Directory",
  "Enterprise & Campus ERP System",
  "software company in Tiruppur",
  "AI company in Tiruppur",
  "AI automation company Tamil Nadu",
  "software company India",
  "Nachipalayam Tiruppur 641606",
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
  "HR Management Systems",
  "Hospital Management Systems",
  "College Outpass Systems",
  "College Directory Platforms",
  "Enterprise & Campus ERP Systems",
  "Automated Question Paper Generation",
] as const;

export const PROJECT_TYPES = [
  "Website or Full-Stack App",
  "Custom Operational Portal",
  "Private AI Assistant",
  "Question Paper Generator",
  "HR Management System",
  "Hospital Management System",
  "College Outpass System",
  "College Directory",
  "ERP System",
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

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductItem {
  id: string;
  tag: string;
  name: string;
  description: string;
  descriptionHighlight?: string;
  highlights: readonly [string, string, string];
  demoProjectType: ProjectType;
  applicationCategory: string;
  images: readonly [ProductImage, ProductImage, ProductImage, ProductImage];
  imageAlt: string;
}

export const PRODUCTS: readonly ProductItem[] = [
  {
    id: "question-paper-generator",
    tag: "EDUCATION INFRASTRUCTURE",
    name: "Automated Question Paper Generator",
    description:
      "A structured exam-authoring platform that generates formatted, syllabus-aligned question papers in minutes instead of days. Used in production by Kangeyam Institute of Technology since the 2025–2026 academic year to present.",
    descriptionHighlight:
      "Kangeyam Institute of Technology since the 2025–2026 academic year to present.",
    highlights: [
      "Custom institutional templates, Bloom's taxonomy & mark distributions",
      "Automated Set A/B generation with balanced unit coverage",
      "Instant print-ready A4 PDF exports with zero formatting errors",
    ],
    demoProjectType: "Question Paper Generator",
    applicationCategory: "EducationalApplication",
    imageAlt: "Automated Question Paper Generator light-theme workspace",
    images: [
      {
        src: "/images/products/qpg-question-bank.jpg",
        alt: "Question Bank and syllabus tagging interface showing unit filters, Bloom's levels, and marks",
        label: "Question Bank & Syllabus Tagging",
      },
      {
        src: "/images/products/qpg-blueprint.jpg",
        alt: "Exam blueprint builder displaying Part A and Part B rules with balanced unit marks allocation",
        label: "Exam Blueprint & Marks Allocation",
      },
      {
        src: "/images/products/qpg-generator.jpg",
        alt: "Automated Set A and Set B question paper generator preview with difficulty balance summary",
        label: "Automated Set A / Set B Generation",
      },
      {
        src: "/images/products/qpg-print-pdf.jpg",
        alt: "Print-ready formatted A4 semester examination PDF sheet preview",
        label: "Print-Ready Formatted A4 Exam PDF",
      },
    ],
  },
  {
    id: "hr-management-system",
    tag: "WORKFORCE OPERATIONS",
    name: "HR Management System",
    description:
      "A ready-to-deploy, customizable people operations platform that unifies employee records, attendance tracking, leave approvals, and payroll cycles in one clean workspace.",
    highlights: [
      "Centralized employee directory, onboarding, and role-based profiles",
      "Monthly attendance calendars with streamlined leave approval queues",
      "Automated payroll summaries, deductions, and downloadable payslips",
    ],
    demoProjectType: "HR Management System",
    applicationCategory: "BusinessApplication",
    imageAlt: "HR Management System light-theme workspace",
    images: [
      {
        src: "/images/products/hr-dashboard.jpg",
        alt: "HR overview dashboard with headcount KPIs, attendance chart, and department breakdown",
        label: "HR Overview & Workforce Analytics",
      },
      {
        src: "/images/products/hr-employees.jpg",
        alt: "Searchable employee directory table with department filters and status badges",
        label: "Employee Directory & Profiles",
      },
      {
        src: "/images/products/hr-attendance-leave.jpg",
        alt: "Monthly attendance calendar paired with pending leave approval queue",
        label: "Attendance & Leave Management",
      },
      {
        src: "/images/products/hr-payroll.jpg",
        alt: "Payroll processing cycle table with itemized payslip preview and PDF export",
        label: "Payroll Processing & Payslips",
      },
    ],
  },
  {
    id: "hospital-management-system",
    tag: "HEALTHCARE OPERATIONS",
    name: "Hospital Management System",
    description:
      "A ready-to-deploy, customizable clinical and hospital operations platform designed to streamline OPD queues, doctor schedules, patient records, diagnostics, and billing.",
    highlights: [
      "Live OPD token queues with priority triage and patient registration",
      "Multi-doctor appointment scheduling with department-level visibility",
      "Digital EHR records, e-prescriptions, lab tracking, and itemized billing",
    ],
    demoProjectType: "Hospital Management System",
    applicationCategory: "HealthApplication",
    imageAlt: "Hospital Management System light-theme workspace",
    images: [
      {
        src: "/images/products/hospital-opd.jpg",
        alt: "OPD desk live token queue with patient registration and triage priority badges",
        label: "OPD Queue & Patient Registration",
      },
      {
        src: "/images/products/hospital-appointments.jpg",
        alt: "Multi-doctor daily appointment schedule calendar across departments",
        label: "Doctor Schedule & Appointments",
      },
      {
        src: "/images/products/hospital-emr.jpg",
        alt: "Patient electronic health record summary with vitals and e-prescription builder",
        label: "Patient Records & Prescriptions",
      },
      {
        src: "/images/products/hospital-billing.jpg",
        alt: "Lab report status tracker alongside itemized hospital invoice and receipt console",
        label: "Lab Reports & Billing Console",
      },
    ],
  },
  {
    id: "college-outpass-system",
    tag: "CAMPUS SAFETY",
    name: "College Outpass System",
    description:
      "A ready-to-deploy, customizable digital outpass workflow replacing paper gate slips with structured approvals, parent notifications, QR gate passes, and live exit/return logs.",
    highlights: [
      "Multi-step student request, warden review, and HOD approval workflow",
      "Instant tamper-resistant digital QR gate passes with validity windows",
      "Real-time security gate check-in/out logs with late-return alerts",
    ],
    demoProjectType: "College Outpass System",
    applicationCategory: "EducationalApplication",
    imageAlt: "College Outpass System light-theme workspace",
    images: [
      {
        src: "/images/products/outpass-requests.jpg",
        alt: "Student outpass requests queue with hostel, pass type, and approval status filters",
        label: "Student Outpass Requests",
      },
      {
        src: "/images/products/outpass-approvals.jpg",
        alt: "Warden and HOD outpass approval panel with multi-step stepper and parent verification",
        label: "Warden & HOD Approval Workflow",
      },
      {
        src: "/images/products/outpass-qr-pass.jpg",
        alt: "Verified digital QR gate pass card with student details and validity timestamp",
        label: "Digital QR Gate Pass",
      },
      {
        src: "/images/products/outpass-gate-log.jpg",
        alt: "Security gate check-in and check-out log tracking campus exits and late returns",
        label: "Security Gate Check-In / Out Log",
      },
    ],
  },
  {
    id: "college-directory",
    tag: "INSTITUTIONAL INFORMATION",
    name: "College Directory",
    description:
      "A ready-to-deploy, customizable institutional directory organizing faculty profiles, academic departments, campus blocks, laboratories, and admin records for instant lookup.",
    highlights: [
      "Instant search across faculty, designations, rooms, and extensions",
      "Structured department index with HOD details and lab capacities",
      "Admin console with CSV imports, visibility controls, and audit history",
    ],
    demoProjectType: "College Directory",
    applicationCategory: "EducationalApplication",
    imageAlt: "College Directory light-theme workspace",
    images: [
      {
        src: "/images/products/directory-faculty.jpg",
        alt: "Searchable faculty and staff directory cards with department filters and contact actions",
        label: "Faculty & Staff Directory",
      },
      {
        src: "/images/products/directory-departments.jpg",
        alt: "Academic departments and leadership index grid with faculty and lab counts",
        label: "Departments & Leadership Index",
      },
      {
        src: "/images/products/directory-campus.jpg",
        alt: "Campus buildings, labs, and facilities directory table with floor and capacity filters",
        label: "Campus Blocks, Labs & Facilities",
      },
      {
        src: "/images/products/directory-admin.jpg",
        alt: "Directory admin console with CSV import, role visibility badges, and verification status",
        label: "Admin Directory Management",
      },
    ],
  },
  {
    id: "erp-system",
    tag: "UNIFIED OPERATIONS",
    name: "Enterprise & Campus ERP System",
    description:
      "A ready-to-deploy, customizable ERP platform uniting finance, fee ledgers, procurement, inventory, HR modules, and role-based reporting across organizations and campuses.",
    highlights: [
      "Executive command dashboard unifying collections, expenses, and alerts",
      "Integrated invoice/fee ledger, purchase orders, and stock monitoring",
      "Granular role-based access matrix with timestamped audit logs",
    ],
    demoProjectType: "ERP System",
    applicationCategory: "BusinessApplication",
    imageAlt: "Enterprise and Campus ERP System light-theme workspace",
    images: [
      {
        src: "/images/products/erp-overview.jpg",
        alt: "Unified ERP command dashboard with cross-module KPIs and monthly financial trend chart",
        label: "Unified ERP Command Dashboard",
      },
      {
        src: "/images/products/erp-finance.jpg",
        alt: "Finance, fees, and accounting ledger showing invoices, collections, and payment status",
        label: "Finance, Fees & Accounting",
      },
      {
        src: "/images/products/erp-inventory.jpg",
        alt: "Procurement and inventory control table with stock levels, reorder alerts, and vendors",
        label: "Procurement & Inventory Control",
      },
      {
        src: "/images/products/erp-operations.jpg",
        alt: "Role-based access permissions matrix paired with audit trail and report exports",
        label: "Role-Based Access & Workflow Reports",
      },
    ],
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
      "Kibozera engineers custom websites and full-stack web applications, operational portals, workflow automations, and private AI assistants, alongside our product suite: Automated Question Paper Generator (used in production at Kangeyam Institute of Technology since the 2025–2026 academic year), HR Management System, Hospital Management System, College Outpass System, College Directory, and Enterprise & Campus ERP System.",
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
    question: "Can organizations customize Kibozera's ready-to-deploy products?",
    answer:
      "Yes. All six platforms — including the Automated Question Paper Generator (used in production at Kangeyam Institute of Technology since the 2025–2026 academic year), HR Management System, Hospital Management System, College Outpass System, College Directory, and Enterprise & Campus ERP System — are customizable to match your workflows, branding, role permissions, and approval rules. Contact us for more details.",
  },
  {
    question: "How do I start a project with Kibozera?",
    answer:
      "Submit a brief summary using the project form below or email contact@kibozera.com. We review every inquiry personally, assess technical feasibility, and respond within one business day with a proposed scope or a scheduled discovery call for qualified projects.",
  },
] as const;

export interface CareerValue {
  id: "growth" | "mentorship" | "portfolio" | "ai";
  title: string;
}

export const CAREER_VALUES: readonly CareerValue[] = [
  { id: "growth", title: "Hands-On Growth" },
  { id: "mentorship", title: "Mentored Reviews" },
  { id: "portfolio", title: "Portfolio-Ready" },
  { id: "ai", title: "AI-First Stack" },
] as const;

export interface CareerDomain {
  slug: string;
  title: string;
  summary: string;
}

export const CAREER_DOMAINS: readonly CareerDomain[] = [
  {
    slug: "full-stack",
    title: "Full-Stack Software Development",
    summary:
      "Build end-to-end web applications across interfaces, APIs, and relational databases.",
  },
  {
    slug: "ui-ux",
    title: "UI/UX & Product Design",
    summary:
      "Design clear user flows, wireframes, and cohesive visual systems for live products.",
  },
  {
    slug: "ai-ml",
    title: "AI & Machine Learning Engineering",
    summary:
      "Train, evaluate, and integrate practical machine learning models into real workflows.",
  },
  {
    slug: "genai-llm",
    title: "Generative AI & LLM Application Development",
    summary:
      "Engineer LLM assistants, prompt workflows, and retrieval pipelines on real data.",
  },
  {
    slug: "backend-api",
    title: "Backend & API Engineering",
    summary:
      "Architect secure server APIs, authentication flows, and scalable database schemas.",
  },
  {
    slug: "automation",
    title: "Business Process Automation & Systems Integration",
    summary:
      "Automate operations by connecting forms, APIs, and internal tools into reliable pipelines.",
  },
] as const;

export const INTERNSHIP_DURATIONS = [
  "1 Month",
  "2 Months",
  "3 Months",
] as const;

export type InternshipDuration = (typeof INTERNSHIP_DURATIONS)[number];

export const GENDER_OPTIONS = ["Male", "Female", "Other"] as const;

export const CURRENT_STATUS_OPTIONS = [
  "Studying",
  "Working",
  "Looking for work",
] as const;

export const QUALIFICATION_OPTIONS = [
  "High School / Diploma",
  "B.E. / B.Tech",
  "B.Sc / BCA / B.Com / BBA",
  "M.E. / M.Tech",
  "M.Sc / MCA / MBA",
  "PhD / Research",
  "Other",
] as const;

export const SKILL_LEVEL_OPTIONS = [
  "Beginner",
  "Intermediate",
  "Advanced",
] as const;

export const HEARD_FROM_OPTIONS = [
  "LinkedIn",
  "Instagram",
  "College / Faculty Referral",
  "Friend or Peer",
  "Search Engine (Google)",
  "Other",
] as const;

export const COUNTRY_OPTIONS = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo (Democratic Republic of the)",
  "Congo (Republic of the)",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czechia",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Ivory Coast",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
  "Other",
] as const;

export const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB (fits reliably under Vercel 4.5 MB limit)
