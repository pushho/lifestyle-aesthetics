import Link from "next/link";
import { BRANDS } from "../../lib/products";

type BrandFilterProps = {
  active?: string;
  query?: string;
};

const filters = [
  { id: "all" as const, label: "All Brands" },
  ...BRANDS.map((brand) => ({
    id: brand.slug,
    label: brand.name,
  })),
];

export function BrandFilter({ active = "all", query }: BrandFilterProps) {
  return (
    <nav
      aria-label="Product brands"
      className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-0.5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {filters.map((filter) => {
        const search = new URLSearchParams();
        if (filter.id !== "all") search.set("brand", filter.id);
        if (query) search.set("q", query);
        const qs = search.toString();
        const href = qs ? `/products?${qs}#catalogue` : "/products#catalogue";
        const isActive = active === filter.id;

        return (
          <Link
            key={filter.id}
            href={href}
            scroll={false}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-all sm:px-5 sm:py-2.5 sm:text-[13px] ${
              isActive
                ? "bg-(--color-button-primary) text-white shadow-xs"
                : "border border-border bg-(--color-background-white) text-secondary hover:border-primary/50 hover:text-primary"
            }`}
          >
            {filter.label}
          </Link>
        );
      })}
    </nav>
  );
}
