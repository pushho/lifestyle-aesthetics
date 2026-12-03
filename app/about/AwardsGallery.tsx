"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "../components/Reveal";

export type AwardItem = {
  id: string;
  year: string;
  title: string;
  organization: string;
  detail: string;
  location: string;
  image: string;
  width: number;
  height: number;
  darkBackdrop?: boolean;
};

export function AwardsGallery({ awards }: { awards: AwardItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeAward = activeIndex !== null ? awards[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % awards.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + awards.length) % awards.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, awards.length]);

  return (
    <>
      <ul className="-mx-5 mt-6 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
        {awards.map((award, index) => (
          <li
            key={award.id}
            className="w-[16.5rem] shrink-0 snap-start sm:w-auto"
          >
            <Reveal delay={(index % 4) * 90} className="h-full">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Inspect ${award.title} (${award.year})`}
                className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-(--color-border-accent)/60 bg-white text-left shadow-(--shadow-card) transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-(--shadow-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:rounded-[1.5rem]"
              >
                {/* Certificate / Trophy stage */}
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-b border-border/60 ${
                    award.darkBackdrop
                      ? "bg-[#121014]"
                      : "bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#faf4f7_100%)]"
                  }`}
                >
                  <Image
                    src={award.image}
                    alt={`${award.title} — ${award.organization} (${award.year})`}
                    fill
                    sizes="(max-width: 640px) 66vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-105 sm:p-4"
                  />

                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-(--color-border-accent)/80 bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-dark shadow-xs backdrop-blur-xs sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {award.year}
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 shadow-sm ring-1 ring-border transition-all duration-300 group-hover:opacity-100 group-hover:text-primary sm:right-3 sm:bottom-3 sm:h-8 sm:w-8"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M9 21H3v-6" />
                      <path d="m21 3-7 7" />
                      <path d="m3 21 7-7" />
                    </svg>
                  </span>
                </div>

                {/* Copy */}
                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-primary uppercase sm:text-[11px] sm:tracking-[0.16em]">
                      {award.organization}
                    </p>
                    <h3 className="mt-1 font-display text-[1.02rem] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary-dark sm:mt-1.5 sm:text-[1.15rem]">
                      {award.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-snug text-secondary sm:mt-2 sm:line-clamp-none sm:text-[13px] sm:leading-relaxed">
                      {award.detail}
                    </p>
                  </div>

                  <p className="mt-3 flex items-center justify-between border-t border-border/60 pt-2.5 text-[11px] font-medium text-muted sm:mt-4 sm:pt-3 sm:text-[11.5px]">
                    <span>{award.location}</span>
                    <span className="font-semibold text-primary opacity-80 transition-opacity group-hover:opacity-100">
                      View →
                    </span>
                  </p>
                </div>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Lightbox Modal */}
      {activeAward && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAward.title}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-white/15 bg-white shadow-2xl sm:overflow-hidden sm:rounded-3xl lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-foreground shadow-md ring-1 ring-border transition-colors hover:bg-primary hover:text-white sm:top-3.5 sm:right-3.5 sm:h-9 sm:w-9"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Large certificate/award image */}
            <div
              className={`relative flex min-h-[220px] items-center justify-center sm:min-h-[420px] lg:min-h-[500px] ${
                activeAward.darkBackdrop
                  ? "bg-[#121014]"
                  : "bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f7eff3_100%)]"
              }`}
            >
              <Image
                src={activeAward.image}
                alt={`${activeAward.title} — ${activeAward.organization} (${activeAward.year})`}
                fill
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-contain p-4 sm:p-8"
              />
            </div>

            {/* Metadata & navigation */}
            <div className="flex flex-col justify-between bg-white p-4 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-(--color-border-accent) bg-primary-light px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark sm:px-3 sm:py-1 sm:text-[11.5px]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  {activeAward.year}
                </span>

                <p className="mt-3 text-[10px] font-semibold tracking-[0.16em] text-primary uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.18em]">
                  {activeAward.organization}
                </p>
                <h3 className="mt-1.5 font-display text-[1.35rem] leading-tight font-semibold text-foreground sm:mt-2 sm:text-2xl">
                  {activeAward.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-snug text-secondary sm:mt-3 sm:text-[14px] sm:leading-relaxed">
                  {activeAward.detail}
                </p>

                <div className="mt-3.5 rounded-xl border border-border bg-(--color-background-soft)/60 px-3.5 py-2.5 text-[12px] text-secondary sm:mt-5 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-[12.5px]">
                  <span className="font-semibold text-foreground">
                    Presented in:{" "}
                  </span>
                  {activeAward.location}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 sm:mt-6 sm:pt-4">
                <span className="text-[12px] font-medium text-muted">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(awards.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + awards.length) % awards.length,
                      )
                    }
                    aria-label="Previous award"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary-light hover:text-primary-dark"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % awards.length)
                    }
                    aria-label="Next award"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary-light hover:text-primary-dark"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
