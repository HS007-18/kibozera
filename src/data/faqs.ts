export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "What does Kibozera build?",
    answer:
      "Kibozera builds five core systems: autonomous AI agents, private local AI infrastructure, domain-specific RAG pipelines, workflow automations using OpenWA and Playwright, and fast websites with built-in AI support chatbots. Every system is built as clean, maintainable software tailored to your specific operational workflows without unnecessary recurring software bloat.",
  },
  {
    question: "Can you build a WhatsApp AI chatbot using OpenWA?",
    answer:
      "Yes, we build and deploy self-hosted WhatsApp chatbots using OpenWA. By running OpenWA on your own dedicated server or VPS, you avoid per-conversation Meta Cloud API fees while retaining complete control over message logs, automated customer replies, and direct integrations with your internal database, CRM, or AI models.",
  },
  {
    question: "Why use local AI infrastructure instead of cloud APIs?",
    answer:
      "Local AI infrastructure runs open-weight models on your own hardware using runtimes like Ollama or vLLM. This setup ensures zero proprietary data leaves your network, guarantees strict data privacy compliance, provides predictable operational costs without monthly token billing, and operates reliably even through external cloud provider outages.",
  },
  {
    question: "How do RAG pipelines work for business documents?",
    answer:
      "A Retrieval-Augmented Generation (RAG) pipeline indexes your business documents, policies, or product catalogs into a vector database like pgvector or Qdrant. When a query is received, the pipeline retrieves the most relevant semantic text passages and supplies them directly to the language model, delivering accurate, hallucination-free answers with verifiable citations.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes, Kibozera works with clients worldwide. Although our engineering studio is located in Tiruppur, Tamil Nadu, India, we run all project collaboration remotely through structured technical discovery, asynchronous code updates, sprint milestones, and clear documentation across time zones in North America, Europe, the Middle East, and Asia.",
  },
];
