"use client";

import type { CSSProperties, PointerEvent } from "react";
import type { Service } from "@/app/lib/services";
import { Reveal } from "../Reveal";
import { ServiceIcon } from "./ServiceIcon";

/**
 * "What this service covers" - a grid of capability cards. Each card has a
 * cursor-tracking radial spotlight in the service accent colour, a ghost
 * index number, and a tilting icon tile.
 */
export function CapabilitiesGrid({ service }: { service: Service }) {
  const onCardMove = (event: PointerEvent<HTMLLIElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--cx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--cy", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      className="bg-(--color-background) py-10 sm:py-16 lg:py-20"
      style={{ "--svc-accent": service.accent } as CSSProperties}
    >
      <div className="mx-auto max-w-430 px-5 sm:px-10 xl:px-16">
        <Reveal>
          <header className="max-w-2xl">
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-(--svc-accent) uppercase sm:text-[11px] sm:tracking-[0.22em]">
              Capabilities
              <span
                aria-hidden="true"
                className="hidden h-px w-12 bg-(--svc-accent)/50 sm:block"
              />
            </p>
            <h2 className="mt-2.5 font-display text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.015em] text-foreground sm:mt-4 sm:text-[clamp(1.9rem,3.2vw,2.9rem)]">
              What this service{" "}
              <span className="font-medium italic text-(--svc-accent)">
                covers.
              </span>
            </h2>
            <p className="mt-3 text-[14px] leading-snug text-secondary sm:mt-4 sm:text-base sm:leading-relaxed">
              {service.capabilitiesIntro}
            </p>
          </header>
        </Reveal>

        <ul className="-mx-5 mt-6 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {service.capabilities.map((capability, i) => (
            <Reveal
              key={capability.title}
              delay={(i % 3) * 90}
              className="w-[15.5rem] shrink-0 snap-start sm:w-auto"
            >
              <li
                onPointerMove={onCardMove}
                className="group relative h-full overflow-hidden rounded-[1.25rem] border border-border bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-(--shadow-hover) sm:rounded-2xl sm:p-7"
              >
                {/* Cursor spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(340px circle at var(--cx, 50%) var(--cy, 50%), color-mix(in srgb, var(--svc-accent) 13%, transparent), transparent 68%)",
                  }}
                />

                <div className="relative">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-lg transition-transform duration-300 group-hover:-rotate-8 group-hover:scale-105 sm:h-11 sm:w-11 sm:rounded-xl"
                    style={{
                      background:
                        "color-mix(in srgb, var(--svc-accent) 10%, white)",
                      color: "var(--svc-accent)",
                    }}
                  >
                    <ServiceIcon name={capability.icon} />
                  </span>
                  <h3 className="mt-3 text-[15px] font-semibold text-foreground sm:mt-5 sm:text-[16.5px]">
                    {capability.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-4 text-[12.5px] leading-snug text-secondary sm:mt-2 sm:line-clamp-none sm:text-[13.5px] sm:leading-relaxed">
                    {capability.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
