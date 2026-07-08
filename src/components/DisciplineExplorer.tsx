"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const fields = [
  {
    name: "Materials Science",
    count: 6,
    journals: "AMES · CS · BMB · NM · SMM · SSS",
    image:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Plant & Agricultural Sciences",
    count: 4,
    journals: "CTPP · MAPR · PMS · PT",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Computing & Systems",
    count: 1,
    journals: "CAS",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Biomedical & Pharmaceutical",
    count: 2,
    journals: "BID · BAP",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Social Sciences",
    count: 1,
    journals: "SSHF",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function DisciplineExplorer() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-brand-surface py-24 md:py-32">
      <div className="animate-mesh-slow pointer-events-none absolute -right-48 top-0 h-[520px] w-[520px] rounded-full bg-brand-surface-alt blur-3xl" />

      <div className="container-hapi relative">
        <Reveal>
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Explore by Field
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-brand-ink md:text-5xl">
              Fourteen Journals.
              <br />
              Five Fields of Inquiry.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          {/* Index list */}
          <div>
            {fields.map((field, i) => (
              <Reveal key={field.name} delay={i * 90} variant="left">
                <a
                  href="/journals"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group flex items-center gap-6 border-b border-brand-line py-7 transition-all duration-500 ${
                    active === i ? "pl-4" : "pl-0"
                  }`}
                >
                  <span
                    className={`font-heading text-sm font-bold transition-colors duration-300 ${
                      active === i ? "text-brand-primary" : "text-brand-muted"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-serif text-2xl tracking-tight transition-colors duration-300 md:text-3xl ${
                        active === i ? "text-brand-primary" : "text-brand-ink"
                      }`}
                    >
                      {field.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-500 ${
                        active === i
                          ? "max-h-6 text-brand-muted opacity-100"
                          : "max-h-0 overflow-hidden opacity-0"
                      }`}
                    >
                      {field.journals}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-all duration-300 ${
                      active === i
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-brand-line text-brand-muted"
                    }`}
                  >
                    {field.count} {field.count === 1 ? "journal" : "journals"}
                  </span>

                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`shrink-0 transition-all duration-500 ${
                      active === i
                        ? "translate-x-0 text-brand-primary opacity-100"
                        : "-translate-x-2 text-brand-muted opacity-0"
                    }`}
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Crossfading preview */}
          <Reveal variant="right" delay={200} className="hidden lg:block">
            <div className="relative h-[520px] overflow-hidden rounded-[2rem] shadow-[0_32px_80px_rgba(20,24,31,0.2)]">
              {fields.map((field, i) => (
                <img
                  key={field.name}
                  src={field.image}
                  alt={field.name}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  {String(active + 1).padStart(2, "0")} — {fields[active].name}
                </p>
                <p className="mt-2 font-serif text-2xl italic text-white">
                  {fields[active].count}{" "}
                  {fields[active].count === 1 ? "journal" : "journals"} accepting
                  submissions
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
