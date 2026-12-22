import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContactRail from "@/components/layout/FloatingContactRail";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { BRAND, SEO_KEYWORDS, SITE_URL } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const SITE_TITLE =
  "Kibozera — Software, Web Design, AI & Automations Company";
const SITE_DESCRIPTION =
  "Kibozera is a software, UI/UX web design, and AI & automations company in Tiruppur, India building full-stack platforms, operational portals, and private AI worldwide.";

export const viewport: Viewport = {
  themeColor: "#0C0C0C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Kibozera",
  },
  description: SITE_DESCRIPTION,
  keywords: [...SEO_KEYWORDS],
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name, url: SITE_URL }],
  creator: BRAND.name,
  publisher: BRAND.name,
  category: "Technology",
  classification: "Software Development, Web Design & AI Automation",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "x-default": SITE_URL,
      en: SITE_URL,
      "en-IN": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: BRAND.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kibozera — Software, Web Design, AI & Automations Company",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  verification: {
    google: "google2237a5bb1077df81",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Nachipalayam, Tiruppur, Tamil Nadu",
    "geo.position": "11.1085;77.3411",
    ICBM: "11.1085, 77.3411",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Reading x-nonce forces dynamic SSR so Next.js automatically applies the per-request CSP nonce to hydration scripts
  const headersList = await headers();
  const nonce = headersList.get("x-nonce") ?? undefined;

  const themeInitScript = `try{var t=localStorage.getItem("kibozera-theme");var v=t==="light"?"light":"dark";document.documentElement.dataset.theme=v;document.documentElement.style.colorScheme=v;}catch(e){document.documentElement.dataset.theme="dark";}`;

  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)] antialiased selection:bg-[#DAFF01] selection:text-[#0C0C0C]">
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <ThemeProvider>
          <ScrollProgress />
          <Header />
          <main className="flex-1">{children}</main>
          <FloatingContactRail />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
