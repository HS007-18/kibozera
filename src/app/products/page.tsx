import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { PRODUCTS, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Products | Kibozera",
  description:
    "Kibozera products for colleges, hospitals and growing teams: Question Paper Generator, HR, Hospital Management, Outpass, Directory and ERP systems.",
  alternates: { canonical: `${SITE_URL}/products` },
};

export default function ProductsPage() {
  return (
    <article className="bg-[var(--surface-canvas)] pt-28 pb-20 text-[var(--text-primary)] sm:pt-32 md:pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Kibozera Products
          </p>
          <h1 className="font-heading mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Software for real operations.
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-[1.75] text-[var(--text-secondary)] sm:text-base">
            Dedicated platforms for academic, healthcare and enterprise
            operations — built in Tiruppur, customizable to your workflows.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, idx) => (
            <Reveal key={product.id} delayMs={(idx % 3) * 80}>
              <Link
                href={`/products/${product.id}`}
                className="group block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-colors hover:border-[var(--accent-ring)]"
              >
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  width={1344}
                  height={756}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="h-auto w-full"
                />
                <span className="block px-5 py-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                    {product.tag}
                  </span>
                  <span className="font-heading mt-1 block text-lg font-bold group-hover:text-[var(--accent-ink)]">
                    {product.name}
                  </span>
                  <span className="mt-2 block text-sm leading-[1.6] text-[var(--text-secondary)]">
                    {product.highlights[0]}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}
