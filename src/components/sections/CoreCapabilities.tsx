"use client";

import { useRef, MouseEvent } from "react";
import Reveal from "../ui/Reveal";

interface Capability {
  id: string;
  icon: string;
  category: string;
  title: string;
  description: string;
  tools: string[];
  deliverables: string[];
  accentColor: string;
}

const capabilities: Capability[] = [
  {
    id: "ai-agents",
    icon: "smart_toy",
    category: "LOCAL AI & AGENTS",
    title: "AI Agents & Local AI Infrastructure",
    description:
      "Custom autonomous AI agents and private, local-first LLM setups that run on-premise or dedicated hardware for complete data privacy and zero per-token API bills.",
    tools: ["Ollama", "vLLM", "Python", "FastAPI", "Docker"],
    deliverables: [
      "Private local LLM setup & inference optimization",
      "Autonomous task-executing agents with tool access",
      "On-premise hardware evaluation & deployment",
      "Zero-data-leakage architecture with local logging",
    ],
    accentColor: "#b8c3ff",
  },
  {
    id: "rag-systems",
    icon: "database",
    category: "RAG & FINE-TUNING",
    title: "RAG Systems & Model Training",
    description:
      "Domain-specific Retrieval-Augmented Generation pipelines and custom model training or fine-tuning trained on your company's documents, databases, and operational data.",
    tools: ["PostgreSQL (pgvector)", "Pinecone", "PyTorch", "Python"],
    deliverables: [
      "Document ingestion, chunking & semantic search",
      "Fine-tuned models for domain terminology",
      "Evaluation suites testing retrieval accuracy",
      "Production inference API with versioned knowledge stores",
    ],
    accentColor: "#d0bcff",
  },
  {
    id: "workflow-automation",
    icon: "schema",
    category: "WORKFLOW AUTOMATION",
    title: "Workflow, WhatsApp & Browser Automation",
    description:
      "Practical workflow automations connecting your systems using self-hosted OpenWA for WhatsApp, Playwright for browser interactions, and Zapier for webhook pipelines.",
    tools: ["OpenWA (WhatsApp)", "Playwright", "Zapier", "n8n", "Python"],
    deliverables: [
      "Self-hosted OpenWA WhatsApp automation servers",
      "Headless Playwright scripts for web portals & data entry",
      "Zapier & webhook sync pipelines connecting your tools",
      "Automated failure recovery & operational audit logs",
    ],
    accentColor: "#ffb59b",
  },
  {
    id: "ai-chatbots",
    icon: "forum",
    category: "AI SUPPORT",
    title: "AI Support Chatbots",
    description:
      "Custom web and WhatsApp support chatbots connected directly to your documentation and product catalog, handling customer queries with accurate, cited answers.",
    tools: ["OpenWA", "Next.js", "FastAPI", "Vector Search", "Claude / OpenAI"],
    deliverables: [
      "Embeddable web chat widget customized to your UI",
      "24/7 WhatsApp customer support bot integration",
      "Grounded answers sourced strictly from your knowledge base",
      "Clean escalation and human operator handoff",
    ],
    accentColor: "#b8c3ff",
  },
  {
    id: "website-design-hosting",
    icon: "web",
    category: "WEB ENGINEERING",
    title: "Website Design & Hosting",
    description:
      "Clean, fast websites designed, hosted, and wired directly into your AI chatbots, lead capture forms, and automation workflows.",
    tools: ["Next.js", "React 19", "Tailwind CSS", "Docker", "Cloud Hosting"],
    deliverables: [
      "Responsive, clean developer-designed web interface",
      "Server-side rendering (SSR) and Technical SEO setup",
      "Integrated contact forms & AI chatbot embeds",
      "Production deployment, SSL certificates & ongoing hosting",
    ],
    accentColor: "#d0bcff",
  },
];

function ServiceCard({ cap, idx }: { cap: Capability; idx: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
  };

  return (
    <Reveal delay={idx * 60} direction="up" className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
      <div
        id={cap.id}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="glass-card group relative rounded-2xl p-6 flex flex-col justify-between h-full select-none"
      >
        {/* Subtle hover spotlight */}
        <div className="card-spotlight" />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(90deg, transparent, ${cap.accentColor}, transparent)` }}
        />

        <div className="relative z-10 flex flex-col gap-3">
          {/* Category badge */}
          <div>
            <span
              className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-widest border"
              style={{
                color: cap.accentColor,
                borderColor: `${cap.accentColor}30`,
                background: `${cap.accentColor}10`,
              }}
            >
              {cap.category}
            </span>
          </div>

          {/* Icon + Title */}
          <div className="flex items-start gap-3 mt-1">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${cap.accentColor}12`, border: `1px solid ${cap.accentColor}25` }}
            >
              <span className="material-symbols-outlined text-2xl" style={{ color: cap.accentColor }}>
                {cap.icon}
              </span>
            </div>
            <h3 className="font-headline-md text-lg font-bold text-white leading-snug">{cap.title}</h3>
          </div>

          {/* Description */}
          <p className="text-on-surface-variant text-sm leading-relaxed mt-1">
            {cap.description}
          </p>

          {/* Tools Used */}
          <div className="pt-2">
            <p className="text-[10px] uppercase tracking-wider text-on-surface-variant/70 font-label-sm mb-1.5 font-semibold">
              Tools &amp; Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {cap.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2 py-0.5 rounded text-xs bg-white/5 border border-white/10 text-on-surface"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Deliverables */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/8">
          <p className="text-[10px] uppercase tracking-wider text-on-surface-variant/70 font-label-sm mb-2 font-semibold">
            Key Deliverables
          </p>
          <ul className="space-y-1.5">
            {cap.deliverables.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-on-surface-variant">
                <span
                  className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                  style={{ background: cap.accentColor }}
                />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

interface CoreCapabilitiesProps {
  showTitle?: boolean;
}

export default function CoreCapabilities({ showTitle = true }: CoreCapabilitiesProps) {
  return (
    <section className="py-14 md:py-20 relative z-10" id="services-list">
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop">
        {showTitle && (
          <Reveal>
            <div className="text-center mb-10 md:mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
                WHAT WE BUILD
              </div>
              <h2 className="font-headline-md text-2xl md:text-4xl font-bold text-white mb-3">
                Our 5 Engineering Disciplines
              </h2>
              <div className="h-0.5 w-16 bg-primary/40 mx-auto rounded-full mb-3" />
              <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                Focused systems engineered for reliability, lower operating costs, and clean integration into your business.
              </p>
            </div>
          </Reveal>
        )}

        {/* Balanced layout: 3 on top, 2 centered below */}
        <div className="flex flex-wrap justify-center gap-6">
          {capabilities.map((cap, idx) => (
            <ServiceCard key={cap.id} cap={cap} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
