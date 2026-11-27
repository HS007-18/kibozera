import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Guides & Docs | Kibozera",
  description:
    "Practical engineering guides on self-hosting OpenWA for WhatsApp, building Playwright web automation pipelines, running local LLMs with Ollama/vLLM, and architecting RAG systems.",
};

export default function GuidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-[#050608] min-h-[90vh]">{children}</div>;
}
