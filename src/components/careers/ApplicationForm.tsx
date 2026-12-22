"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BRAND,
  CAREER_DOMAINS,
  COUNTRY_OPTIONS,
  CURRENT_STATUS_OPTIONS,
  GENDER_OPTIONS,
  HEARD_FROM_OPTIONS,
  INTERNSHIP_DURATIONS,
  MAX_RESUME_BYTES,
  QUALIFICATION_OPTIONS,
  SKILL_LEVEL_OPTIONS,
} from "@/data/site";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/ui/ContactIcons";
import { useTheme } from "@/components/theme/ThemeProvider";
import Reveal from "@/components/ui/Reveal";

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

interface ApplicationFormProps {
  nonce?: string;
  initialDomain?: string;
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

const COMMON_EMAIL_TYPOS: Record<string, string> = {
  "gamil.com": "gmail.com",
  "gmial.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmil.com": "gmail.com",
  "gmail.co": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "outlok.com": "outlook.com",
  "hotmal.com": "hotmail.com",
  "icoud.com": "icloud.com",
};

function getEmailTypoSuggestion(email: string): string | null {
  const parts = email.trim().toLowerCase().split("@");
  if (parts.length !== 2) return null;
  const [local, domain] = parts;
  if (!local || !domain) return null;
  const correction = COMMON_EMAIL_TYPOS[domain];
  return correction ? `${local}@${correction}` : null;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateResumeFile(file: File): string | null {
  const lower = file.name.toLowerCase();
  const isPdfOrDocx = lower.endsWith(".pdf") || lower.endsWith(".docx");
  if (!isPdfOrDocx) {
    return "Please upload a PDF or DOCX resume file.";
  }
  if (file.size === 0) {
    return "The selected resume file is empty.";
  }
  if (file.size > MAX_RESUME_BYTES) {
    return "Resume file must be 4 MB or smaller.";
  }
  return null;
}

export default function ApplicationForm({
  nonce,
  initialDomain = "",
}: ApplicationFormProps) {
  const { theme } = useTheme();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [country, setCountry] = useState("");

  const [currentStatus, setCurrentStatus] = useState("");
  const [qualification, setQualification] = useState("");
  const [college, setCollege] = useState("");

  const [domain, setDomain] = useState(initialDomain);
  const [skillLevel, setSkillLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [openToFullTime, setOpenToFullTime] = useState("");

  const [portfolioLink, setPortfolioLink] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const [heardFrom, setHeardFrom] = useState("");
  const [socialConnection, setSocialConnection] = useState<"" | "LinkedIn" | "Instagram">("");
  const [questions, setQuestions] = useState("");

  const [websiteUrl, setWebsiteUrl] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const emailSuggestion = useMemo(() => getEmailTypoSuggestion(email), [email]);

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
    mountTurnstile();
  }, [mountTurnstile]);

  // Enable Submit only after all required fields and a valid resume are provided
  const isFormComplete = useMemo(() => {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const phoneDigits = phone.replace(/\D/g, "");
    const turnstileReady = !TURNSTILE_SITE_KEY || Boolean(turnstileToken);
    return (
      fullName.trim().length >= 2 &&
      emailValid &&
      phoneDigits.length >= 7 &&
      country.trim().length >= 2 &&
      Boolean(currentStatus) &&
      Boolean(qualification) &&
      college.trim().length >= 2 &&
      Boolean(domain) &&
      Boolean(duration) &&
      resumeFile !== null &&
      !resumeError &&
      Boolean(heardFrom) &&
      turnstileReady
    );
  }, [
    fullName,
    email,
    phone,
    country,
    currentStatus,
    qualification,
    college,
    domain,
    duration,
    resumeFile,
    resumeError,
    heardFrom,
    turnstileToken,
  ]);

  function handleSelectedFile(file: File | undefined) {
    if (!file) return;
    const error = validateResumeFile(file);
    if (error) {
      setResumeFile(null);
      setResumeError(error);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setResumeError("");
    setResumeFile(file);
  }

  function handleRemoveResume() {
    setResumeFile(null);
    setResumeError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    handleSelectedFile(file);
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!currentStatus) {
      setStatus({
        type: "error",
        message: "Please select your current status in Section 2 (Academic Details).",
      });
      scrollToSection("section-academic");
      return;
    }

    if (!resumeFile) {
      setResumeError("Please upload your resume (PDF or DOCX, max 4 MB).");
      setStatus({
        type: "error",
        message: "Please upload your resume before submitting your application.",
      });
      scrollToSection("section-documents");
      return;
    }

    const fileErr = validateResumeFile(resumeFile);
    if (fileErr) {
      setResumeError(fileErr);
      setStatus({ type: "error", message: fileErr });
      scrollToSection("section-documents");
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus({
        type: "error",
        message: "Please complete the verification check before submitting.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Submitting application..." });

    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("gender", gender);
      formData.append("country", country.trim());
      formData.append("currentStatus", currentStatus);
      formData.append("qualification", qualification);
      formData.append("college", college.trim());
      formData.append("domain", domain);
      formData.append("skillLevel", skillLevel);
      formData.append("duration", duration);
      formData.append("openToFullTime", openToFullTime);
      formData.append("portfolioLink", portfolioLink.trim());
      formData.append("heardFrom", heardFrom);
      formData.append("socialConnection", socialConnection);
      formData.append("questions", questions.trim());
      formData.append("website_url", websiteUrl);
      formData.append("cfTurnstileToken", turnstileToken);
      formData.append("resume", resumeFile);

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your application.");
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Your internship application and resume have been submitted successfully.",
      });
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : `Unable to submit right now. Please email ${BRAND.email} directly.`;
      setStatus({ type: "error", message });
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--border-medium)] bg-[var(--surface-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-subtle)] transition-colors focus:border-[var(--accent-ink)] focus:outline-none";

  const labelClass = "mb-1.5 block text-xs font-medium text-[var(--text-primary)]";

  const toggleBtnClass = (active: boolean) =>
    `pressable min-h-[42px] cursor-pointer rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] ${
      active
        ? "border-[var(--accent-ring)] bg-[var(--accent-soft-strong)] text-[var(--accent-ink)]"
        : "border-[var(--border-medium)] bg-[var(--surface-input)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
    }`;

  if (status.type === "success") {
    return (
      <div className="min-h-screen bg-[var(--surface-canvas)] pt-28 pb-20 sm:pt-32">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <div
            role="status"
            className="card-elevation rounded-2xl border border-[var(--accent-ring)] bg-[var(--surface-card)] p-8 text-center sm:p-10"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-ring)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-7 w-7">
                <path
                  d="m5.5 12.5 4.2 4.2L18.5 7.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <h1 className="font-heading mt-6 text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
              Application Received
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-[1.65] text-[var(--text-secondary)] sm:text-base">
              {status.message}
            </p>

            <dl className="mx-auto mt-8 grid max-w-md grid-cols-1 gap-3 rounded-xl border border-[var(--border-divider)] bg-[var(--surface-input)] p-4 text-left text-xs sm:grid-cols-2">
              <div>
                <dt className="font-mono-index !text-[10px] text-[var(--text-muted)]">Applicant</dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)]">{fullName}</dd>
              </div>
              <div>
                <dt className="font-mono-index !text-[10px] text-[var(--text-muted)]">Duration</dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)]">{duration}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono-index !text-[10px] text-[var(--text-muted)]">Domain</dt>
                <dd className="mt-1 font-medium text-[var(--accent-ink)]">{domain}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#careers"
                className="pressable inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-6 text-sm font-semibold text-[var(--accent-on-fill)] hover:bg-[var(--accent-fill-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
              >
                Back to Careers
              </Link>
              <Link
                href="/"
                className="pressable inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-input)] px-6 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)]"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] pb-16">
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          nonce={nonce}
          onLoad={mountTurnstile}
        />
      )}

      {/* Hero Header Banner */}
      <section className="relative overflow-hidden border-b border-[var(--border-divider)] bg-[var(--surface-band)] pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div
          aria-hidden="true"
          className="bg-grid-fade pointer-events-none absolute inset-0 opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(190,232,0,0.16),transparent_70%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl pl-8 pr-5 sm:pl-14 sm:pr-6">
          <Link
            href="/#careers"
            aria-label="Back to Careers"
            className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-card)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
              <path
                d="M10 3.5 5.5 8l4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <h1 className="hero-enter hero-enter-1 font-heading mt-6 text-3xl font-bold leading-tight !tracking-[0.025em] ![word-spacing:0.14em] text-[var(--text-primary)] sm:text-4xl md:text-[44px]">
            Apply to join the team
          </h1>
          <p className="hero-enter hero-enter-2 mt-3 max-w-2xl text-sm leading-[1.65] tracking-[0.01em] [word-spacing:0.06em] text-[var(--text-secondary)] sm:text-base">
            A few details about you and the domain you want. Fields marked{" "}
            <span className="font-semibold text-[var(--accent-ink)]">*</span> are required.
          </p>

          {/* Minimal Metadata Strip — Duration only per specification */}
          <dl className="hero-enter hero-enter-3 mt-8 flex flex-wrap gap-8 border-t border-[var(--border-divider)] pt-6 sm:gap-12">
            <div>
              <dt className="font-mono-index !text-[10px] text-[var(--text-muted)]">
                Applying for
              </dt>
              <dd className="mt-1 text-sm font-semibold tracking-[0.01em] [word-spacing:0.06em] text-[var(--text-primary)]">
                {domain || "Choose a domain"}
              </dd>
            </div>
            <div>
              <dt className="font-mono-index !text-[10px] text-[var(--text-muted)]">
                Duration
              </dt>
              <dd className="mt-1 text-sm font-semibold tracking-[0.01em] [word-spacing:0.06em] text-[var(--text-primary)]">
                {INTERNSHIP_DURATIONS.join(", ")}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Centered Single-Column Form */}
      <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-6 md:pt-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          noValidate={false}
        >
            {/* Honeypot input */}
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

            {/* 1. Personal Information */}
            <Reveal delayMs={60}>
              <section
                id="section-personal"
                className="card-elevation scroll-mt-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
              <div className="flex items-start gap-3 border-b border-[var(--border-divider)] pb-5">
                <span className="font-mono-index mt-0.5 text-sm font-bold text-[var(--accent-ink)]">
                  1
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold !tracking-[0.02em] ![word-spacing:0.1em] text-[var(--text-primary)] sm:text-xl">
                    Personal Information
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    Tell us who you are
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="app-full-name" className={labelClass}>
                    Full Name (as on certificate){" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="app-full-name"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="app-email" className={labelClass}>
                    Email Address <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="app-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  {emailSuggestion ? (
                    <p className="mt-1.5 text-xs text-[var(--accent-ink)]">
                      Did you mean{" "}
                      <button
                        type="button"
                        onClick={() => setEmail(emailSuggestion)}
                        className="cursor-pointer font-semibold underline underline-offset-2"
                      >
                        {emailSuggestion}
                      </button>
                      ?
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-[var(--text-subtle)]">
                      Check for typos: gamil.com → gmail.com
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-phone" className={labelClass}>
                    Contact Number (without country code){" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="app-phone"
                    name="phone"
                    type="tel"
                    required
                    minLength={7}
                    maxLength={20}
                    autoComplete="tel-national"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your contact number"
                    className={inputClass}
                  />
                </div>

                <div>
                  <span className={labelClass}>
                    Gender{" "}
                    <span className="font-normal text-[var(--text-subtle)]">(optional)</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {GENDER_OPTIONS.map((option) => {
                      const active = gender === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setGender((prev) => (prev === option ? "" : option))
                          }
                          className={toggleBtnClass(active)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="app-country" className={labelClass}>
                    Country <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <select
                    id="app-country"
                    name="country"
                    required
                    autoComplete="country-name"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select your country</option>
                    {COUNTRY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>
            </Reveal>

            {/* 2. Academic Details */}
            <Reveal>
              <section
                id="section-academic"
                className="card-elevation scroll-mt-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
              <div className="flex items-start gap-3 border-b border-[var(--border-divider)] pb-5">
                <span className="font-mono-index mt-0.5 text-sm font-bold text-[var(--accent-ink)]">
                  2
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold !tracking-[0.02em] ![word-spacing:0.1em] text-[var(--text-primary)] sm:text-xl">
                    Academic Details
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    Your education background
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <span className={labelClass}>
                    Right now I am <span className="text-[var(--accent-ink)]">*</span>
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {CURRENT_STATUS_OPTIONS.map((option) => {
                      const active = currentStatus === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCurrentStatus(option)}
                          className={toggleBtnClass(active)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="app-qualification" className={labelClass}>
                    Highest Academic Qualification{" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <select
                    id="app-qualification"
                    name="qualification"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select your qualification</option>
                    {QUALIFICATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="app-college" className={labelClass}>
                    College / University{" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <input
                    id="app-college"
                    name="college"
                    type="text"
                    required
                    minLength={2}
                    maxLength={160}
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Enter your college or university name"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>
            </Reveal>

            {/* 3. Internship Preferences */}
            <Reveal>
              <section
                id="section-preferences"
                className="card-elevation scroll-mt-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
              <div className="flex items-start gap-3 border-b border-[var(--border-divider)] pb-5">
                <span className="font-mono-index mt-0.5 text-sm font-bold text-[var(--accent-ink)]">
                  3
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold !tracking-[0.02em] ![word-spacing:0.1em] text-[var(--text-primary)] sm:text-xl">
                    Internship Preferences
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    What you&apos;re looking for
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="app-domain" className={labelClass}>
                    Preferred Internship Domain{" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <select
                    id="app-domain"
                    name="domain"
                    required
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select your domain</option>
                    {CAREER_DOMAINS.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className={labelClass}>
                    Your Skill Level{" "}
                    <span className="font-normal text-[var(--text-subtle)]">(optional)</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {SKILL_LEVEL_OPTIONS.map((option) => {
                      const active = skillLevel === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setSkillLevel((prev) =>
                              prev === option ? "" : option
                            )
                          }
                          className={toggleBtnClass(active)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="app-duration" className={labelClass}>
                    Internship Duration{" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <select
                    id="app-duration"
                    name="duration"
                    required
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select duration</option>
                    {INTERNSHIP_DURATIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className={labelClass}>
                    Interested in Full-time Opportunities?{" "}
                    <span className="font-normal text-[var(--text-subtle)]">(optional)</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(["Yes", "No"] as const).map((option) => {
                      const active = openToFullTime === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setOpenToFullTime((prev) =>
                              prev === option ? "" : option
                            )
                          }
                          className={toggleBtnClass(active)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
            </Reveal>

            {/* 4. Documents & Portfolio */}
            <Reveal>
              <section
                id="section-documents"
                className="card-elevation scroll-mt-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
              <div className="flex items-start gap-3 border-b border-[var(--border-divider)] pb-5">
                <span className="font-mono-index mt-0.5 text-sm font-bold text-[var(--accent-ink)]">
                  4
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold !tracking-[0.02em] ![word-spacing:0.1em] text-[var(--text-primary)] sm:text-xl">
                    Documents &amp; Portfolio
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    Show us your work
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="app-portfolio" className={labelClass}>
                    Portfolio / GitHub / LinkedIn Link{" "}
                    <span className="font-normal text-[var(--text-subtle)]">(optional)</span>
                  </label>
                  <input
                    id="app-portfolio"
                    name="portfolioLink"
                    type="url"
                    maxLength={300}
                    value={portfolioLink}
                    onChange={(e) => setPortfolioLink(e.target.value)}
                    placeholder="https://github.com/yourusername"
                    className={inputClass}
                  />
                  <p className="mt-1.5 text-[11px] text-[var(--text-subtle)]">
                    Share any link to your work or profile, if you have one.
                  </p>
                </div>

                <div>
                  <label htmlFor="app-resume" className={labelClass}>
                    Upload Resume <span className="text-[var(--accent-ink)]">*</span>
                  </label>

                  <input
                    ref={fileInputRef}
                    id="app-resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={(e) => handleSelectedFile(e.target.files?.[0])}
                    className="sr-only"
                  />

                  {resumeFile ? (
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--accent-ring)] bg-[var(--surface-input)] px-4 py-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-ring)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
                            <path
                              d="M6 2.5h5.5L15 6v11.5H6a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 6 2.5Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinejoin="round"
                            />
                            <path d="M11 2.5V6.5h4" stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                            {resumeFile.name}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {formatBytes(resumeFile.size)} · Ready to upload
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveResume}
                        className="pressable shrink-0 cursor-pointer rounded-lg border border-[var(--border-medium)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-red-500/60 hover:text-red-500"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragLeave={() => setDragActive(false)}
                      onDrop={handleDrop}
                      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-9 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] ${
                        dragActive
                          ? "border-[var(--accent-ink)] bg-[var(--accent-soft)]"
                          : resumeError
                            ? "border-[var(--error-border)] bg-[var(--error-bg)]"
                            : "border-[var(--border-strong)] bg-[var(--surface-input)] hover:border-[var(--accent-ring)]"
                      }`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--surface-card)] text-[var(--accent-ink)]">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
                          <path
                            d="M12 16V7m0 0-3.5 3.5M12 7l3.5 3.5M5 17.5A3.5 3.5 0 0 1 6.2 11a5.5 5.5 0 0 1 10.6-1.5A4 4 0 0 1 19 17.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                        Drag &amp; drop your resume here
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        or <span className="text-[var(--accent-ink)] underline underline-offset-2">click to browse</span>
                      </p>
                      <p className="mt-2 font-mono-index !text-[10px] text-[var(--text-subtle)]">
                        PDF or DOCX · MAX 4 MB
                      </p>
                    </div>
                  )}

                  {resumeError && (
                    <p role="alert" className="mt-2 text-xs text-[var(--error-text)]">
                      {resumeError}
                    </p>
                  )}
                </div>
              </div>
            </section>
            </Reveal>

            {/* 5. Additional Information */}
            <Reveal>
              <section
                id="section-additional"
                className="card-elevation scroll-mt-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
              <div className="flex items-start gap-3 border-b border-[var(--border-divider)] pb-5">
                <span className="font-mono-index mt-0.5 text-sm font-bold text-[var(--accent-ink)]">
                  5
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold !tracking-[0.02em] ![word-spacing:0.1em] text-[var(--text-primary)] sm:text-xl">
                    Additional Information
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    A few final touches
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="app-heard-from" className={labelClass}>
                    How did you hear about us?{" "}
                    <span className="text-[var(--accent-ink)]">*</span>
                  </label>
                  <select
                    id="app-heard-from"
                    name="heardFrom"
                    required
                    value={heardFrom}
                    onChange={(e) => setHeardFrom(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select source</option>
                    {HEARD_FROM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className={labelClass}>
                    Social Media Connections{" "}
                    <span className="font-normal text-[var(--text-subtle)]">(optional)</span>
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          key: "LinkedIn" as const,
                          title: "Connected on LinkedIn?",
                          sub: "Follow Kibozera on LinkedIn for updates!",
                          icon: <LinkedInIcon className="h-4 w-4 text-[var(--accent-ink)]" />,
                        },
                        {
                          key: "Instagram" as const,
                          title: "Connected on Instagram?",
                          sub: "Follow Kibozera on Instagram for updates!",
                          icon: <InstagramIcon className="h-4 w-4 text-[var(--accent-ink)]" />,
                        },
                      ] as const
                    ).map((social) => {
                      const active = socialConnection === social.key;
                      return (
                        <button
                          key={social.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setSocialConnection((prev) =>
                              prev === social.key ? "" : social.key
                            )
                          }
                          className={`pressable flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] ${
                            active
                              ? "border-[var(--accent-ring)] bg-[var(--accent-soft)]"
                              : "border-[var(--border-medium)] bg-[var(--surface-input)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active ? "border-[var(--accent-ink)]" : "border-[var(--border-strong)]"
                            }`}
                          >
                            {active && (
                              <span className="h-2 w-2 rounded-full bg-[var(--accent-ink)]" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                              {social.icon}
                              <span>{social.title}</span>
                            </div>
                            <p className="mt-1 text-xs text-[var(--text-muted)]">
                              {social.sub}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="app-questions" className={labelClass}>
                    Any question for us?{" "}
                    <span className="font-normal text-[var(--text-subtle)]">(optional)</span>
                  </label>
                  <textarea
                    id="app-questions"
                    name="questions"
                    rows={3}
                    maxLength={1500}
                    value={questions}
                    onChange={(e) => setQuestions(e.target.value)}
                    placeholder="Write a short question (optional)"
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </div>
            </section>
            </Reveal>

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
                className="rounded-xl border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-3 text-xs text-[var(--error-text)] sm:text-sm"
              >
                {status.message}
              </div>
            )}

            {/* End-of-Form Submit Action */}
            <Reveal className="flex flex-col items-center gap-3 pt-4 text-center">
              <button
                type="submit"
                disabled={!isFormComplete || status.type === "loading"}
                className="pressable group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-8 py-3 text-sm font-semibold text-[var(--accent-on-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_16px_34px_-14px_rgba(67,87,0,0.3)] hover:bg-[var(--accent-fill-hover)] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] sm:w-auto sm:text-base"
              >
                <span>
                  {status.type === "loading"
                    ? "Submitting..."
                    : "Submit Application"}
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
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </Reveal>
          </form>

          {/* Bottom contact & social links (dockless, replaces floating rail on this page) */}
          <Reveal variant="fade" delayMs={80}>
            <nav
              aria-label="Connect with us"
              className="mt-14 flex flex-col items-center gap-4 text-center"
            >
            <p className="font-mono-index !text-[11px] text-[var(--text-muted)]">
              Connect With Us
            </p>
            <div className="flex items-center justify-center gap-4">
              {(
                [
                  {
                    label: "Instagram",
                    href: BRAND.instagram,
                    external: true,
                    icon: <InstagramIcon className="h-5 w-5" />,
                  },
                  {
                    label: "LinkedIn",
                    href: BRAND.linkedin,
                    external: true,
                    icon: <LinkedInIcon className="h-5 w-5" />,
                  },
                  {
                    label: `Call ${BRAND.phoneDisplay}`,
                    href: BRAND.phoneHref,
                    external: false,
                    icon: <PhoneIcon className="h-5 w-5" />,
                  },
                  {
                    label: `Email ${BRAND.email}`,
                    href: BRAND.emailHref,
                    external: false,
                    icon: <MailIcon className="h-5 w-5" />,
                  },
                ] as const
              ).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="pressable flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            </nav>
          </Reveal>
        </div>
      </div>
    );
}
