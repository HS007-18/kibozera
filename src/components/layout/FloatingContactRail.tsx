"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BRAND } from "@/data/site";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/ContactIcons";

export default function FloatingContactRail() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const isHiddenRoute =
    pathname === "/contact" || (pathname?.startsWith("/careers") ?? false);

  useEffect(() => {
    if (isHiddenRoute) return;

    const computeVisibility = () => {
      const vh = window.innerHeight || 800;
      const heroEl = document.querySelector<HTMLElement>(
        'section[aria-label="Overview"]'
      );
      const contactEl = document.getElementById("contact");
      const footerEl = document.querySelector<HTMLElement>("footer");

      // Hide while on the Hero ("home") or Contact / Footer sections
      const inHero = heroEl
        ? heroEl.getBoundingClientRect().bottom > vh * 0.42
        : false;
      const inContact = contactEl
        ? contactEl.getBoundingClientRect().top < vh * 0.78
        : false;
      const inFooter = footerEl
        ? footerEl.getBoundingClientRect().top < vh * 0.92
        : false;

      setVisible(!inHero && !inContact && !inFooter);
    };

    const rafId = window.requestAnimationFrame(computeVisibility);
    const observer = new IntersectionObserver(computeVisibility, {
      threshold: [0, 0.15, 0.45, 0.75],
    });

    const targets = document.querySelectorAll(
      'section[aria-label="Overview"], #contact, footer'
    );
    targets.forEach((el) => observer.observe(el));

    window.addEventListener("scroll", computeVisibility, { passive: true });
    window.addEventListener("resize", computeVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", computeVisibility);
      window.removeEventListener("resize", computeVisibility);
    };
  }, [isHiddenRoute]);

  if (isHiddenRoute) {
    return null;
  }

  const items = [
    {
      label: "Chat on WhatsApp",
      href: BRAND.whatsappHref,
      external: true,
      icon: <WhatsAppIcon className="h-4 w-4" />,
    },
    {
      label: "Instagram",
      href: BRAND.instagram,
      external: true,
      icon: <InstagramIcon className="h-4 w-4" />,
    },
    {
      label: "Facebook",
      href: BRAND.facebook,
      external: true,
      icon: <FacebookIcon className="h-4 w-4" />,
    },
    {
      label: "YouTube",
      href: BRAND.youtube,
      external: true,
      icon: <YouTubeIcon className="h-4 w-4" />,
    },
    {
      label: "LinkedIn",
      href: BRAND.linkedin,
      external: true,
      icon: <LinkedInIcon className="h-4 w-4" />,
    },
    {
      label: `Call ${BRAND.phoneDisplay}`,
      href: BRAND.phoneHref,
      external: false,
      icon: <PhoneIcon className="h-4 w-4" />,
    },
    {
      label: `Email ${BRAND.email}`,
      href: BRAND.emailHref,
      external: false,
      icon: <MailIcon className="h-4 w-4" />,
    },
  ] as const;

  return (
    <aside
      aria-label="Quick contact channels"
      aria-hidden={!visible}
      className={`fixed right-3 bottom-3.5 z-40 transition-[opacity,transform] duration-200 ease-[var(--ease-out)] xl:top-1/2 xl:right-3.5 xl:bottom-auto xl:-translate-y-1/2 ${
        visible
          ? "translate-x-0 opacity-100"
          : "pointer-events-none translate-x-4 opacity-0"
      }`}
    >
      <nav
        aria-label="Floating social and contact links"
        className="flex flex-row items-center gap-0.5 rounded-2xl border border-[var(--border-medium)] bg-[var(--surface-rail)] p-1 shadow-[var(--shadow-nav)] backdrop-blur-xl xl:flex-col xl:gap-1 xl:p-1.5"
      >
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            tabIndex={visible ? 0 : -1}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="pressable group relative flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--accent-fill)] hover:text-[var(--accent-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] xl:h-10 xl:w-10"
          >
            {item.icon}
          </a>
        ))}
      </nav>
    </aside>
  );
}
