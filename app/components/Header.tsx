"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BRANDS } from "../lib/products";
import { getAllServices } from "../lib/services";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Brands", href: "/products", dropdown: "brands" as const },
  {
    label: "Services",
    href: "/services/biomedical-service",
    dropdown: "services" as const,
  },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
] as const;

const skinCareBrands: readonly { name: string; href: string }[] = [
  { name: "Janssen Cosmetics", href: "/brands/janssen-cosmetics" },
  { name: "Inspira Cosmetics", href: "/brands/inspira-cosmetics" },
];
const services = getAllServices();

type DropdownKey = "brands" | "services";

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/services/")) {
    return pathname === "/services" || pathname.startsWith("/services/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [atTop, setAtTop] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const brandsMenuId = useId();
  const servicesMenuId = useId();
  const brandsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHome = pathname === "/";
  const overHero = isHome && atTop && !menuOpen;

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!openDropdown) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const activeRef =
        openDropdown === "brands" ? brandsRef : servicesRef;
      if (activeRef.current && !activeRef.current.contains(target)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openDropdown]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const openMenu = (key: DropdownKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(key);
  };

  const scheduleCloseMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <header
      className={`top-0 z-[60] h-16 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 xl:h-18 ${
        menuOpen ? "fixed inset-x-0" : "sticky"
      } ${
        menuOpen
          ? "border-border/70 bg-(--color-background-white) shadow-[0_1px_0_rgba(41,37,43,0.04)]"
          : atTop
            ? "border-transparent bg-transparent"
            : "border-border/70 bg-(--color-background-white)/95 shadow-[0_1px_0_rgba(41,37,43,0.04)] backdrop-blur-md"
      } ${isHome && !menuOpen ? "-mb-16 xl:-mb-18" : ""}`}
    >
      <div className="mx-auto flex h-full max-w-430 items-center justify-between gap-3 px-4 sm:px-5 lg:px-8 xl:px-10">
        <Link href="/" aria-label="Lifestyle Aesthetics home" className="shrink-0">
          <Image
            src="/lsa-logo.png"
            alt="Lifestyle Aesthetics"
            width={488}
            height={305}
            loading="eager"
            className="h-12 w-auto sm:h-14 xl:h-20"
          />
        </Link>
        <nav
          className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const isActive = isNavActive(pathname, item.href);
            const linkClass = `relative whitespace-nowrap pb-1 text-[13.5px] font-medium tracking-wide transition-colors ${
              isActive
                ? overHero
                  ? "font-semibold text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary"
                  : "font-semibold text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary"
                : overHero
                  ? "text-white/80 hover:text-white"
                  : "text-secondary hover:text-primary"
            }`;

            if ("dropdown" in item && item.dropdown === "brands") {
              const brandsOpen = openDropdown === "brands";
              return (
                <div
                  key={item.label}
                  ref={brandsRef}
                  className="relative"
                  onMouseEnter={() => openMenu("brands")}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <Link
                    href={item.href}
                    className={`${linkClass} inline-flex items-center gap-1`}
                    aria-expanded={brandsOpen}
                    aria-controls={brandsMenuId}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(null)}
                    onFocus={() => openMenu("brands")}
                  >
                    {item.label}
                    <Chevron open={brandsOpen} />
                  </Link>

                  <div
                    id={brandsMenuId}
                    role="menu"
                    aria-label="Brands and products"
                    className={`absolute top-full left-1/2 z-50 w-[min(94vw,56rem)] -translate-x-1/2 pt-4 transition-[opacity,transform] duration-200 ${
                      brandsOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-border/80 bg-(--color-surface-dark) text-white shadow-[0_24px_60px_-20px_rgba(41,37,43,0.45)]">
                      <div className="max-h-[min(62vh,32rem)] overflow-y-auto px-7 py-7 sm:px-8">
                        <div className="grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-3 md:grid-cols-4">
                          <div className="min-w-0">
                            <p className="text-[12px] font-bold tracking-[0.14em] text-white uppercase">
                              Skin care and facial
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {skinCareBrands.map((brand) => (
                                <li key={brand.href}>
                                  <Link
                                    href={brand.href}
                                    role="menuitem"
                                    className="block text-[13px] leading-snug text-white/90 font-medium transition-colors hover:text-white"
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      setOpenDropdown(null);
                                    }}
                                  >
                                    {brand.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                          {BRANDS.map((brand) => (
                            <div key={brand.slug} className="min-w-0">
                              <Link
                                href={`/products?brand=${brand.slug}#catalogue`}
                                role="menuitem"
                                className="text-[12px] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:text-primary"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setOpenDropdown(null);
                                }}
                              >
                                {brand.name}
                              </Link>
                              <ul className="mt-3 space-y-1.5">
                                {brand.products.map((product) => (
                                  <li key={product.slug}>
                                    <Link
                                      href={`/products/${product.slug}`}
                                      role="menuitem"
                                      className="block text-[13px] leading-snug text-white/90 font-medium transition-colors hover:text-white"
                                      onClick={(event) => {
                                        event.stopPropagation();
                                        setOpenDropdown(null);
                                      }}
                                    >
                                      {product.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            if ("dropdown" in item && item.dropdown === "services") {
              const servicesOpen = openDropdown === "services";
              return (
                <div
                  key={item.label}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={() => openMenu("services")}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <Link
                    href={item.href}
                    className={`${linkClass} inline-flex items-center gap-1`}
                    aria-expanded={servicesOpen}
                    aria-controls={servicesMenuId}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(null)}
                    onFocus={() => openMenu("services")}
                  >
                    {item.label}
                    <Chevron open={servicesOpen} />
                  </Link>

                  <div
                    id={servicesMenuId}
                    role="menu"
                    aria-label="Services"
                    className={`absolute top-full left-1/2 z-50 w-[min(92vw,22rem)] -translate-x-1/2 pt-4 transition-[opacity,transform] duration-200 ${
                      servicesOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-border/80 bg-(--color-surface-dark) text-white shadow-[0_24px_60px_-20px_rgba(41,37,43,0.45)]">
                      <ul className="py-2">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              role="menuitem"
                              className="group flex items-center gap-3 px-5 py-3 transition-colors hover:bg-white/5"
                              onClick={(event) => {
                                event.stopPropagation();
                                setOpenDropdown(null);
                              }}
                            >
                              <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-white/40 transition-colors group-hover:text-primary">
                                {service.index}
                              </span>
                              <span className="text-[13.5px] font-semibold text-white transition-colors group-hover:text-primary">
                                {service.name}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link key={item.label} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3 xl:ml-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-(--color-button-primary) px-3.5 py-2.5 text-[12.5px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-(--color-button-primary-hover) sm:px-5"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Request a Quote</span>
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className={`grid size-11 place-items-center rounded-full xl:hidden ${
              overHero ? "bg-black/40 text-white backdrop-blur-sm" : "text-foreground"
            }`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {menuOpen ? <MobileNav pathname={pathname} onNavigate={() => setMenuOpen(false)} /> : null}
    </header>
  );
}

function MobileNav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState<DropdownKey | null>(null);
  const linkClass =
    "block rounded-lg px-2 py-2.5 text-[15px] font-medium text-secondary transition-colors hover:bg-primary-light hover:text-primary";

  return (
    <div
      id="mobile-nav"
      className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain border-t border-border/70 bg-(--color-background-white) xl:hidden"
    >
      <nav aria-label="Mobile" className="mx-auto flex w-full max-w-lg flex-col px-4 pt-1 pb-28">
        {navItems.map((item) => {
          const active = isNavActive(pathname, item.href);

          if ("dropdown" in item && item.dropdown) {
            const key = item.dropdown;
            const open = expanded === key;
            return (
              <div key={item.label} className="border-b border-border/80">
                <button
                  type="button"
                  className={`flex w-full items-center justify-between py-4 text-left text-[16px] font-semibold ${
                    active ? "text-primary" : "text-foreground"
                  }`}
                  aria-expanded={open}
                  onClick={() => setExpanded(open ? null : key)}
                >
                  {item.label}
                  <Chevron open={open} className="size-3.5" />
                </button>
                {open ? (
                  <ul className="flex flex-col pb-3">
                    {key === "brands" ? (
                      <>
                        <li>
                          <Link href="/products" className={linkClass} onClick={onNavigate}>
                            All products
                          </Link>
                        </li>
                        {skinCareBrands.map((brand) => (
                          <li key={brand.href}>
                            <Link href={brand.href} className={linkClass} onClick={onNavigate}>
                              {brand.name}
                            </Link>
                          </li>
                        ))}
                        {BRANDS.map((brand) => (
                          <li key={brand.slug}>
                            <Link
                              href={`/products?brand=${brand.slug}#catalogue`}
                              className={linkClass}
                              onClick={onNavigate}
                            >
                              {brand.name}
                            </Link>
                          </li>
                        ))}
                      </>
                    ) : (
                      services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className={linkClass}
                            onClick={onNavigate}
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))
                    )}
                  </ul>
                ) : null}
              </div>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={`border-b border-border/80 py-4 text-[16px] font-semibold ${
                active ? "text-primary" : "text-foreground"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron({ open, className = "size-2.5" }: { open: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={`${className} transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
    >
      <path
        d="M2.5 4.25 6 7.75l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
