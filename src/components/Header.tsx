"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "./Button";

const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" }
];

const serviceLinks = [
  { label: "Assisted ITR Filing", href: "/services/assisted-itr-filing" },
  { label: "Self ITR Filing", href: "/services/self-itr-filing" },
  { label: "GST Return Filing", href: "/services/gst-return-filing" },
  { label: "Bookkeeping & Accounting", href: "/services/bookkeeping-accounting" },
  { label: "Tax Audit & Business Audit", href: "/services/tax-audit-business-audit" },
  { label: "Notice & Return Revision", href: "/services/notice-revision" },
  { label: "NRI, Foreign Asset & US Tax", href: "/services/nri-foreign-asset-us-tax" }
];

const dropdowns = [
  {
    label: "Tax Services",
    links: serviceLinks
  },
  {
    label: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "/careers" }
    ]
  },
  {
    label: "Resources",
    links: [
      { label: "Blogs", href: "/blogs" },
      { label: "FAQ", href: "/faq" }
    ]
  }
];

function ThemeToggleButton({ className = "" }: { className?: string }) {
  return (
    <button
      aria-label="Switch to light theme"
      className={`focus-ring grid h-9 w-9 place-items-center rounded-full border border-line bg-panel text-secondary transition-colors hover:border-blue/50 hover:text-cyan ${className}`}
      title="Switch to light theme"
      type="button"
    >
      <span className="relative block h-5 w-5" aria-hidden="true">
        <svg className="absolute inset-0 h-5 w-5" fill="none" viewBox="0 0 24 24">
          <path
            d="M21 12.8A8.6 8.6 0 1 1 11.2 3a6.7 6.7 0 0 0 9.8 9.8Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
        <span className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgba(0,195,227,0.9)]" />
      </span>
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpenPath(null);
        setOpenGroup(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpenPath(null);
    setOpenGroup(null);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link className="focus-ring flex items-center gap-3 rounded-full" href="/" aria-label="Taxblock home">
          <Image
            src="/taxblock-logo.png"
            alt="Taxblock"
            width={144}
            height={30}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {nav.map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className={`focus-ring rounded-full text-base font-medium transition-colors hover:text-primary ${pathname === item.href ? "text-primary" : "text-tertiary"}`}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
          {dropdowns.map((item) => (
            <details
              className="group relative"
              key={item.label}
            >
              <summary
                className="focus-ring flex cursor-pointer list-none items-center gap-1.5 rounded-full text-base font-medium text-tertiary transition-colors hover:text-primary [&::-webkit-details-marker]:hidden"
              >
                {item.label}
                <span className="text-xs transition-transform group-open:rotate-180 group-hover:rotate-180">⌄</span>
              </summary>
              <div className="invisible absolute left-1/2 top-7 min-w-48 -translate-x-1/2 rounded-2xl border border-line bg-ink/95 p-2 pt-3 opacity-0 shadow-card backdrop-blur-xl transition group-open:visible group-open:opacity-100 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {item.links.map((link) => (
                  <Link
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-panel hover:text-primary ${pathname === link.href ? "bg-blue/15 text-primary" : "text-tertiary"}`}
                    href={link.href}
                    key={link.label}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggleButton />
          <Button href="/contact" variant="ghost">Contact Us</Button>
          <Button href="/services">View Services</Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggleButton />
          <button
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-line text-secondary"
            onClick={() => {
              setMobileOpenPath((current) => (current === pathname ? null : pathname));
              setOpenGroup(null);
            }}
            type="button"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-2 h-0.5 w-5 rounded bg-current transition ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-4 h-0.5 w-5 rounded bg-current transition ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden">
          <button
            aria-label="Close menu overlay"
            className="fixed left-0 top-16 z-40 block h-[calc(100dvh-4rem)] w-full cursor-pointer bg-black/80 backdrop-blur-md"
            onClick={closeMobileMenu}
            type="button"
          >
            <span className="sr-only">Close menu overlay</span>
          </button>
          <aside className="surface-card-strong fixed right-0 top-16 z-50 max-h-[calc(100dvh-4rem)] w-[min(22rem,88vw)] overflow-y-auto border-l border-line p-5 shadow-card">
            <nav className="flex min-h-[calc(100dvh-6.5rem)] flex-col gap-3" aria-label="Mobile navigation">
              {nav.map((item) => (
                <Link
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`focus-ring rounded-xl px-3 py-3 text-base font-medium ${pathname === item.href ? "bg-blue/15 text-primary" : "text-secondary hover:bg-panel"}`}
                  href={item.href}
                  key={item.label}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              ))}
              {dropdowns.map((group) => (
                <div className="rounded-xl border border-line p-3" key={group.label}>
                  <button
                    aria-expanded={openGroup === group.label}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-primary"
                    onClick={() => setOpenGroup((current) => (current === group.label ? null : group.label))}
                    type="button"
                  >
                    {group.label}
                    <span aria-hidden="true">{openGroup === group.label ? "-" : "+"}</span>
                  </button>
                  {openGroup === group.label ? (
                    <div className="mt-3 grid gap-2">
                      {group.links.map((item) => (
                        <Link
                          aria-current={pathname === item.href ? "page" : undefined}
                          className={`focus-ring rounded-lg px-3 py-2 text-sm ${pathname === item.href ? "bg-blue/15 text-primary" : "text-tertiary hover:bg-panel hover:text-primary"}`}
                          href={item.href}
                          key={item.label}
                          onClick={closeMobileMenu}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="mt-auto grid grid-cols-2 gap-3 pt-4">
                <Link
                  className="focus-ring inline-flex items-center justify-center rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-semibold text-secondary transition-all duration-300 hover:border-blue/50 hover:text-cyan"
                  href="/contact"
                  onClick={closeMobileMenu}
                >
                  Contact Us
                </Link>
                <Link
                  className="focus-ring inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-glow active:scale-[0.98]"
                  href="/services"
                  onClick={closeMobileMenu}
                >
                  View Services
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
