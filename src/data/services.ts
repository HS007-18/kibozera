import { ServiceData } from "../types/seo";

export const services: ServiceData[] = [
  {
    slug: "ai-agents",
    title: "AI Agents & Local AI Infrastructure | Kibozera",
    metaTitle: "AI Agents & Local AI Infrastructure | Kibozera Studio",
    metaDescription: "Custom autonomous AI agents and private, local-first LLM setups on dedicated hardware. Full data privacy and zero token fees. Tiruppur, India.",
    h1: "AI Agents & Local AI Infrastructure",
    badge: "LOCAL-FIRST AI",
    tagline: "Deploy private autonomous agents and local LLM infrastructure on your own dedicated hardware.",
    description: "Kibozera engineers custom autonomous AI agents and deploys private, local-first model architectures using runtimes like Ollama and vLLM. This gives your business complete data privacy, eliminates recurring per-token cloud API bills, and maintains operational uptime independent of third-party cloud outages.",
    benefits: [
      "Zero proprietary data sent to third-party cloud AI vendors",
      "Predictable operational infrastructure costs with no monthly token billing",
      "Custom agent tool access to query local databases and run scripts",
      "Low-latency on-premise inference optimized for your hardware"
    ],
    process: [
      "Workload Audit: We inspect task complexity and evaluate local GPU vs CPU requirements.",
      "Infrastructure Setup: We deploy containerized runtimes (vLLM / Ollama) with quantization.",
      "Agent Tooling: We write custom tool functions connecting the model to your databases.",
      "Testing & Monitoring: We measure tokens-per-second throughput and implement local logging."
    ],
    technologies: ["Ollama", "vLLM", "Python", "FastAPI", "Docker", "PyTorch"],
    industriesServed: ["Manufacturing", "Finance", "Healthcare", "Retail", "Enterprise"],
    deliverables: [
      "Private local LLM setup & inference optimization",
      "Autonomous task-executing agents with tool access",
      "On-premise hardware evaluation & deployment",
      "Zero-data-leakage architecture with local logging"
    ],
    accentColor: "#b8c3ff",
    faqs: [
      {
        question: "Why run AI models locally instead of using cloud APIs?",
        answer: "Local inference ensures zero confidential company data leaves your network. It also replaces variable per-token monthly bills with fixed hardware costs."
      },
      {
        question: "What hardware is required for local LLMs?",
        answer: "Depending on your speed and model requirements, systems range from high-memory Mac Studios to dedicated Linux servers with consumer or enterprise GPUs."
      }
    ]
  },
  {
    slug: "rag-systems",
    title: "RAG Systems & Model Training | Kibozera",
    metaTitle: "RAG Systems & Domain Model Fine-Tuning | Kibozera",
    metaDescription: "Domain-specific Retrieval-Augmented Generation pipelines and custom fine-tuning across your internal documents and databases. Tiruppur, India.",
    h1: "RAG Systems & Model Training",
    badge: "RAG & ADAPTERS",
    tagline: "Index your proprietary documentation into grounded vector search and fine-tune models for your domain.",
    description: "We engineer domain-specific Retrieval-Augmented Generation (RAG) pipelines and fine-tune open-weight models on your internal documents, codebases, and manuals. We use vector engines like PostgreSQL (pgvector) and Qdrant to ensure fast semantic search and eliminate hallucination.",
    benefits: [
      "Grounded answers verified against your proprietary internal documents",
      "Elimination of hallucinations through strict context window injection",
      "Fast semantic retrieval across millions of document pages",
      "Domain fine-tuning with LoRA adapters for specialized terminology"
    ],
    process: [
      "Document Ingestion: Parsing PDFs, Markdown, databases, and internal wikis.",
      "Vector Architecture: Setting up pgvector or Qdrant with semantic chunking.",
      "Retrieval Tuning: Implementing hybrid search with re-ranking filters.",
      "Evaluation: Benchmarking retrieval precision and answer citation accuracy."
    ],
    technologies: ["PostgreSQL", "pgvector", "Qdrant", "Pinecone", "PyTorch", "Python"],
    industriesServed: ["Healthcare", "Manufacturing", "Finance", "Education", "Legal"],
    deliverables: [
      "Document ingestion, chunking & semantic search pipelines",
      "Fine-tuned models for domain terminology",
      "Evaluation suites testing retrieval accuracy",
      "Production inference API with versioned knowledge stores"
    ],
    accentColor: "#d0bcff",
    faqs: [
      {
        question: "How does RAG prevent AI hallucinations?",
        answer: "RAG constrains the model to answer questions using only verified text snippets retrieved from your internal database, providing source citations for every statement."
      },
      {
        question: "Can RAG search through scanned PDFs and tables?",
        answer: "Yes. We include document extraction pre-processing that parses tables, scanned images, and complex multi-column PDFs before vector indexing."
      }
    ]
  },
  {
    slug: "workflow-automation",
    title: "Workflow, WhatsApp & Browser Automation | Kibozera",
    metaTitle: "Workflow, WhatsApp & Browser Automation | Kibozera",
    metaDescription: "Practical workflow automations connecting your systems using self-hosted OpenWA WhatsApp bots, Playwright scripts, and Zapier pipelines.",
    h1: "Workflow, WhatsApp & Browser Automation",
    badge: "WORKFLOW AUTOMATION",
    tagline: "Eliminate repetitive manual tasks with self-hosted OpenWA WhatsApp bots, Playwright scripts, and Zapier webhooks.",
    description: "We design and deploy practical automation systems that connect your existing software stack. Using self-hosted OpenWA instances for WhatsApp, headless Playwright scripts for web portals, and custom webhook pipelines, we automate manual data entry, notifications, and cross-platform synchronization.",
    benefits: [
      "Self-hosted WhatsApp automation with zero per-conversation meta fees",
      "Headless browser scripts that automate closed portals lacking APIs",
      "Instant real-time data sync across your CRM, spreadsheets, and databases",
      "Automated failure recovery and execution audit logs"
    ],
    process: [
      "Process Audit: Mapping the manual steps, tools, and triggers.",
      "Scripting & Connectors: Writing Playwright scripts and OpenWA handlers.",
      "Pipeline Wiring: Connecting webhooks and Zapier listeners.",
      "Live Testing: Running test cases and setting up error alerts."
    ],
    technologies: ["OpenWA", "Playwright", "Zapier", "n8n", "Python", "FastAPI"],
    industriesServed: ["Retail", "Textiles", "Logistics", "Manufacturing", "Finance"],
    deliverables: [
      "Self-hosted OpenWA WhatsApp automation servers",
      "Headless Playwright scripts for web portals & data entry",
      "Zapier & webhook sync pipelines connecting your tools",
      "Automated failure recovery & operational audit logs"
    ],
    accentColor: "#ffb59b",
    faqs: [
      {
        question: "Why use OpenWA instead of the official WhatsApp Business API?",
        answer: "OpenWA is a self-hosted client running on your server. It eliminates per-message API fees and gives you direct programmatic access without rigid template approval delays."
      },
      {
        question: "What can Playwright browser automation do?",
        answer: "Playwright can log into web portals, scrape live inventory or pricing, fill out web forms, download generated reports, and trigger downstream webhooks."
      }
    ]
  },
  {
    slug: "ai-chatbots",
    title: "AI Support Chatbots | Kibozera",
    metaTitle: "Custom AI Support Chatbots for Web & WhatsApp | Kibozera",
    metaDescription: "Custom AI customer support chatbots for web and WhatsApp, connected directly to your documentation and product catalog with clean human handoff.",
    h1: "AI Support Chatbots",
    badge: "AI SUPPORT",
    tagline: "Grounded web and WhatsApp support chatbots connected directly to your documentation and product catalog.",
    description: "We develop custom conversational support chatbots for web and WhatsApp that answer client queries using only verified information from your documentation, manuals, or database. Includes clean human agent handoff and full transcript logging.",
    benefits: [
      "24/7 customer support with response times under 2 seconds",
      "Answers strictly grounded in your verified product and support docs",
      "Clean escalation and notification for human operator takeover",
      "Multi-channel support across website widgets and WhatsApp"
    ],
    process: [
      "Knowledge Base Ingestion: Formatting FAQ sheets, docs, and product specs.",
      "Bot Interface Engineering: Building embeddable web chat and WhatsApp listener.",
      "Guardrail Configuration: Enforcing strict boundaries so the bot never invents answers.",
      "Deployment & Analytics: Launching live chat with conversation history logging."
    ],
    technologies: ["OpenWA", "Next.js", "FastAPI", "Vector Search", "Claude", "OpenAI"],
    industriesServed: ["Retail", "Education", "Healthcare", "Services", "Manufacturing"],
    deliverables: [
      "Embeddable web chat widget customized to your UI",
      "24/7 WhatsApp customer support bot integration",
      "Grounded answers sourced strictly from your knowledge base",
      "Clean escalation and human operator handoff"
    ],
    accentColor: "#b8c3ff",
    faqs: [
      {
        question: "How does the chatbot know what to answer?",
        answer: "We connect the chatbot to your knowledge base via semantic search. When a user asks a question, the bot retrieves your exact documented policy and answers accurately."
      },
      {
        question: "What happens when the bot cannot answer a question?",
        answer: "The bot alerts a human operator via WhatsApp or email with the conversation context, ensuring the user gets prompt human assistance."
      }
    ]
  },
  {
    slug: "website-design-hosting",
    title: "Website Design & Hosting | Kibozera",
    metaTitle: "Website Design & Hosting with Built-In AI | Kibozera",
    metaDescription: "Fast, modern websites designed, hosted, and wired directly into AI chatbots, lead capture forms, and automation workflows. Next.js & React 19.",
    h1: "Website Design & Hosting",
    badge: "WEB ENGINEERING",
    tagline: "Fast, modern websites designed, hosted, and wired directly into AI chatbots and automation workflows.",
    description: "We build clean, responsive websites using Next.js, React 19, and Tailwind CSS. Every site is engineered with semantic HTML, technical SEO, fast load times, and direct integration into your AI chatbots, lead capture forms, and notification webhooks.",
    benefits: [
      "Server-side rendering (SSR/SSG) for fast loading and full SEO indexing",
      "Built-in integration with custom AI support chatbots and WhatsApp",
      "Clean developer design with accessible typography and zero template bloat",
      "Production deployment with automated SSL, daily backups, and monitoring"
    ],
    process: [
      "Wireframing: Mapping pages, user flows, and conversion touchpoints.",
      "Frontend Build: Writing clean Next.js and Tailwind CSS components.",
      "Integration: Connecting contact forms, WhatsApp links, and chatbot widgets.",
      "Deployment: Setting up domain DNS, SSL certificates, and CI/CD hosting."
    ],
    technologies: ["Next.js", "React 19", "Tailwind CSS", "TypeScript", "Docker"],
    industriesServed: ["Services", "Manufacturing", "Retail", "Healthcare", "Technology"],
    deliverables: [
      "Responsive, clean developer-designed web interface",
      "Server-side rendering (SSR) and Technical SEO setup",
      "Integrated contact forms & AI chatbot embeds",
      "Production deployment, SSL certificates & ongoing hosting"
    ],
    accentColor: "#d0bcff",
    faqs: [
      {
        question: "Why build with Next.js instead of WordPress?",
        answer: "Next.js produces significantly faster load times, superior technical SEO through SSR, tighter security without plugin vulnerabilities, and direct API integrations."
      },
      {
        question: "Do you provide hosting and domain setup?",
        answer: "Yes. We configure production hosting, manage DNS records, provision SSL certificates, and set up continuous deployment."
      }
    ]
  },
  // Compatibility Aliases for existing backlinks & sitemaps
  {
    slug: "ai-automation",
    title: "AI Agents & Automation Solutions | Kibozera",
    metaTitle: "AI Agents & Automation Solutions | Kibozera",
    metaDescription: "Kibozera builds private local AI setups, custom agents, RAG systems, and workflow automations.",
    h1: "AI Agents & Automation Solutions",
    badge: "AI AUTOMATION",
    tagline: "Deploy private autonomous agents and local LLM infrastructure on your own dedicated hardware.",
    description: "Kibozera engineers custom autonomous AI agents and deploys private, local-first model architectures using runtimes like Ollama and vLLM.",
    benefits: ["Private local AI infrastructure", "Self-hosted WhatsApp automation", "Domain-specific RAG pipelines"],
    process: ["Audit: Inspect manual workflows.", "Design: Blueprint local models.", "Build: Implement agent code.", "Deploy: Production launch."],
    technologies: ["Python", "FastAPI", "Ollama", "vLLM", "Docker"],
    industriesServed: ["Manufacturing", "Finance", "Healthcare", "Retail"],
    deliverables: ["Custom AI agent systems", "Private local LLM infrastructure", "Production deployment"],
    accentColor: "#b8c3ff",
    faqs: [{ question: "What does Kibozera build?", answer: "Kibozera builds private local AI infrastructure, AI agents, RAG systems, WhatsApp automations, and fast websites." }]
  },
  {
    slug: "rag-development",
    title: "RAG System Development | Kibozera",
    metaTitle: "RAG System Development | Kibozera",
    metaDescription: "Domain-specific RAG pipelines with semantic vector search across internal documentation.",
    h1: "RAG System Development",
    badge: "RAG SYSTEMS",
    tagline: "Index your proprietary documentation into grounded vector search.",
    description: "We engineer domain-specific Retrieval-Augmented Generation (RAG) pipelines using pgvector and Qdrant to ensure fast semantic search and eliminate hallucination.",
    benefits: ["Grounded answers with source citations", "Zero data sent to third-party public models", "Fast semantic retrieval"],
    process: ["Ingest documents", "Index vectors", "Tune retrieval", "Deploy API"],
    technologies: ["PostgreSQL", "pgvector", "Qdrant", "Python"],
    industriesServed: ["Manufacturing", "Healthcare", "Finance"],
    deliverables: ["Document ingestion pipelines", "Vector database setup", "Inference API"],
    accentColor: "#d0bcff",
    faqs: [{ question: "How does RAG work?", answer: "RAG retrieves relevant passages from your indexed documents and provides them as context to the model for accurate answers." }]
  },
  {
    slug: "web-development",
    title: "Website Design & Hosting | Kibozera",
    metaTitle: "Website Design & Hosting | Kibozera",
    metaDescription: "Fast, modern websites designed and hosted with built-in AI chatbots and automation.",
    h1: "Website Design & Hosting",
    badge: "WEB DEVELOPMENT",
    tagline: "Fast, modern websites designed, hosted, and wired directly into AI chatbots.",
    description: "We build clean, responsive websites using Next.js, React 19, and Tailwind CSS with server-side rendering, technical SEO, and embedded chatbots.",
    benefits: ["Fast server-side rendering", "Integrated chatbot and contact forms", "Production hosting and SSL"],
    process: ["Wireframing", "Component build", "API integration", "Deployment"],
    technologies: ["Next.js", "React 19", "Tailwind CSS", "Docker"],
    industriesServed: ["Services", "Manufacturing", "Technology"],
    deliverables: ["Responsive Next.js website", "Technical SEO setup", "Hosting & SSL"],
    accentColor: "#d0bcff",
    faqs: [{ question: "What tech stack do you use?", answer: "We build with Next.js, React 19, and Tailwind CSS for speed, security, and clean developer aesthetics." }]
  }
];
