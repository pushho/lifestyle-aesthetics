"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { getWhatsAppHref } from "@/app/lib/contact";
import type { Service } from "@/app/lib/services";
import { Reveal } from "../Reveal";

/**
 * FAQ accordion with smooth height animation (grid-rows trick) and a
 * "still have questions" card that links to WhatsApp.
 */
export function ServiceFaq({ service }: { service: Service }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      className="bg-[linear-gradient(180deg,#ffffff_0%,#fff5fa_52%,#ffffff_100%)] py-10 sm:py-16 lg:py-20"
      style={{ "--svc-accent": service.accent } as CSSProperties}
    >
      <div className="mx-auto grid max-w-430 gap-7 px-5 sm:gap-12 sm:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:px-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-(--svc-accent) uppercase sm:text-[11px] sm:tracking-[0.22em]">
              FAQ
              <span
                aria-hidden="true"
                className="hidden h-px w-12 bg-(--svc-accent)/50 sm:block"
              />
            </p>
            <h2 className="mt-2.5 font-display text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.015em] text-foreground sm:mt-4 sm:text-[clamp(1.9rem,3.2vw,2.9rem)]">
              Questions,{" "}
              <span className="font-medium italic text-(--svc-accent)">
                answered.
              </span>
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-snug text-secondary sm:mt-4 sm:text-[15px] sm:leading-relaxed">
              The essentials about our {service.name.toLowerCase()} offering.
              For anything more specific to your clinic, we&apos;re one message
              away.
            </p>

            <div className="mt-5 rounded-xl border border-border bg-white p-4 shadow-(--shadow-card) sm:mt-8 sm:rounded-2xl sm:p-6">
              <p className="text-[14px] font-semibold text-foreground sm:text-[15px]">
                Still have questions?
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">
                We&apos;re here to provide clarity and assist with anything
                about {service.name.toLowerCase()}.
              </p>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-(--color-button-primary) px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-(--color-button-primary-hover) sm:mt-4 sm:px-5"
              >
                Ask on WhatsApp
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ul className="list-none border-t border-border">
            {service.faqs.map((faq, i) => {
              const open = i === openIndex;
              return (
                <li key={faq.question} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className="group flex w-full items-center justify-between gap-3 py-3.5 text-left sm:gap-4 sm:py-5"
                  >
                    <span
                      className={`text-[14.5px] font-semibold transition-colors sm:text-[15.5px] ${
                        open
                          ? "text-foreground"
                          : "text-foreground/80 group-hover:text-foreground"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[15px] transition-all duration-300 ${
                        open
                          ? "rotate-45 border-transparent text-white"
                          : "border-border text-secondary group-hover:border-primary/40"
                      }`}
                      style={open ? { background: "var(--svc-accent)" } : undefined}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pr-8 pb-4 text-[13.5px] leading-snug text-secondary sm:pr-10 sm:pb-6 sm:text-[14px] sm:leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
