import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering Guides & Docs | Kibozera",
  description:
    "Practical engineering guides on self-hosting OpenWA for WhatsApp, building Playwright web automation pipelines, running local LLMs with Ollama/vLLM, and architecting RAG systems.",
  alternates: {
    canonical: "https://www.kibozera.com/guides",
  },
};

interface GuideItem {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  tldr: string;
  tags: string[];
}

const guides: GuideItem[] = [
  {
    slug: "self-hosting-openwa-whatsapp-automation",
    title: "Self-Hosting OpenWA for WhatsApp Automation Without Per-Message Fees",
    category: "WHATSAPP AUTOMATION",
    publishedDate: "2026-11-20",
    tldr: "How to deploy OpenWA inside Docker on a modest VPS, handle session persistence, connect webhooks to a Python API, and avoid meta cloud API billing.",
    tags: ["OpenWA", "Docker", "Node.js", "FastAPI"],
  },
  {
    slug: "resilient-browser-automation-playwright",
    title: "Building Resilient Headless Browser Automations with Playwright",
    category: "BROWSER AUTOMATION",
    publishedDate: "2026-11-15",
    tldr: "Architecture patterns for automated portal scraping, handling dynamic DOMs, surviving UI updates, and streaming output directly to Zapier webhooks.",
    tags: ["Playwright", "Python", "Zapier", "Webhooks"],
  },
  {
    slug: "local-first-llm-infrastructure-vllm-ollama",
    title: "Deploying Private Local LLMs on Dedicated Hardware: vLLM vs Ollama",
    category: "LOCAL AI",
    publishedDate: "2026-11-10",
    tldr: "A direct comparison of memory footprints, throughput, quantization formats (GGUF vs AWQ), and zero-leakage API design for private enterprise inference.",
    tags: ["Local LLM", "vLLM", "Ollama", "GPU"],
  },
  {
    slug: "rag-pipeline-chunking-vector-search",
    title: "Architecting Grounded RAG Pipelines with PostgreSQL pgvector",
    category: "RAG & DATA",
    publishedDate: "2026-11-05",
    tldr: "Best practices for document chunking, semantic vector indexing, hybrid keyword search, and eliminating hallucination in internal policy assistants.",
    tags: ["RAG", "PostgreSQL", "pgvector", "Python"],
  },
];

export default function GuidesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Kibozera Engineering Guides",
    url: "https://www.kibozera.com/guides",
    description: "Engineering guides on OpenWA, Playwright, local LLMs, and RAG pipelines.",
    publisher: {
      "@type": "Organization",
      name: "Kibozera",
      url: "https://www.kibozera.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-14 md:py-20 text-[#e2e2e8]">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-xs mb-3">
            TECHNICAL DOCUMENTATION
          </div>
          <h1 className="font-display-lg text-3xl md:text-5xl font-bold text-white mb-3">
            Engineering Guides &amp; Notes
          </h1>
          <div className="h-0.5 w-16 bg-primary/40 mx-auto rounded-full mb-3" />
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Practical notes and architectural blueprints from our work building self-hosted WhatsApp bots, Playwright scrapers, local AI infrastructure, and RAG pipelines.
          </p>
        </div>

        {/* Guides List */}
        <div className="flex flex-col gap-6">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="glass-card rounded-2xl p-6 md:p-8 border border-white/8 hover:border-primary/30 transition-all duration-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold tracking-widest text-primary font-mono uppercase bg-primary/10 px-2.5 py-0.5 rounded border border-primary/20">
                  {guide.category}
                </span>
                <time className="text-xs text-on-surface-variant/80 font-mono">
                  {guide.publishedDate}
                </time>
              </div>

              <h2 className="text-lg md:text-xl font-bold text-white mb-3 leading-snug">
                {guide.title}
              </h2>

              {/* TL;DR Box */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/8 mb-4">
                <p className="text-xs uppercase tracking-wider text-primary font-bold mb-1">
                  TL;DR / Summary
                </p>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  {guide.tldr}
                </p>
              </div>

              {/* Tags + CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {guide.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs bg-white/5 border border-white/10 text-on-surface-variant font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Discuss an Implementation</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
