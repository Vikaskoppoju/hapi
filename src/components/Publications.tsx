const journals = [
  { title: "Advance Materials for Environmental Sustainability", abbr: "AMES" },
  { title: "Biobased Materials And Biocomposite", abbr: "BMB" },
  { title: "Composites and Sensors", abbr: "CS" },
  { title: "Current Trends in Plant Physiology", abbr: "CTPP" },
  { title: "Medicinal And Aromatic Plant Research", abbr: "MARP" },
  { title: "Novel Materials", abbr: "NM" },
  { title: "Plant, Microbe And Sustainability", abbr: "PMS" },
  { title: "Plantation Technology", abbr: "PT" },
  { title: "Computer Applications and Systems", abbr: "CAS" },
  { title: "Biomedical Innovation and Discovery", abbr: "BID" },
  { title: "Sustainable Materials And Manufacturing", abbr: "SMM" },
  { title: "Social Sciences and Human Future", abbr: "SSHF" },
  { title: "Solution And Surface Science", abbr: "SSS" },
  { title: "Biopharmaceutics and Pharmacotherapy", abbr: "BAP" },
];

const colors = [
  "bg-brand-primary",
  "bg-brand-ink",
  "bg-brand-primary-dark",
];

export default function Publications() {
  return (
    <section id="publications" className="border-b border-brand-line bg-brand-tint-rose py-20 md:py-28">
      <div className="container-hapi">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              Featured Journals
            </p>
            <h2 className="font-serif text-3xl text-brand-ink md:text-4xl">
              Our Publications
            </h2>
            <p className="mt-3 max-w-xl text-brand-body">
              14 multidisciplinary, open-access journals spanning materials
              science, plant sciences, computing, and the social sciences.
            </p>
          </div>
          <a
            href="/journals"
            className="rounded-md border border-brand-line px-5 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            View All Journals →
          </a>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {journals.map((journal, i) => (
            <article
              key={journal.abbr}
              className="flex items-start gap-4 rounded-xl border border-brand-line bg-white p-5 transition-shadow hover:shadow-lg"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-bold text-white ${colors[i % colors.length]}`}
              >
                {journal.abbr}
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-sm font-bold leading-snug text-brand-ink">
                  {journal.title}
                </h3>
                <a
                  href="#"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:text-brand-primary-dark"
                >
                  View Journal
                  <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
