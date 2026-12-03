import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ProductEnquiryCta } from "../components/products/ProductEnquiryCta";
import { ProductsCatalogue } from "./ProductsCatalogue";

export const metadata: Metadata = {
  title: "Products | Lifestyle Aesthetics",
  description:
    "Explore injectables, clinical peels, and aesthetic devices from Hyalure, Mitelier, Supernova, FineMEC, ShenB, Wontech, GTG, and Zimmer Aesthetics.",
};

function CatalogueFallback() {
  return (
    <div className="mt-5 sm:mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-9 w-24 shrink-0 animate-pulse rounded-full bg-border/60 sm:h-10 sm:w-28"
            />
          ))}
        </div>
        <div className="h-9 w-full animate-pulse rounded-full bg-border/60 sm:h-10 sm:w-72 lg:w-80" />
      </div>
      <div className="mt-6 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-xl border border-border/50 bg-(--color-background-white) sm:h-88 sm:rounded-2xl"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main>
      {/* Split Hero Banner */}
      <section className="relative overflow-hidden border-b border-border bg-(--color-background)">
        <div className="mx-auto grid max-w-430 lg:min-h-[420px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="relative z-10 flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-16 lg:py-14 xl:px-16">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-primary-dark uppercase sm:text-[11px] sm:tracking-[0.22em]">
                Our Product Portfolio
              </span>
              <span
                className="hidden h-px w-12 bg-primary-dark/35 sm:block"
                aria-hidden="true"
              />
            </div>

            <h1 className="mt-2.5 font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-foreground sm:mt-4 sm:text-[clamp(2.45rem,4.6vw,3.85rem)] sm:leading-[1.04]">
              Technology <br />
              meets{" "}
              <em className="font-semibold text-primary-dark italic">
                artistry.
              </em>
            </h1>

            <p className="mt-3 max-w-md text-[14px] leading-snug text-secondary sm:mt-5 sm:text-[15px] sm:leading-relaxed">
              A curated portfolio of professional injectables, chemical peels,
              and energy-based devices for modern aesthetic practices across
              the Middle East.
            </p>

            <div className="mt-5 sm:mt-7">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2 rounded-full border border-primary-dark/45 bg-(--color-background-white)/80 px-4 py-2.5 text-[13px] font-semibold text-primary-dark backdrop-blur-xs transition-all hover:border-primary-dark hover:bg-(--color-button-primary) hover:text-white sm:px-5"
              >
                Explore products
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right visual composition */}
          <div className="relative min-h-[200px] overflow-hidden sm:min-h-[340px] lg:min-h-full">
            <Image
              src="/products/products_hero.webp"
              alt="Modern aesthetic treatment clinic room"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-center"
            />
            {/* Soft left fade to blend seamlessly into the copy column */}
            <div
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-(--color-background-soft) via-[--color-background-soft]/25 to-transparent lg:bg-linear-to-r lg:from-(--color-background) lg:via-[--color-background-soft] lg:to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Catalogue Section */}
      <section
        id="catalogue"
        className="scroll-mt-6 bg-(--color-background) pt-10 pb-16 sm:pt-16 sm:pb-24"
      >
        <div className="mx-auto max-w-430 px-5 sm:px-10 xl:px-16">
          <header className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h2 className="font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.015em] text-foreground sm:text-[clamp(2rem,3.6vw,3rem)]">
                Discover our{" "}
                <em className="font-semibold text-primary-dark italic">
                  products
                </em>
              </h2>
              <span
                className="hidden h-px w-14 bg-primary-dark/35 sm:inline-block"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2.5 text-[14px] leading-snug text-secondary sm:mt-3 sm:text-[15px] sm:leading-relaxed">
              World-class aesthetic solutions from leading global
              manufacturers, including advanced injectables, clinical peels,
              and energy-based devices for comprehensive treatment offerings.
            </p>
          </header>

          <Suspense fallback={<CatalogueFallback />}>
            <ProductsCatalogue />
          </Suspense>
        </div>
      </section>

      <ProductEnquiryCta />
    </main>
  );
}
