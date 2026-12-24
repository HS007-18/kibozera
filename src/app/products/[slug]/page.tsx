import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/ui/Reveal";
import { BRAND, PRODUCTS, SITE_URL } from "@/data/site";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.id === slug);
  if (!product) return {};
  return {
    title: `${product.name} | Kibozera`,
    description: product.description,
    alternates: { canonical: `${SITE_URL}/products/${product.id}` },
    openGraph: {
      title: `${product.name} | Kibozera`,
      description: product.description,
      images: [{ url: `${SITE_URL}${product.images[0].src}` }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.id === slug);
  if (!product) notFound();

  const others = PRODUCTS.filter((item) => item.id !== product.id);

  return (
    <article className="bg-[var(--surface-canvas)] pt-28 pb-20 text-[var(--text-primary)] sm:pt-32 md:pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <Link
          href="/#products"
          className="pressable inline-flex min-h-[40px] items-center rounded-full border border-[var(--border-medium)] bg-[var(--surface-card)] px-4 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)]"
        >
          ← All Products
        </Link>

        <Reveal>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            {product.tag}
          </p>
          <h1 className="font-heading mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-[1.75] text-[var(--text-secondary)] sm:text-base">
            {product.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/?project=${encodeURIComponent(product.demoProjectType)}#contact`}
              className="btn-primary inline-flex min-h-[48px] items-center justify-center rounded-xl px-6 text-sm font-semibold sm:text-base"
            >
              Contact for more details
            </Link>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--border-strong)] px-6 text-sm font-semibold transition-colors hover:border-[var(--accent-ring)] sm:text-base"
            >
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <figure className="mt-12 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-2xl">
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              width={1344}
              height={756}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-auto w-full"
              priority
            />
            <figcaption className="px-4 py-3 text-sm text-[var(--text-secondary)]">
              {product.images[0].label}
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold">What it does</h2>
            <ul className="mt-6 space-y-4">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-[1.65] text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 bg-[var(--accent-ink)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-[1.7] text-[var(--text-muted)]">
              Customizable to match your workflows, branding, role
              permissions and approval rules. Built and supported from
              Tiruppur, Tamil Nadu.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {product.images.slice(1).map((image, idx) => (
              <Reveal key={image.src} delayMs={idx * 80}>
                <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1344}
                    height={756}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="px-4 py-3 text-sm font-medium">
                    {image.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <h2 className="font-heading mt-20 text-2xl font-bold">
            More from Kibozera
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-colors hover:border-[var(--accent-ring)]"
              >
                <Image
                  src={item.images[0].src}
                  alt={item.images[0].alt}
                  width={1344}
                  height={756}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="h-auto w-full"
                />
                <span className="block px-4 py-3 text-sm font-semibold group-hover:text-[var(--accent-ink)]">
                  {item.name} →
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
