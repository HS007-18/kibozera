"use client";

import { PRODUCTS } from "@/data/site";
import { selectProjectAndScroll } from "@/lib/projectSelect";
import ProductPreviewFrame from "@/components/ui/ProductPreviewFrame";
import Reveal from "@/components/ui/Reveal";

export default function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-t border-[var(--border-divider)] bg-[var(--surface-canvas)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <h2
            id="products-heading"
            className="font-heading max-w-2xl text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl md:text-[34px]"
          >
            Our Products.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-[1.6] text-[var(--text-secondary)]">
            Beyond custom client builds, we offer dedicated software platforms
            engineered for real academic, healthcare, and enterprise operations.
          </p>
        </Reveal>

        <div className="mt-14 space-y-16 md:space-y-24">
          {PRODUCTS.map((product, idx) => {
            const visualFirstOnDesktop = idx % 2 === 0;

            return (
              <Reveal key={product.id} delayMs={60}>
                <article className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
                  {/* Visual Column — Scrollable 4-image diagonal stacked card deck */}
                  <div
                    className={
                      visualFirstOnDesktop
                        ? "w-full min-w-0 lg:order-1"
                        : "w-full min-w-0 lg:order-2"
                    }
                  >
                    <ProductPreviewFrame
                      images={product.images}
                      imageAlt={product.imageAlt}
                      productName={product.name}
                      priorityFirst={idx === 0}
                      align={visualFirstOnDesktop ? "left" : "right"}
                    />
                  </div>

                  {/* Copy Column */}
                  <div
                    className={
                      visualFirstOnDesktop
                        ? "w-full min-w-0 lg:order-2"
                        : "w-full min-w-0 lg:order-1"
                    }
                  >
                    <h3 className="font-heading text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-[28px]">
                      {product.name}
                    </h3>

                    <p className="mt-4 text-base leading-[1.6] text-[var(--text-secondary)]">
                      {product.descriptionHighlight &&
                      product.description.includes(product.descriptionHighlight) ? (
                        <>
                          {product.description.split(product.descriptionHighlight)[0]}
                          <span className="marker-highlight">
                            {product.descriptionHighlight}
                          </span>
                          {product.description.split(product.descriptionHighlight)[1]}
                        </>
                      ) : (
                        product.description
                      )}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[var(--border-divider)] pt-5 text-sm text-[var(--text-secondary)]">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-ink)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          selectProjectAndScroll(product.demoProjectType);
                        }}
                        className="pressable group inline-flex items-center gap-2 rounded-full border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-[var(--accent-fill-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)]"
                      >
                        <span>Get More Details</span>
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
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
