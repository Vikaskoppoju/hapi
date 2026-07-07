"use client";

import { useState } from "react";

const tabs = ["Journals", "Books", "Authors"];

export default function Hero() {
  const [tab, setTab] = useState(0);

  return (
    <section className="border-b border-brand-line bg-gradient-to-b from-brand-surface to-white">
      <div className="container-hapi py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy + search */}
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-primary shadow-sm">
              Your Trusted Publication Partner
            </p>
            <h1 className="font-serif text-4xl leading-tight text-brand-ink md:text-5xl">
              Publishing Insight. Cultivating Wisdom.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-body md:text-lg">
              A multidisciplinary, open-access publishing platform dedicated
              to advancing global scholarship. We provide a trusted home for
              high-quality research, connecting authors, reviewers, and
              readers through rigorous standards and modern publishing
              technology.
            </p>

            {/* Search card */}
            <div className="mt-8 rounded-xl border border-brand-line bg-white p-2 shadow-[0_8px_30px_rgba(20,24,31,0.06)]">
              <div className="flex gap-1 border-b border-brand-line px-2 pt-1">
                {tabs.map((label, i) => (
                  <button
                    key={label}
                    onClick={() => setTab(i)}
                    className={`rounded-t-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                      tab === i
                        ? "border-b-2 border-brand-primary text-brand-primary"
                        : "text-brand-muted hover:text-brand-body"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <form
                className="flex flex-col gap-3 p-3 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="relative flex-1">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                  </svg>
                  <input
                    type="text"
                    placeholder={`Search ${tabs[tab].toLowerCase()} by title or keyword`}
                    className="w-full rounded-md border border-brand-line bg-brand-surface py-3 pl-10 pr-4 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark"
                >
                  Search
                </button>
              </form>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-brand-muted">
              <span>Popular:</span>
              {["Materials Science", "Plant Sciences", "Social Sciences", "Biomedical"].map((t) => (
                <a key={t} href="#publications" className="rounded-full px-2.5 py-1 hover:bg-brand-surface-alt hover:text-brand-primary">
                  {t}
                </a>
              ))}
            </div>
          </div>

          {/* Right: image */}
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-surface-alt" />
            <div className="overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(20,24,31,0.15)]">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80"
                alt="Researcher reading in a university library"
                className="h-[420px] w-full object-cover md:h-[500px]"
              />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 hidden max-w-[220px] rounded-xl border border-brand-line bg-white p-5 shadow-lg sm:block">
              <p className="font-serif text-3xl text-brand-ink">14</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-muted">
                Multidisciplinary Journals
              </p>
            </div>
          </div>
        </div>

        {/* Locations row */}
        <div className="mx-auto mt-16 max-w-4xl border-t border-brand-line pt-10 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-brand-muted">
            Operating Across
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {["United Arab Emirates", "Malaysia", "United Kingdom", "Saudi Arabia", "India"].map((loc) => (
              <span key={loc} className="font-serif text-lg text-brand-ink">
                {loc}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
