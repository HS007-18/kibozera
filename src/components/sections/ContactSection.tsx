import { BRAND, type ProjectType } from "@/data/site";
import ContactForm from "@/components/sections/ContactForm";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/ContactIcons";
import Reveal from "@/components/ui/Reveal";

interface ContactSectionProps {
  nonce?: string;
  initialProjectType?: ProjectType;
}

export default function ContactSection({
  nonce,
  initialProjectType,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="overflow-x-clip border-t border-[var(--border-divider)] bg-[var(--surface-band)] py-20 text-[var(--text-primary)] md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                id="contact-heading"
                className="font-heading text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl md:text-[34px]"
              >
                Tell us what you need built.
              </h2>
              <p className="mt-4 max-w-md text-base leading-[1.6] text-[var(--text-secondary)]">
                Share your goal and timeline. We review every brief directly and
                reply within one business day.
              </p>
            </Reveal>

            {/* Direct Contact Block */}
            <dl className="mt-10 space-y-5 border-t border-[var(--border-subtle)] pt-8 text-sm">
              <Reveal variant="left" delayMs={60} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--accent-ink)]"
                >
                  <MailIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-mono-index text-[var(--text-muted)]">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND.emailHref}
                      className="rounded font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-ink)]"
                    >
                      {BRAND.email}
                    </a>
                  </dd>
                </div>
              </Reveal>

              <Reveal variant="left" delayMs={130} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--accent-ink)]"
                >
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-mono-index text-[var(--text-muted)]">Phone</dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND.phoneHref}
                      className="rounded font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-ink)]"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </Reveal>

              <Reveal variant="left" delayMs={200} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--accent-ink)]"
                >
                  <LocationIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-mono-index text-[var(--text-muted)]">Location</dt>
                  <dd className="mt-1 font-medium text-[var(--text-primary)]">
                    {BRAND.locationFull}
                  </dd>
                </div>
              </Reveal>
            </dl>

            {/* Social Channels */}
            <Reveal delayMs={240} className="mt-8 border-t border-[var(--border-divider)] pt-6">
              <p className="font-mono-index text-[var(--text-muted)]">Connect</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Kibozera on WhatsApp"
                  className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kibozera on Instagram"
                  className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Instagram</span>
                </a>

                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kibozera on LinkedIn"
                  className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer" aria-label="Kibozera on Facebook" className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)]"><FacebookIcon className="h-4 w-4" /><span>Facebook</span></a>
                <a href={BRAND.youtube} target="_blank" rel="noopener noreferrer" aria-label="Kibozera on YouTube" className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)]"><YouTubeIcon className="h-4 w-4" /><span>YouTube</span></a>
              </div>
            </Reveal>
          </div>

          {/* Right Column */}
          <Reveal variant="right" delayMs={100} className="lg:col-span-7">
            <ContactForm
              nonce={nonce}
              initialProjectType={initialProjectType}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
