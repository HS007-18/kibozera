"use client";

import { useState } from "react";
import { CONTACT_INFO } from "@/data/contact";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "AI Agents & Local AI Infrastructure",
    message: "",
  });

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Sending your project inquiry..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({
          type: "success",
          message: "Thank you. Your message has been sent directly to our engineering team. We will review it and reply within one business day.",
        });
        setFormData({
          name: "",
          email: "",
          company: "",
          subject: "AI Agents & Local AI Infrastructure",
          message: "",
        });
      } else {
        throw new Error(data.error || "Failed to submit form.");
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "";
      setStatus({
        type: "error",
        message: errorMessage || `An unexpected error occurred. Please reach out to ${CONTACT_INFO.email} directly.`,
      });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden">
      <h3 className="font-headline-md text-xl md:text-2xl font-bold mb-2 text-white">Start a Project</h3>
      <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
        Tell us what you want to automate, build, or deploy. We respond with technical feedback within one business day.
      </p>

      {status.type === "success" ? (
        <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-6 text-center text-emerald-300">
          <span className="material-symbols-outlined text-4xl mb-3 text-emerald-400">check_circle</span>
          <p className="font-semibold text-base mb-1">Message Received</p>
          <p className="text-sm opacity-90">{status.message}</p>
          <button
            onClick={() => setStatus({ type: "idle", message: "" })}
            className="mt-5 px-5 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-sm transition-all cursor-pointer font-medium"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-wider text-on-surface font-label-sm mb-1.5 font-semibold">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full bg-[#111317] border border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-white placeholder-on-surface-variant/50 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-wider text-on-surface font-label-sm mb-1.5 font-semibold">
                Work Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className="w-full bg-[#111317] border border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-white placeholder-on-surface-variant/50 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="company" className="block text-xs uppercase tracking-wider text-on-surface font-label-sm mb-1.5 font-semibold">
                Company / Organization
              </label>
              <input
                type="text"
                id="company"
                name="company"
                autoComplete="organization"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full bg-[#111317] border border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-white placeholder-on-surface-variant/50 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs uppercase tracking-wider text-on-surface font-label-sm mb-1.5 font-semibold">
                Primary Automation Need *
              </label>
              <div className="relative">
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-[#111317] border border-white/15 rounded-xl pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-primary text-white transition-colors appearance-none cursor-pointer"
                >
                  <option value="AI Agents & Local AI Infrastructure">AI Agents &amp; Local AI Infrastructure</option>
                  <option value="RAG Systems & Model Training">RAG Systems &amp; Model Training</option>
                  <option value="Workflow, WhatsApp & Browser Automation">Workflow, WhatsApp &amp; Browser Automation</option>
                  <option value="AI Support Chatbots">AI Support Chatbots</option>
                  <option value="Website Design & Hosting">Website Design &amp; Hosting</option>
                  <option value="Other / General Inquiry">Other / General Inquiry</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant text-lg" aria-hidden="true">
                  expand_more
                </span>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-wider text-on-surface font-label-sm mb-1.5 font-semibold">
              Project Details &amp; Current Workflow *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about the manual tasks, data pipelines, tools, or website requirements you want addressed..."
              className="w-full bg-[#111317] border border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-white placeholder-on-surface-variant/50 transition-colors resize-none leading-relaxed"
            />
          </div>

          {status.type === "error" && (
            <div className="bg-rose-950/30 border border-rose-500/30 rounded-xl p-3.5 text-sm text-rose-300">
              {status.message}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={status.type === "loading"}
              className="btn-primary w-full sm:w-auto px-7 py-3"
            >
              {status.type === "loading" ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Send Inquiry</span>
                  <span className="material-symbols-outlined text-base">send</span>
                </>
              )}
            </button>
            <span className="text-xs text-on-surface-variant/70">* Required fields</span>
          </div>
        </form>
      )}
    </div>
  );
}
