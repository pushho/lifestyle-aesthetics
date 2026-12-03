type ProductEnquiryCtaProps = {
  productName?: string;
};

export function ProductEnquiryCta({ productName }: ProductEnquiryCtaProps) {
  const subject = productName
    ? `Enquiry about ${productName}`
    : "Product partnership enquiry";

  return (
    <section className="bg-(--color-background-white)">
      <div className="relative overflow-hidden bg-[linear-gradient(115deg,#f472b0_0%,#e83684_38%,#c41262_72%,#9f0d50_100%)]">
        <div
          className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-white/18 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 pt-10 pb-16 text-center sm:px-10 sm:py-16">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-white/85 uppercase sm:text-[11px] sm:tracking-[0.22em]">
            Partner With Lifestyle Aesthetics
          </p>
          <h2 className="mt-2.5 font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-white sm:mt-3 sm:text-[clamp(1.9rem,3.4vw,2.85rem)]">
            {productName
              ? `Interested in ${productName}?`
              : "Need pricing or product details?"}
          </h2>
          <p className="mt-3 max-w-[36ch] text-[14px] leading-snug text-white/90 sm:mt-4 sm:max-w-[42ch] sm:text-[15px] sm:leading-relaxed">
            Our Dubai team can share catalogue details, supply options,
            training, and after-sales support for injectables, peels, and
            devices.
          </p>
          <a
            href={`mailto:info@laesthetics.com?subject=${encodeURIComponent(subject)}`}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-primary-dark transition-all hover:bg-primary-light sm:mt-7 sm:px-6 sm:py-3 sm:text-[13.5px]"
          >
            Request a Quote
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
