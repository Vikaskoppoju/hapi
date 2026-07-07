"use client";

import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Utility bar */}
      <div className="hidden border-b border-brand-line bg-brand-ink text-white md:block">
        <div className="container-hapi flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5 text-white/70">
            <span>UAE &middot; Malaysia &middot; UK &middot; Saudi Arabia &middot; India</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="mailto:info@hapiacademia.com" className="text-white/70 hover:text-white">
              info@hapiacademia.com
            </a>
            <a
              href="/#contact"
              className="rounded-sm border border-white/25 px-3 py-1 font-medium text-white hover:bg-white/10"
            >
              Sign In
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-brand-line">
        <nav className="container-hapi flex h-20 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-primary font-heading text-base font-bold text-white">
              H
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-base font-bold text-brand-ink">
                Hikmah Academia
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                Publishing Institute
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-brand-body transition-colors hover:text-brand-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="hidden h-10 w-10 items-center justify-center rounded-md border border-brand-line text-brand-body transition-colors hover:border-brand-primary hover:text-brand-primary sm:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
            </button>
            <a
              href="/#contact"
              className="hidden rounded-md bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark lg:inline-block"
            >
              Submit Manuscript
            </a>

            <button
              className="lg:hidden"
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
        <div className="border-b border-brand-line bg-white px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-4 pt-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-brand-body"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-5 inline-block w-full rounded-md bg-brand-primary px-6 py-3 text-center text-sm font-semibold text-white"
          >
            Submit Manuscript
          </a>
        </div>
      )}
    </header>
  );
}
