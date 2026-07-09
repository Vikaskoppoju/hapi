"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const img = {
  materials:
    "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80",
  lab: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
  plants:
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
  computing:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
  medical:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
  social:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
  pipette:
    "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=900&q=80",
};

const FIELDS = [
  "All Fields",
  "Materials Science",
  "Plant & Agricultural",
  "Computing",
  "Biomedical & Pharma",
  "Social Sciences",
] as const;

type Field = (typeof FIELDS)[number];

const journals: {
  title: string;
  abbr: string;
  editor: string | null;
  affiliation: string | null;
  image: string;
  field: Exclude<Field, "All Fields">;
}[] = [
  {
    title: "Advance Materials for Environmental Sustainability",
    abbr: "AMES",
    editor: "Professor Dr. Ashok Vaseashta",
    affiliation: "International Clean Water Institute, VA, USA",
    image: img.materials,
    field: "Materials Science",
  },
  {
    title: "Composites and Sensors",
    abbr: "CS",
    editor: "Dr. Mohammed Muzibur Rahman",
    affiliation:
      "CoE for Advanced Materials Research, King Abdulaziz University, Jeddah, Saudi Arabia",
    image: img.lab,
    field: "Materials Science",
  },
  {
    title: "Biobased Materials And Biocomposite",
    abbr: "BMB",
    editor: "Prof. Dr. Mohammad Jawaid",
    affiliation:
      "Chemical & Petroleum Engineering, United Arab Emirates University, UAE",
    image: img.materials,
    field: "Materials Science",
  },
  {
    title: "Current Trends in Plant Physiology",
    abbr: "CTPP",
    editor: "Prof. Khalid Rehman Hakeem",
    affiliation:
      "Department of Biological Sciences, King Abdulaziz University, Jeddah, Saudi Arabia",
    image: img.plants,
    field: "Plant & Agricultural",
  },
  {
    title: "Medicinal And Aromatic Plant Research",
    abbr: "MAPR",
    editor: "Prof. Dr. Zahid Hameed Siddiqui",
    affiliation: "Department of Biology, University of Tabuk, Saudi Arabia",
    image: img.plants,
    field: "Plant & Agricultural",
  },
  {
    title: "Novel Materials",
    abbr: "NM",
    editor: "Prof. Anish Khan",
    affiliation:
      "Department of Chemistry Science, King Abdulaziz University, Jeddah, Saudi Arabia",
    image: img.lab,
    field: "Materials Science",
  },
  {
    title: "Plant, Microbe And Sustainability",
    abbr: "PMS",
    editor: "Dr. Mohd Sayeed Akhtar",
    affiliation: "Department of Botany, Gandhi Faiz-e-Aam College, Shahjahanpur",
    image: img.plants,
    field: "Plant & Agricultural",
  },
  {
    title: "Plantation Technology",
    abbr: "PT",
    editor: "Prof. Khalid Rehman Hakeem",
    affiliation:
      "Department of Biological Sciences, King Abdulaziz University, Jeddah, Saudi Arabia",
    image: img.plants,
    field: "Plant & Agricultural",
  },
  {
    title: "Computer Applications and Systems",
    abbr: "CAS",
    editor: "Dr. Shafiq ul Rehman",
    affiliation: "Department of Computer Science, Kingdom University, Riffa, Bahrain",
    image: img.computing,
    field: "Computing",
  },
  {
    title: "Sustainable Materials And Manufacturing",
    abbr: "SMM",
    editor: "Professor Vijay Kumar Thakur",
    affiliation: "Biorefining & Advanced Materials Research Centre, SRUC, UK",
    image: img.materials,
    field: "Materials Science",
  },
  {
    title: "Solution And Surface Science",
    abbr: "SSS",
    editor: "Dr. Naved Azum",
    affiliation:
      "CoE for Advanced Materials Research, King Abdulaziz University, Jeddah, Saudi Arabia",
    image: img.pipette,
    field: "Materials Science",
  },
  {
    title: "Biomedical Innovation and Discovery",
    abbr: "BID",
    editor: null,
    affiliation: null,
    image: img.medical,
    field: "Biomedical & Pharma",
  },
  {
    title: "Social Sciences and Human Future",
    abbr: "SSHF",
    editor: null,
    affiliation: null,
    image: img.social,
    field: "Social Sciences",
  },
  {
    title: "Biopharmaceutics and Pharmacotherapy",
    abbr: "BAP",
    editor: null,
    affiliation: null,
    image: img.medical,
    field: "Biomedical & Pharma",
  },
];

export default function JournalsDirectory() {
  const [field, setField] = useState<Field>("All Fields");

  const visible =
    field === "All Fields" ? journals : journals.filter((j) => j.field === field);

  return (
    <section className="relative overflow-hidden bg-brand-surface py-20 md:py-24">
      <div className="animate-mesh-slow pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-brand-tint-blue blur-3xl" />

      <div className="container-hapi relative">
        {/* Filter pills */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {FIELDS.map((f) => {
              const count =
                f === "All Fields"
                  ? journals.length
                  : journals.filter((j) => j.field === f).length;
              const isActive = field === f;
              return (
                <button
                  key={f}
                  onClick={() => setField(f)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-accent-blue bg-accent-blue text-white shadow-lg shadow-accent-blue/25"
                      : "border-brand-line bg-white text-brand-body hover:border-accent-blue/50 hover:text-accent-blue"
                  }`}
                >
                  {f}
                  <span
                    className={`ml-2 text-xs font-bold ${
                      isActive ? "text-white/70" : "text-brand-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((journal, i) => (
            <Reveal
              key={`${field}-${journal.abbr}`}
              delay={(i % 3) * 90}
              variant="scale"
            >
              <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-line/70 bg-white">
                <div className="img-zoom relative h-40">
                  <img
                    src={journal.image}
                    alt={journal.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />
                  <span className="absolute left-4 bottom-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-accent-blue backdrop-blur">
                    {journal.field}
                  </span>
                  <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary font-heading text-[11px] font-bold text-white shadow-lg">
                    {journal.abbr}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-base font-bold leading-snug tracking-tight text-brand-ink">
                    {journal.title}
                  </h3>

                  <div className="mt-4 flex-1 border-t border-brand-line pt-4">
                    {journal.editor ? (
                      <>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                          Editor-in-Chief
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-brand-ink">
                          {journal.editor}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-brand-body">
                          {journal.affiliation}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                        Editor-in-Chief — Coming Soon
                      </p>
                    )}
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
                    View Journal
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
