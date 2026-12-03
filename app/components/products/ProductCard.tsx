import Image from "next/image";
import Link from "next/link";
import {
  getCategoryLabel,
  type CatalogueProduct,
} from "../../lib/products";

type ProductCardProps = {
  product: CatalogueProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <li>
      <Link
        href={`/products/${product.slug}`}
        className="group flex h-full flex-row overflow-hidden rounded-xl border border-border/80 bg-(--color-background-white) transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-border-accent hover:shadow-(--shadow-hover) sm:flex-col sm:rounded-2xl"
      >
        <div className="relative w-[7.5rem] shrink-0 overflow-hidden bg-linear-to-b from-(--color-background-soft) via-(--color-background-muted)/55 to-(--color-background-soft) sm:aspect-[4/3.4] sm:w-auto">
          {product.image ? (
            <div
              className={
                product.image.fit === "contain"
                  ? "absolute inset-3 sm:inset-5"
                  : "absolute inset-0"
              }
            >
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 30vw"
                className={
                  product.image.fit === "contain"
                    ? "object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    : product.image.position === "left"
                      ? "object-cover object-left transition-transform duration-500 group-hover:scale-[1.04]"
                      : "object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                }
              />
            </div>
          ) : (
            <div
              className="flex h-full min-h-[7.5rem] flex-col items-center justify-center gap-1 px-3 text-center sm:min-h-0 sm:gap-1.5 sm:px-6"
              aria-hidden="true"
            >
              <span className="font-display text-[1.05rem] font-semibold tracking-[-0.015em] text-primary/70 sm:text-[1.6rem]">
                {product.name}
              </span>
              <span className="text-[9.5px] font-semibold tracking-[0.16em] text-muted uppercase sm:text-[10.5px] sm:tracking-[0.2em]">
                {product.brandName}
              </span>
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col px-3.5 py-3.5 sm:p-6">
          <h3 className="font-display text-[1.05rem] leading-[1.15] font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-primary-dark sm:text-[1.5rem]">
            {product.name}
          </h3>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-muted uppercase sm:mt-1.5 sm:text-[10.5px] sm:tracking-[0.18em]">
            {getCategoryLabel(product.category)} · {product.brandName}
          </p>
          <p className="mt-2 line-clamp-2 flex-1 text-[12.5px] leading-snug text-secondary sm:mt-3 sm:line-clamp-none sm:text-[13.5px] sm:leading-relaxed">
            {product.summary}
          </p>

          <span className="mt-auto inline-flex items-center gap-1.5 pt-2.5 text-[12.5px] font-semibold text-primary-dark transition-colors group-hover:text-primary sm:mt-5 sm:pt-0 sm:text-[13px]">
            Explore product
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </li>
  );
}
