import Link from "next/link";
import { HeroAmbience } from "./HeroAmbience";
import { HeroFrame } from "./HeroFrame";
import {
  HeroBrandTabs,
  HeroMachines,
  HeroPlate,
  HeroPlatformLabel,
  HeroSlideshowProvider,
} from "./HeroSlideshow";

export function Hero() {
  return (
    <section className="relative isolate h-[min(32rem,78svh)] overflow-hidden bg-[#2a2224] sm:h-[min(36rem,82svh)] lg:h-[83vh]">
      <HeroSlideshowProvider>
        <HeroPlate />

        <HeroFrame>
          <HeroAmbience layer="back" />
        </HeroFrame>
        <HeroMachines />

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(18,12,14,0.94)_0%,rgba(18,12,14,0.84)_36%,rgba(18,12,14,0.42)_62%,rgba(18,12,14,0.16)_100%)] lg:bg-[linear-gradient(105deg,rgba(28,22,24,0.88)_0%,rgba(28,22,24,0.72)_34%,rgba(28,22,24,0.38)_58%,rgba(28,22,24,0.12)_78%,rgba(28,22,24,0.05)_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_78%_48%,transparent_20%,rgba(28,22,24,0.35)_100%)]"
          aria-hidden="true"
        />
        {/* Softens the bottom edge so the image melts into its reflection below */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_bottom,transparent,rgba(255,252,253,0.16))]"
          aria-hidden="true"
        />

        <HeroFrame>
          <HeroAmbience layer="front" />
        </HeroFrame>
        <div className="hidden sm:contents">
          <HeroPlatformLabel />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-430 items-end px-5 pt-20 pb-5 sm:px-10 sm:pb-8 lg:items-center lg:px-10 lg:pt-16 lg:pb-10 xl:px-16">
          <div className="w-full max-w-xl @container lg:max-w-[46%]">
            <p className="animate-fade-up flex items-center gap-3 text-[10px] font-medium tracking-[0.18em] text-white/90 uppercase sm:text-[12px] sm:tracking-[0.28em]">
              Medical Aesthetics Distribution
              <span
                className="hidden h-px w-14 bg-white/55 sm:block"
                aria-hidden="true"
              />
            </p>

            <h1 className="animate-fade-up delay-1 font-display mt-2.5 text-[1.65rem] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-white sm:mt-5 sm:text-[clamp(2.15rem,8.5cqw,3.85rem)] sm:leading-[1.08]">
              Global Brands.
              <br />
              Advanced Solutions.
              <br />
              <span className="font-medium italic text-primary">
                For Aesthetic Professionals.
              </span>
            </h1>

            <p className="animate-fade-up delay-2 mt-2.5 max-w-md text-[13.5px] leading-snug text-white/85 sm:mt-5 sm:text-[16.5px] sm:leading-relaxed">
              Your trusted distribution partner for world-class aesthetic devices,
              injectables and professional skincare across the Middle East.
            </p>

            <div className="animate-fade-up delay-3 mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3.5">
              <Link
                href="/#solutions"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-hover sm:gap-2 sm:rounded-lg sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Explore Solutions
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/#brands"
                className="inline-flex items-center justify-center rounded-full border border-white/55 bg-transparent px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:rounded-lg sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Our Brands
              </Link>
            </div>

            <HeroBrandTabs className="animate-fade-up delay-4 mt-4 sm:mt-10" />
          </div>
        </div>
      </HeroSlideshowProvider>
    </section>
  );
}
