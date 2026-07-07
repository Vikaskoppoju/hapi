const benefits = [
  {
    title: "Professional Quality",
    description:
      "Expert editing, cover design, formatting, and printing to ensure your book stands out.",
  },
  {
    title: "Global Distribution",
    description:
      "Your book available on major platforms like Amazon, Barnes & Noble, bookstores, libraries, and online retailers worldwide.",
  },
  {
    title: "Author Control",
    description: "You retain full rights to your work and make key creative decisions.",
  },
  {
    title: "Higher Royalties",
    description: "Keep more of your earnings compared to traditional publishing.",
  },
  {
    title: "Personalized Support",
    description:
      "Dedicated guidance from our team every step of the way — no impersonal process.",
  },
  {
    title: "Marketing Assistance",
    description: "Tools and strategies to help promote your book and build your audience.",
  },
];

const process = [
  {
    step: "01",
    title: "Submit Your Manuscript",
    description:
      "Share your work with us for a free evaluation. We'll review it and provide honest feedback on its potential.",
  },
  {
    step: "02",
    title: "Professional Editing & Design",
    description:
      "Work with our editors to polish your manuscript. Then, collaborate on stunning cover design and interior layout.",
  },
  {
    step: "03",
    title: "Production & Printing",
    description:
      "We handle formatting for print and ebook, ISBN assignment, and high-quality production.",
  },
  {
    step: "04",
    title: "Distribution & Sales",
    description:
      "Your book goes live with worldwide availability, including print-on-demand to avoid upfront inventory costs.",
  },
  {
    step: "05",
    title: "Marketing & Promotion",
    description:
      "Get support with author websites, social media, book launches, and optional advanced marketing packages.",
  },
  {
    step: "06",
    title: "Ongoing Royalties",
    description: "Earn royalties on every sale, paid directly and transparently.",
  },
];

export function BooksBenefits() {
  return (
    <section className="border-b border-brand-line bg-brand-tint-blue py-20 md:py-28">
      <div className="container-hapi">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
            Why Publish With Us
          </p>
          <h2 className="font-serif text-3xl text-brand-ink md:text-4xl">
            A Publishing Partner Built for Authors
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-lg border border-brand-line bg-white p-6">
              <h3 className="font-heading text-base font-bold text-brand-ink">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-body">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BooksProcess() {
  return (
    <section className="border-b border-brand-line bg-brand-surface-alt py-20 md:py-28">
      <div className="container-hapi">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
            Our Publishing Process
          </p>
          <h2 className="font-serif text-3xl text-brand-ink md:text-4xl">
            From Manuscript to Market
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((p) => (
            <div key={p.step} className="rounded-xl border border-brand-line bg-white p-6">
              <span className="font-serif text-3xl text-brand-primary/30">{p.step}</span>
              <h3 className="mt-2 font-heading text-base font-bold text-brand-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-body">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BooksSubmission() {
  return (
    <section className="bg-brand-tint-rose py-20 md:py-28">
      <div className="container-hapi">
        <div className="mx-auto max-w-3xl rounded-2xl border border-brand-line bg-white p-8 md:p-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
            Submit Your Proposal
          </p>
          <h2 className="font-serif text-3xl text-brand-ink">Ready to Publish Your Book?</h2>
          <p className="mt-4 text-brand-body">
            Our editorial team will review your submission and aim to respond
            within <strong className="text-brand-ink">4–8 weeks</strong> with
            initial feedback and next steps. We charge no upfront reading
            fees or submission charges. We only proceed with projects we
            truly believe have strong academic or scholarly potential and
            market fit.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-brand-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Submit To
              </p>
              <a
                href="mailto:HAPIbooks@hapiacademia.com"
                className="mt-1 block text-sm font-semibold text-brand-primary hover:text-brand-primary-dark"
              >
                HAPIbooks@hapiacademia.com
              </a>
            </div>
            <div className="rounded-lg bg-brand-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Proposal Forms
              </p>
              <p className="mt-1 text-sm text-brand-body">
                Book Series Proposal Form &amp; Book Proposal Form (Word format)
              </p>
            </div>
          </div>

          <a
            href="mailto:HAPIbooks@hapiacademia.com"
            className="mt-8 inline-block rounded-md bg-brand-primary px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark"
          >
            Submit Your Manuscript
          </a>
        </div>
      </div>
    </section>
  );
}
