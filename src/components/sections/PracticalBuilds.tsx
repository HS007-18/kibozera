import Reveal from "../ui/Reveal";

interface PracticalBuild {
  title: string;
  category: string;
  description: string;
  tools: string[];
  features: string[];
  accentColor: string;
}

const builds: PracticalBuild[] = [
  {
    title: "Self-Hosted WhatsApp Automation",
    category: "OPENWA + AI SUPPORT BOT",
    description:
      "Automate inbound customer conversations, order updates, and support workflows directly through WhatsApp without per-conversation meta fees using self-hosted OpenWA server instances.",
    tools: ["OpenWA", "Node.js", "FastAPI", "Docker"],
    features: [
      "Custom trigger responses & keyword routing",
      "Grounded knowledge base Q&A via local or cloud LLM",
      "Full conversation history retention on your server",
      "Automated human operator escalation alerts",
    ],
    accentColor: "#b8c3ff",
  },
  {
    title: "Browser & Workflow Automation",
    category: "PLAYWRIGHT + ZAPIER PIPELINES",
    description:
      "Eliminate repetitive data-entry and portal scraping by running headless Playwright browser scripts coordinated with Zapier and custom webhook listeners.",
    tools: ["Playwright", "Python", "Zapier", "Webhooks"],
    features: [
      "Headless scraping & report generation from closed portals",
      "Cross-platform data synchronization into your CRM/ERP",
      "Automated PDF invoice downloads and reconciliation",
      "Immediate alerting on job failure or UI selector drift",
    ],
    accentColor: "#d0bcff",
  },
  {
    title: "Private Local AI & RAG Assistant",
    category: "LOCAL LLM + INTERNAL DOCS Q&A",
    description:
      "Deploy an on-premise or dedicated private AI server running open-weight LLMs with retrieval-augmented generation across your internal PDF manuals, databases, and policies.",
    tools: ["Ollama / vLLM", "Qdrant / pgvector", "Python", "FastAPI"],
    features: [
      "Zero data sent to third-party cloud AI providers",
      "Direct semantic search with verified source citations",
      "Role-based document access controls",
      "Runs on local GPU or dedicated cloud instance",
    ],
    accentColor: "#ffb59b",
  },
  {
    title: "Fast Business Websites with Built-In AI Chatbots",
    category: "NEXT.JS + EMBEDDED AI AGENT",
    description:
      "Production-ready Next.js websites built with semantic HTML, technical SEO, and an interactive AI chatbot pre-loaded with your company's full service offerings.",
    tools: ["Next.js", "React 19", "Tailwind CSS", "TypeScript"],
    features: [
      "Server-side rendering (SSR/SSG) for fast indexing",
      "Native chatbot widget connected to your knowledge base",
      "Lead capture forms feeding straight to WhatsApp and email",
      "Clean mobile-responsive typography and layout",
    ],
    accentColor: "#b8c3ff",
  },
];

export default function PracticalBuilds() {
  return (
    <section className="py-14 md:py-20 relative overflow-hidden bg-[#050608]">
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop">
        <Reveal>
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
              PRACTICAL BUILDS
            </div>
            <h2 className="font-headline-md text-2xl md:text-4xl font-bold text-white mb-3">
              Real Systems We Build &amp; Deploy
            </h2>
            <div className="h-0.5 w-16 bg-primary/40 mx-auto rounded-full mb-3" />
            <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Tested engineering blueprints that solve concrete operational bottlenecks for our clients today.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {builds.map((build, idx) => (
            <Reveal key={build.title} delay={idx * 80} direction="up" className="h-full">
              <div className="glass-card group relative rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full border border-white/8 hover:border-primary/30 transition-all duration-300">
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${build.accentColor}, transparent)` }}
                />

                <div className="flex flex-col gap-3">
                  <div>
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-widest border"
                      style={{
                        color: build.accentColor,
                        borderColor: `${build.accentColor}30`,
                        background: `${build.accentColor}10`,
                      }}
                    >
                      {build.category}
                    </span>
                  </div>

                  <h3 className="font-headline-md text-xl font-bold text-white leading-snug">
                    {build.title}
                  </h3>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {build.description}
                  </p>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {build.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded text-xs bg-white/5 border border-white/10 text-on-surface font-mono"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mt-6 pt-5 border-t border-white/8">
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant/70 font-label-sm mb-2 font-semibold">
                    What It Delivers
                  </p>
                  <ul className="space-y-2">
                    {build.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm text-primary flex-shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
