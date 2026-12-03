import Image from "next/image";
import Link from "next/link";

export function WhoWeAre() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-(--color-background-white) py-10 sm:py-16 lg:py-16"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/neon-wave.svg"
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
      </div>
      <div
        className="pointer-events-none absolute top-1/4 right-0 h-72 w-72 translate-x-1/4 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-8 bottom-16 h-56 w-56 rounded-full bg-primary-light/80 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-430 items-center gap-7 px-5 sm:gap-12 sm:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16 xl:px-16">
        <div className="relative z-10 max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
            Who We Are
          </p>

          <h2 className="mt-2.5 font-display text-[1.7rem] leading-[1.12] font-semibold tracking-[-0.01em] text-foreground sm:mt-4 sm:text-[clamp(2rem,4.5vw,3.25rem)] sm:leading-[1.15]">
            Your Regional Partner for{" "}
            <span className="text-primary">Aesthetic Supply</span>
          </h2>

          <p className="mt-3 text-[14px] leading-relaxed text-secondary sm:mt-6 sm:text-base">
            Established in Dubai in December 2011, Lifestyle Aesthetics is a
            B2B distributor of professional medical-aesthetic products and
            devices. We represent eight international brands across injectables,
            clinical peels, and treatment technology in the UAE, Qatar, Bahrain,
            Oman, Egypt, and Kuwait.
          </p>

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-(--color-button-primary) px-4 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-(--color-button-primary-hover) hover:shadow-(--shadow-hover) sm:mt-8 sm:px-6 sm:py-3 sm:text-sm"
          >
            Partner With Us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="relative w-full sm:pb-24 lg:pr-2 xl:pr-6">
          <div className="relative overflow-hidden rounded-[1.25rem] bg-[#1a0f1c] sm:rounded-3xl">
            <Image
              src="/about/about_section.png"
              alt="Lifestyle Aesthetics catalogue of aesthetic devices and injectable products"
              width={1280}
              height={720}
              className="aspect-16/9 h-auto w-full object-cover object-[18%_center]"
              sizes="(max-width: 1024px) 100vw, 55vw"
              priority
            />
          </div>

          <aside className="relative z-10 mx-3 -mt-5 rounded-2xl border border-border/60 bg-(--color-background-white) p-4 shadow-(--shadow-card) sm:absolute sm:right-0 sm:-bottom-12 sm:mx-0 sm:mt-0 sm:w-[min(100%,270px)] sm:p-5">
            <div
              className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="text-white"
              >
                <path
                  d="M4 7.5h16v9H4v-9Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 7.5V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8V7.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M9 12h6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="text-[15px] font-semibold text-foreground sm:text-base">
              Built for Professional Buyers
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-secondary sm:text-[14px]">
              Clinics, dermatology centers, and healthcare businesses source
              products, devices, training, and ongoing technical support from
              one regional partner.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
