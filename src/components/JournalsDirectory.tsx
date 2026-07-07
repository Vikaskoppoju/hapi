const journals = [
  {
    title: "Advance Materials for Environmental Sustainability",
    abbr: "AMES",
    editor: "Professor Dr. Ashok Vaseashta",
    affiliation: "International Clean Water Institute, VA, USA",
  },
  {
    title: "Composites and Sensors",
    abbr: "CS",
    editor: "Dr. Mohammed Muzibur Rahman",
    affiliation: "CoE for Advanced Materials Research, King Abdulaziz University, Jeddah, Saudi Arabia",
  },
  {
    title: "Biobased Materials And Biocomposite",
    abbr: "BMB",
    editor: "Prof. Dr. Mohammad Jawaid",
    affiliation: "Chemical & Petroleum Engineering, United Arab Emirates University, UAE",
  },
  {
    title: "Current Trends in Plant Physiology",
    abbr: "CTPP",
    editor: "Prof. Khalid Rehman Hakeem",
    affiliation: "Department of Biological Sciences, King Abdulaziz University, Jeddah, Saudi Arabia",
  },
  {
    title: "Medicinal And Aromatic Plant Research",
    abbr: "MAPR",
    editor: "Prof. Dr. Zahid Hameed Siddiqui",
    affiliation: "Department of Biology, University of Tabuk, Saudi Arabia",
  },
  {
    title: "Novel Materials",
    abbr: "NM",
    editor: "Prof. Anish Khan",
    affiliation: "Department of Chemistry Science, King Abdulaziz University, Jeddah, Saudi Arabia",
  },
  {
    title: "Plant, Microbe And Sustainability",
    abbr: "PMS",
    editor: "Dr. Mohd Sayeed Akhtar",
    affiliation: "Department of Botany, Gandhi Faiz-e-Aam College, Shahjahanpur",
  },
  {
    title: "Plantation Technology",
    abbr: "PT",
    editor: "Prof. Khalid Rehman Hakeem",
    affiliation: "Department of Biological Sciences, King Abdulaziz University, Jeddah, Saudi Arabia",
  },
  {
    title: "Computer Applications and Systems",
    abbr: "CAS",
    editor: "Dr. Shafiq ul Rehman",
    affiliation: "Department of Computer Science, Kingdom University, Riffa, Bahrain",
  },
  {
    title: "Sustainable Materials And Manufacturing",
    abbr: "SMM",
    editor: "Professor Vijay Kumar Thakur",
    affiliation: "Biorefining & Advanced Materials Research Centre, SRUC, UK",
  },
  {
    title: "Solution And Surface Science",
    abbr: "SSS",
    editor: "Dr. Naved Azum",
    affiliation: "CoE for Advanced Materials Research, King Abdulaziz University, Jeddah, Saudi Arabia",
  },
  {
    title: "Biomedical Innovation and Discovery",
    abbr: "BID",
    editor: null,
    affiliation: null,
  },
  {
    title: "Social Sciences and Human Future",
    abbr: "SSHF",
    editor: null,
    affiliation: null,
  },
  {
    title: "Biopharmaceutics and Pharmacotherapy",
    abbr: "BAP",
    editor: null,
    affiliation: null,
  },
];

const colors = ["bg-brand-primary", "bg-brand-ink", "bg-brand-primary-dark"];

export default function JournalsDirectory() {
  return (
    <section className="bg-brand-tint-rose py-16 md:py-20">
      <div className="container-hapi">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {journals.map((journal, i) => (
            <article
              key={journal.abbr}
              className="flex flex-col rounded-xl border border-brand-line bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-bold text-white ${colors[i % colors.length]}`}
                >
                  {journal.abbr}
                </div>
                <h3 className="font-heading text-sm font-bold leading-snug text-brand-ink">
                  {journal.title}
                </h3>
              </div>

              <div className="mt-5 border-t border-brand-line pt-4">
                {journal.editor ? (
                  <>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-muted">
                      Editor-in-Chief
                    </p>
                    <p className="mt-1 text-sm font-semibold text-brand-ink">
                      {journal.editor}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brand-body">
                      {journal.affiliation}
                    </p>
                  </>
                ) : (
                  <p className="text-xs font-medium uppercase tracking-wide text-brand-muted">
                    Editor-in-Chief — Coming Soon
                  </p>
                )}
              </div>

              <a
                href="#"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-dark"
              >
                View Journal
                <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
