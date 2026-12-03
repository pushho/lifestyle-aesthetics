import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "@/app/components/icons";
import { CONTACT, OFFICES, getTelHref, getWhatsAppHref } from "@/app/lib/contact";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Lifestyle Aesthetics",
  description:
    "Contact the Lifestyle Aesthetics team in Dubai for product enquiries, clinic partnerships, and training support across the Middle East.",
};

const channels = [
  {
    title: "Call the Dubai office",
    value: CONTACT.phoneDisplay,
    href: getTelHref(),
    hint: "Speak with the team directly",
    external: false,
    icon: <PhoneIcon className="size-5" />,
  },
  {
    title: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    hint: "For product and partnership notes",
    external: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
        aria-hidden="true"
      >
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7 7.5 6L19.5 7" />
      </svg>
    ),
  },
  {
    title: "WhatsApp",
    value: "Message the team",
    href: getWhatsAppHref(),
    hint: "A quick way to start a conversation",
    external: true,
    icon: <WhatsAppIcon className="size-5" />,
  },
];

const topics = [
  {
    title: "Products",
    description:
      "Injectables, clinical peels, and devices - including availability, indications, and what fits your treatment menu.",
  },
  {
    title: "Partnerships",
    description:
      "Clinic supply, distribution, and long-term support for practices across the UAE and neighbouring markets.",
  },
  {
    title: "Training",
    description:
      "Onboarding, clinical education, and the practical support that follows a new device or protocol.",
  },
];

const locations = [
  { country: "UAE", city: "Dubai", headquarters: true },
  { country: "Qatar", city: "Doha", headquarters: false },
  { country: "Bahrain", city: "Manama", headquarters: false },
  { country: "Oman", city: "Muscat", headquarters: false },
  { country: "Egypt", city: "Cairo", headquarters: false },
  { country: "Kuwait", city: "Kuwait City", headquarters: false },
];

