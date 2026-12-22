"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, PROJECT_TYPES, type ProjectType } from "@/data/site";
import { SELECT_PROJECT_EVENT } from "@/lib/projectSelect";
import { useTheme } from "@/components/theme/ThemeProvider";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

interface ContactFormProps {
  nonce?: string;
  initialProjectType?: ProjectType;
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

export default function ContactForm({
  nonce,
  initialProjectType = PROJECT_TYPES[0],
}: ContactFormProps) {
  const { theme } = useTheme();
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [projectType, setProjectType] = useState<ProjectType>(initialProjectType);
  const [summary, setSummary] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const nameInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const mountTurnstile = useCallback(() => {
    if (
      !TURNSTILE_SITE_KEY ||
      !turnstileContainerRef.current ||
      !window.turnstile ||
      turnstileWidgetIdRef.current !== null
    ) {
      return;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(
      turnstileContainerRef.current,
      {
        sitekey: TURNSTILE_SITE_KEY,
        theme,
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      }
    );
  }, [theme]);

  useEffect(() => {
    const handleSelectProject = (event: Event) => {
      const customEvent = event as CustomEvent<ProjectType>;
      if (
        customEvent.detail &&
        (PROJECT_TYPES as readonly string[]).includes(customEvent.detail)
      ) {
        setProjectType(customEvent.detail);
        setStatus((prev) =>
          prev.type === "success" ? { type: "idle", message: "" } : prev
        );
        window.setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 250);
      }
    };

    window.addEventListener(SELECT_PROJECT_EVENT, handleSelectProject);
    return () =>
      window.removeEventListener(SELECT_PROJECT_EVENT, handleSelectProject);
  }, []);

  useEffect(() => {
    mountTurnstile();
  }, [mountTurnstile]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  function handleSelectKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const currentIdx = PROJECT_TYPES.indexOf(projectType);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
      } else {
        const nextIdx = (currentIdx + 1) % PROJECT_TYPES.length;
        setProjectType(PROJECT_TYPES[nextIdx]);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
      } else {
        const prevIdx =
          (currentIdx - 1 + PROJECT_TYPES.length) % PROJECT_TYPES.length;
        setProjectType(PROJECT_TYPES[prevIdx]);
      }
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus({
        type: "error",
        message: "Please complete the verification check before submitting.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Sending project brief..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          workEmail,
          projectType,
          summary,
          website_url: websiteUrl,
          cfTurnstileToken: turnstileToken,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Unable to send project brief.");
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Thank you. Your project brief has been received. We will reply within one business day.",
      });
      setFullName("");
      setWorkEmail("");
      setSummary("");
      setWebsiteUrl("");
      setTurnstileToken("");
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : `Unable to submit right now. Please email ${BRAND.email} directly.`;
      setStatus({ type: "error", message });
    }
  }

  return (
    <div className="card-elevation relative rounded-2xl border border-[var(--border-medium)] bg-[var(--surface-card)] p-6 sm:p-8">
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          nonce={nonce}
          onLoad={mountTurnstile}
        />
      )}

      {status.type === "success" ? (
        <div
          role="status"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-input)] p-6 text-left"
        >
          <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            Thank you. We have received your inquiry.
          </h3>
          <p className="mt-2 text-sm leading-[1.6] text-[var(--text-secondary)]">
            {status.message}
          </p>
          <button
            type="button"
            onClick={() => setStatus({ type: "idle", message: "" })}
            className="pressable mt-5 inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--surface-card)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-ring)]"
          >
            Send Another Brief
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
          {/* Honeypot input field */}
          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            className="honeypot-field"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-full-name"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                Full Name <span className="text-[var(--accent-ink)]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="contact-full-name"
                name="fullName"
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="xx"
                className="w-full rounded-xl border border-[var(--border-medium)] bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors focus:border-[var(--accent-ink)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-work-email"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                Work Email <span className="text-[var(--accent-ink)]">*</span>
              </label>
              <input
                id="contact-work-email"
                name="workEmail"
                type="email"
                required
                maxLength={150}
                autoComplete="email"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="xx@organization.com"
                className="w-full rounded-xl border border-[var(--border-medium)] bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors focus:border-[var(--accent-ink)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              id="contact-project-type-label"
              htmlFor="contact-project-type"
              className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
            >
              Project Type
            </label>
            <div ref={dropdownRef} className="relative">
              <input type="hidden" name="projectType" value={projectType} />
              <button
                ref={triggerRef}
                id="contact-project-type"
                type="button"
                role="combobox"
                aria-labelledby="contact-project-type-label"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-controls="contact-project-listbox"
                onClick={() => setDropdownOpen((prev) => !prev)}
                onKeyDown={handleSelectKeyDown}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-[var(--surface-input)] px-3.5 py-2.5 text-left text-sm text-[var(--text-primary)] transition-[border-color,box-shadow] duration-150 focus:outline-none ${
                  dropdownOpen
                    ? "border-[var(--accent-ink)] shadow-[0_0_0_1px_var(--accent-ring)]"
                    : "border-[var(--border-medium)] hover:border-[var(--border-strong)] focus-visible:border-[var(--accent-ink)]"
                }`}
              >
                <span className="truncate">{projectType}</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ease-[var(--ease-out)] ${
                    dropdownOpen
                      ? "rotate-180 text-[var(--accent-ink)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <ul
                id="contact-project-listbox"
                role="listbox"
                aria-labelledby="contact-project-type-label"
                aria-hidden={!dropdownOpen}
                className={`absolute top-[calc(100%+6px)] right-0 left-0 z-30 max-h-72 origin-top overflow-y-auto rounded-xl border border-[var(--border-medium)] bg-[var(--surface-card)] p-1.5 shadow-[var(--shadow-drawer)] backdrop-blur-xl transition-[opacity,transform] duration-150 ease-[var(--ease-out)] ${
                  dropdownOpen
                    ? "translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0"
                }`}
              >
                {PROJECT_TYPES.map((option) => {
                  const selected = option === projectType;
                  return (
                    <li
                      key={option}
                      role="option"
                      aria-selected={selected}
                    >
                      <button
                        type="button"
                        tabIndex={dropdownOpen ? 0 : -1}
                        onClick={() => {
                          setProjectType(option);
                          setDropdownOpen(false);
                          triggerRef.current?.focus();
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-100 ${
                          selected
                            ? "bg-[var(--accent-soft-strong)] font-medium text-[var(--accent-ink)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--surface-chip)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <span className="truncate">{option}</span>
                        {selected && (
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]"
                          >
                            <path
                              d="M3.5 8.5 6.5 11.5 12.5 4.5"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-summary"
              className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
            >
              Project Summary &amp; Timeline{" "}
              <span className="text-[var(--accent-ink)]">*</span>
            </label>
            <textarea
              id="contact-summary"
              name="summary"
              required
              minLength={10}
              maxLength={3000}
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Outline your operational requirements, target users, and expected timeline..."
              className="w-full resize-y rounded-xl border border-[var(--border-medium)] bg-[var(--surface-input)] px-3.5 py-2.5 text-sm leading-[1.6] text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors focus:border-[var(--accent-ink)] focus:outline-none"
            />
          </div>

          {TURNSTILE_SITE_KEY && (
            <div
              ref={turnstileContainerRef}
              className="min-h-[65px]"
              aria-label="Security verification"
            />
          )}

          {status.type === "error" && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--error-border)] bg-[var(--error-bg)] px-3.5 py-2.5 text-xs text-[var(--error-text)]"
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="pressable group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-on-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-[var(--accent-fill-hover)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] sm:w-auto"
          >
            <span>
              {status.type === "loading" ? "Sending..." : "Send Project Brief"}
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
            >
              <path
                d="M3.5 8h9M8.5 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>
      )}
    </div>
  );
}
