import { BRAND, type ProjectType } from "@/data/site";
import ContactForm from "@/components/sections/ContactForm";
import {
  InstagramIcon,
  LinkedInIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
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
      className="border-t border-white/10 bg-[#121212] py-20 text-white md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl md:text-[34px]"
            >
              Tell us what you need built.
            </h2>
            <p className="mt-4 max-w-md text-base leading-[1.6] text-[#C4C4C4]">
              Share your goal and timeline. We review every brief directly and
              reply within one business day.
            </p>

            {/* Direct Contact Block */}
            <dl className="mt-10 space-y-5 border-t border-white/12 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#161616] text-[#DAFF01]"
                >
                  <MailIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-mono-index text-[#93948E]">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND.emailHref}
                      className="rounded font-medium text-white transition-colors hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DAFF01]"
                    >
                      {BRAND.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#161616] text-[#DAFF01]"
                >
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-mono-index text-[#93948E]">Phone</dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND.phoneHref}
                      className="rounded font-medium text-white transition-colors hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DAFF01]"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#161616] text-[#DAFF01]"
                >
                  <LocationIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-mono-index text-[#93948E]">Location</dt>
                  <dd className="mt-1 font-medium text-white">
                    {BRAND.locationFull}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Channels */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono-index text-[#93948E]">Connect</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kibozera on Instagram"
                  className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/14 bg-[#161616] px-3.5 py-2 text-xs font-medium text-[#C4C4C4] transition-colors hover:border-[#DAFF01]/55 hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Instagram</span>
                </a>

                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kibozera on LinkedIn"
                  className="pressable inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/14 bg-[#161616] px-3.5 py-2 text-xs font-medium text-[#C4C4C4] transition-colors hover:border-[#DAFF01]/55 hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column */}
          <Reveal delayMs={80} className="lg:col-span-7">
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
