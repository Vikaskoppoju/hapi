"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Journals", href: "/journals" },
  { label: "Books", href: "/books" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-brand-dark-alt text-white md:block">
        <div className="container-hapi flex h-9 items-center justify-between text-xs">
          <span className="text-white/60">
            UAE &middot; Malaysia &middot; UK &middot; Saudi Arabia &middot; India
          </span>
          <div className="flex items-center gap-5">
            <a
              href="mailto:info@hapiacademia.com"
              className="text-white/60 transition-colors hover:text-white"
            >
              info@hapiacademia.com
            </a>
            <a
              href="/contact"
              className="rounded-full border border-white/20 px-3.5 py-1 font-medium text-white/90 transition-colors hover:border-white/50 hover:text-white"
            >
              Sign In
            </a>
          </div>
        </div>
      </div>

      {/* Main nav — glass */}
      <div
        className={`border-b transition-all duration-500 ${
          scrolled
            ? "border-brand-line/80 bg-white/80 shadow-[0_8px_32px_rgba(20,24,31,0.06)] backdrop-blur-xl"
            : "border-transparent bg-white/60 backdrop-blur-md"
        }`}
      >
        <nav className="container-hapi flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-primary-dark font-heading text-base font-bold text-white shadow-lg shadow-brand-primary/25 transition-transform duration-500 group-hover:scale-105">
              H
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-base font-bold tracking-tight text-brand-ink">
                Hikmah Academia
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
                Publishing Institute
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-brand-body transition-colors duration-300 hover:bg-brand-surface-alt hover:text-brand-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="/contact"
              className="hidden rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-dark hover:shadow-xl hover:shadow-brand-primary/30 lg:inline-block"
            >
              Submit Manuscript
            </a>

            <button
              className="rounded-lg p-2 text-brand-ink lg:hidden"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div className="border-b border-brand-line bg-white/95 px-6 pb-6 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-1 pt-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-brand-body transition-colors hover:bg-brand-surface-alt hover:text-brand-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-block w-full rounded-full bg-brand-primary px-6 py-3 text-center text-sm font-semibold text-white"
          >
            Submit Manuscript
          </a>
        </div>
      )}
    </header>
  );
}
