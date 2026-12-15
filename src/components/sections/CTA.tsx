import Link from "next/link";
import Reveal from "../ui/Reveal";
import { CONTACT_INFO } from "@/data/contact";

export default function CTA() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[#050608] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-5 md:px-margin-desktop text-center relative z-10">
        <Reveal direction="up" delay={0}>
          <h2 className="font-display-lg text-2xl sm:text-3xl md:text-5xl font-bold mb-4 text-white">
            Start a Project with Kibozera
          </h2>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <p className="font-body-md text-base md:text-lg text-on-surface-variant mb-8 max-w-2xl mx-auto leading-relaxed">
            Tell us what you want to automate, build, or deploy. We will review your requirements, scope the architecture, and provide honest technical feedback within one business day.
          </p>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <button className="btn-primary text-base px-8 py-3.5">
                <span>Start a Project</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </Link>
            <a
              href={CONTACT_INFO.emailHref}
              className="btn-secondary text-base px-8 py-3.5"
            >
              <span className="material-symbols-outlined text-base">mail</span>
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
        </Reveal>

        {/* Direct Connect Links */}
        <Reveal direction="up" delay={300}>
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="text-xs uppercase tracking-widest text-on-surface-variant font-label-sm font-semibold">
              Connect With Us Directly
            </p>
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/kibozera/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                aria-label="Kibozera on LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/kibo_zera?igsh=MTFqY3l0MnZoNHQ2eg=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                aria-label="Kibozera on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href={CONTACT_INFO.emailHref}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                aria-label="Email Kibozera directly"
              >
                <span className="material-symbols-outlined text-base">mail</span>
              </a>

              {/* Phone */}
              <a
                href={CONTACT_INFO.phoneHref}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                aria-label="Call Kibozera directly"
              >
                <span className="material-symbols-outlined text-base">call</span>
              </a>
            </div>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-mono text-on-surface-variant hover:text-primary transition-colors mt-1"
            >
              <span className="material-symbols-outlined text-base text-primary">call</span>
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