export default function ContactPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border bg-(--color-background)">
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-(--color-primary-light)/80 via-(--color-primary-light)/30 to-transparent lg:bg-linear-to-r lg:from-(--color-primary-light)/70 lg:via-transparent lg:to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-430 lg:min-h-[460px] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="relative z-10 flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-16 lg:py-14 xl:px-16">
            <p className="animate-fade-up text-[10px] font-semibold tracking-[0.18em] text-primary uppercase sm:text-[11px] sm:tracking-[0.22em]">
              Contact
            </p>
            <h1 className="animate-fade-up delay-1 mt-2.5 max-w-[12ch] font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-foreground sm:mt-3.5 sm:text-[clamp(2.5rem,4.8vw,4rem)] sm:leading-[1.02]">
              Let&apos;s talk about{" "}
              <em className="font-semibold text-primary italic">your practice.</em>
            </h1>
            <p className="animate-fade-up delay-2 mt-3 max-w-md text-[14px] leading-snug text-secondary sm:mt-5 sm:text-[15px] sm:leading-relaxed">
              Products, devices, training, or a clinic partnership. The Dubai
              team supports aesthetic practices across the UAE, Qatar, Bahrain,
              Oman, Egypt, and Kuwait.
            </p>
            <div className="animate-fade-up delay-3 mt-5 sm:mt-7">
              <Link
                href="#enquiry"
                className="inline-flex items-center gap-1.5 rounded-full bg-(--color-button-primary) px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-(--color-button-primary-hover) sm:px-5 sm:py-3 sm:text-[13.5px]"
              >
                Send an enquiry
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[200px] sm:min-h-[360px] lg:min-h-full">
            <Image
              src="/about/dubai-skyline.jpg"
              alt="Dubai skyline at dusk, home of the Lifestyle Aesthetics office"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[center_40%]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-(--color-background) via-transparent to-transparent lg:bg-linear-to-r lg:from-(--color-background) lg:via-(--color-background)/20 lg:to-transparent"
              aria-hidden="true"
            />
            <div className="absolute right-4 bottom-4 left-4 z-10 sm:right-auto sm:bottom-8 sm:left-8 sm:max-w-xs lg:left-10">
              <div className="rounded-xl border border-white/70 bg-white/88 p-3.5 shadow-(--shadow-card) backdrop-blur-md sm:rounded-2xl sm:p-5">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-primary uppercase sm:text-[11px] sm:tracking-[0.18em]">
                  Headquarters
                </p>
                <p className="mt-1 font-display text-[1.35rem] leading-none font-semibold text-foreground sm:mt-1.5 sm:text-[1.7rem]">
                  Dubai, UAE
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-secondary sm:mt-2 sm:text-[13px] sm:leading-relaxed">
                  Lifestyle Aesthetics Trading LLC<br />
                  Office 1914, 19th Floor, The Metropolis Tower,
                  Business Bay, Dubai, United Arab Emirates
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-secondary sm:mt-2 sm:text-[13px] sm:leading-relaxed">
                  Since 2011, supplying clinics across the Middle East.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        className="scroll-mt-6 bg-(--color-background) py-10 sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-430 items-start gap-6 px-5 sm:gap-8 sm:px-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.72fr)] lg:gap-10 xl:px-16">
          <ContactForm />

          <aside className="flex flex-col gap-3 lg:sticky lg:top-6">
            {channels.map((channel) => (
              <a
                key={channel.title}
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-start gap-3 rounded-xl border border-border bg-white p-3.5 shadow-(--shadow-card) transition-all hover:-translate-y-0.5 hover:border-border-accent hover:shadow-(--shadow-hover) sm:gap-4 sm:rounded-2xl sm:p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--color-primary-light) text-primary sm:size-11 sm:rounded-2xl">
                  {channel.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold tracking-wide text-muted uppercase sm:text-[12px]">
                    {channel.title}
                  </span>
                  <span className="mt-0.5 block text-[14px] font-semibold text-foreground group-hover:text-primary-dark sm:text-[15px]">
                    {channel.value}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-secondary sm:mt-1 sm:text-[13px] sm:leading-relaxed">
                    {channel.hint}
                  </span>
                </span>
              </a>
            ))}

            <div className="rounded-xl bg-[linear-gradient(145deg,#f472b0_0%,#e83684_46%,#b00862_100%)] p-4 text-white sm:rounded-2xl sm:p-6">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-white/80 uppercase sm:text-[11px] sm:tracking-[0.18em]">
                Who we work with
              </p>
              <p className="mt-1.5 font-display text-[1.35rem] leading-tight font-semibold sm:mt-2 sm:text-[1.65rem]">
                Built for licensed clinics.
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-white/90 sm:mt-2 sm:text-[13.5px] sm:leading-relaxed">
                Lifestyle Aesthetics supplies licensed aesthetic practices.
                Tell us about your clinic and we will point you to the right
                solution.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-(--color-background-white) py-10 sm:py-16">
        <div className="mx-auto max-w-430 px-5 sm:px-10 xl:px-16">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase sm:text-[11px] sm:tracking-[0.22em]">
            How we can help
          </p>
          <h2 className="mt-2.5 max-w-xl font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-foreground sm:mt-3 sm:text-[clamp(1.9rem,3.2vw,2.7rem)]">
            What clinics usually ask us about.
          </h2>
          <ul className="-mx-5 mt-5 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-8 sm:grid sm:gap-4 sm:overflow-visible sm:px-0 md:grid-cols-3 [&::-webkit-scrollbar]:hidden">
            {topics.map((topic) => (
              <li
                key={topic.title}
                className="w-[15.5rem] shrink-0 snap-start rounded-[1.25rem] border border-border bg-(--color-background) p-4 sm:w-auto sm:rounded-2xl sm:p-6"
              >
                <h3 className="font-display text-[1.2rem] leading-tight font-semibold text-foreground sm:text-[1.55rem]">
                  {topic.title}
                </h3>
                <p className="mt-2 text-[13px] leading-snug text-secondary sm:mt-2.5 sm:text-[14px] sm:leading-relaxed">
                  {topic.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-(--color-background) py-10 sm:py-16">
        <div className="mx-auto max-w-430 px-5 sm:px-10 xl:px-16">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase sm:text-[11px] sm:tracking-[0.22em]">
                Regional presence
              </p>
              <h2 className="mt-2.5 font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-foreground sm:mt-3 sm:text-[clamp(1.9rem,3.2vw,2.7rem)]">
                Headquartered in Dubai.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-snug text-secondary sm:leading-relaxed">
              One team, supporting clinics in six markets across the Middle East.
            </p>
          </div>
          <ul className="mt-5 grid list-none grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
            {locations.map((location) => (
              <li
                key={location.country}
                className={`rounded-xl border px-3.5 py-3 sm:rounded-2xl sm:px-4 sm:py-4 ${
                  location.headquarters
                    ? "border-border-accent bg-(--color-primary-light)"
                    : "border-border bg-white"
                }`}
              >
                <p className="text-[13.5px] font-semibold text-foreground sm:text-[14px]">
                  {location.country}
                </p>
                <p className="mt-0.5 text-[12px] text-secondary sm:text-[12.5px]">{location.city}</p>
                {location.headquarters ? (
                  <p className="mt-2 text-[11px] font-semibold tracking-wide text-primary uppercase">
                    Headquarters
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-(--color-background-white) py-10 sm:py-16">
        <div className="mx-auto max-w-430 px-5 sm:px-10 xl:px-16">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase sm:text-[11px] sm:tracking-[0.22em]">
                Our Offices
              </p>
              <h2 className="mt-2.5 font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-foreground sm:mt-3 sm:text-[clamp(1.9rem,3.2vw,2.7rem)]">
                Find us across the region.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-snug text-secondary sm:leading-relaxed">
              Our registered offices and warehouse in the UAE, Qatar, and Syria.
            </p>
          </div>
          <ul className="mt-5 grid list-none gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <li
                key={`${office.name}-${office.city}-${office.tag}`}
                className="rounded-xl border border-border bg-(--color-background) p-4 sm:rounded-2xl sm:p-5"
              >
                <p className="text-[11px] font-semibold tracking-wide text-primary uppercase">
                  {office.tag}
                </p>
                <p className="mt-2 text-[14px] font-semibold text-foreground sm:text-[15px]">
                  {office.name}
                </p>
                <address className="mt-1.5 text-[13px] leading-snug text-secondary not-italic sm:text-[13.5px] sm:leading-relaxed">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
