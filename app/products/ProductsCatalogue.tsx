"use client";

import { useSearchParams } from "next/navigation";
import { BrandFilter } from "../components/products/BrandFilter";
import { ProductCard } from "../components/products/ProductCard";
import { ProductSearch } from "../components/products/ProductSearch";
import { getProductsByBrand, isBrandSlug } from "../lib/products";

export function ProductsCatalogue() {
  const searchParams = useSearchParams();
  const rawBrand = searchParams.get("brand") ?? undefined;
  const query = searchParams.get("q")?.trim() ?? "";

  const activeBrand =
    rawBrand && isBrandSlug(rawBrand) ? rawBrand : "all";

  const brandProducts = getProductsByBrand(activeBrand);
  const normalizedQuery = query.toLowerCase();
  const products = normalizedQuery
    ? brandProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.brandName.toLowerCase().includes(normalizedQuery) ||
          product.summary.toLowerCase().includes(normalizedQuery) ||
          product.indications?.some((indication) =>
            indication.toLowerCase().includes(normalizedQuery),
          ),
      )
    : brandProducts;

  return (
    <div>
      <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <BrandFilter active={activeBrand} query={query} />
        <ProductSearch initialQuery={query} />
      </div>

      <div className="mt-6 sm:mt-10">
        {products.length > 0 ? (
          <ul className="grid list-none gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-border bg-(--color-background-white) px-5 py-10 text-center sm:rounded-2xl sm:px-6 sm:py-14">
            <p className="font-display text-[1.2rem] font-semibold text-foreground sm:text-[1.4rem]">
              No matching products found
            </p>
            <p className="mt-1.5 text-[13.5px] text-secondary sm:text-[14px]">
              Try adjusting your search or selecting a different brand.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
