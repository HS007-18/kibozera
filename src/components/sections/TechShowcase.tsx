"use client";

import { useState } from "react";
import Reveal from "../ui/Reveal";

interface TechItem {
  name: string;
  icon: string;
  desc: string;
  category: "AI & Local Models" | "Automation & Agents" | "Web & Deployment";
}

const techItems: TechItem[] = [
  // Tab 1 — AI & Local Models
  { name: "Local LLMs (Ollama / vLLM)", icon: "memory", desc: "Private On-Premise Inference", category: "AI & Local Models" },
  { name: "Gemini", icon: "blur_on", desc: "Google Multimodal API", category: "AI & Local Models" },
  { name: "OpenAI", icon: "smart_toy", desc: "GPT Foundation Models", category: "AI & Local Models" },
  { name: "Claude", icon: "psychology", desc: "Anthropic Foundation Models", category: "AI & Local Models" },
  { name: "RAG Pipelines", icon: "database", desc: "Internal Docs & Semantic Search", category: "AI & Local Models" },
  { name: "Custom Model Training", icon: "model_training", desc: "Domain Fine-Tuning & Adapters", category: "AI & Local Models" },

  // Tab 2 — Automation & Agents
  { name: "OpenWA (WhatsApp)", icon: "chat", desc: "Self-Hosted WhatsApp Automation", category: "Automation & Agents" },
  { name: "Playwright", icon: "travel_explore", desc: "Headless Browser Automation", category: "Automation & Agents" },
  { name: "Zapier", icon: "bolt", desc: "Cross-App Webhook Pipelines", category: "Automation & Agents" },
  { name: "n8n", icon: "account_tree", desc: "Self-Hosted Workflow Engine", category: "Automation & Agents" },
  { name: "Python", icon: "terminal", desc: "Automation & Scripting Core", category: "Automation & Agents" },
  { name: "FastAPI", icon: "electric_bolt", desc: "High-Performance Async APIs", category: "Automation & Agents" },

  // Tab 3 — Web & Deployment
  { name: "Next.js / React", icon: "web", desc: "SSR / SSG Web Frontend", category: "Web & Deployment" },
  { name: "Docker", icon: "deployed_code", desc: "Containerized Workflows & Bots", category: "Web & Deployment" },
  { name: "Vector Databases", icon: "grain", desc: "Qdrant, Pinecone & pgvector", category: "Web & Deployment" },
  { name: "Website Hosting & Deployment", icon: "cloud", desc: "Production CI/CD & SSL Setup", category: "Web & Deployment" },
];

const categories = [
  {
    label: "AI & Local Models",
    icon: "memory",
    accent: "#b8c3ff",
  },
  {
    label: "Automation & Agents",
    icon: "precision_manufacturing",
    accent: "#d0bcff",
  },
  {
    label: "Web & Deployment",
    icon: "dns",
    accent: "#ffb59b",
  },
] as const;

export default function TechShowcase() {
  const [activeTab, setActiveTab] = useState<typeof categories[number]["label"]>("AI & Local Models");

  const currentCategory = categories.find((c) => c.label === activeTab)!;
  const filteredItems = techItems.filter((item) => item.category === activeTab);

  return (
    <section className="py-14 md:py-20 relative overflow-hidden bg-[#050608]">
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop relative z-10">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
              BUILT WITH REAL TOOLS
            </div>
            <h2 className="font-headline-md text-2xl md:text-4xl font-bold text-white mb-3">
              Our Technology Stack
            </h2>
            <div className="h-0.5 w-16 bg-primary/40 mx-auto rounded-full mb-3" />
            <p className="text-on-surface-variant text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              We select battle-tested open-source libraries, local inference tools, and reliable cloud frameworks.
            </p>
          </div>
        </Reveal>

        {/* Tab Selectors — cleanly highlights only the active tab */}
        <Reveal delay={80}>
          <div className="flex flex-wrap justify-center gap-2.5 mb-10 max-w-2xl mx-auto">
            {categories.map((cat) => {
              const isActive = cat.label === activeTab;
              return (
                <button
                  key={cat.label}
                  onClick={() => setActiveTab(cat.label)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-primary bg-primary/15 text-white shadow-md shadow-primary/20"
                      : "border-white/10 bg-white/[0.02] text-on-surface-variant hover:text-white hover:border-white/20"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-base ${
                      isActive ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid of Tools */}
        <div className="min-h-[140px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.name}
                className="group relative rounded-xl p-4 flex items-center gap-4 border border-white/8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/15 transition-all duration-200 cursor-default"
              >
                {/* Accent line on hover */}
                <div
                  className="absolute left-0 top-3 bottom-3 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full"
                  style={{ background: currentCategory.accent }}
                />

                {/* Icon wrapper */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    background: `${currentCategory.accent}12`,
                    border: `1px solid ${currentCategory.accent}25`,
                  }}
                >
                  <span
                    className="material-symbols-outlined text-xl"
                    style={{ color: currentCategory.accent }}
                  >
                    {item.icon}
                  </span>
                </div>

                {/* Info Text */}
                <div className="flex flex-col">
                  <span className="text-white text-sm font-semibold tracking-wide leading-tight">{item.name}</span>
                  <span className="text-xs text-on-surface-variant mt-0.5">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
