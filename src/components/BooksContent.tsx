import Reveal from "@/components/Reveal";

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
    <section className="relative overflow-hidden bg-brand-surface py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-brand-tint-blue blur-3xl" />

      <div className="container-hapi relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal variant="left">
            <div className="img-zoom relative rounded-[2rem] shadow-[0_24px_64px_rgba(20,24,31,0.16)]">
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80"
                alt="Stack of open books"
                className="h-[440px] w-full rounded-[2rem] object-cover"
              />
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-brand-dark/30 to-transparent" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Why Publish With Us
              </p>
              <h2 className="font-serif text-4xl leading-tight tracking-tight text-brand-ink md:text-5xl">
                A Publishing Partner Built for Authors
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 80} variant="right">
                  <div className="card-lift h-full rounded-2xl border border-brand-line/70 bg-white p-5">
                    <h3 className="font-heading text-sm font-bold text-brand-ink">{b.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-body">
                      {b.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BooksProcess() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-hapi">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Our Publishing Process
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-brand-ink md:text-5xl">
              From Manuscript to Market
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={(i % 3) * 140} variant="blur">
              <div className="card-lift group relative h-full overflow-hidden rounded-3xl border border-brand-line/70 bg-white p-8">
                <span className="font-serif text-5xl text-brand-primary/15 transition-colors duration-500 group-hover:text-brand-primary/30">
                  {p.step}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold tracking-tight text-brand-ink">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-body">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BooksSubmission() {
  return (
    <section className="relative overflow-hidden bg-brand-surface py-24 md:py-28">
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-brand-tint-rose blur-3xl" />

      <div className="container-hapi relative">
        <Reveal variant="scale">
          <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] border border-brand-line/70 bg-white shadow-[0_24px_64px_rgba(20,24,31,0.1)] md:grid-cols-[1fr_1.4fr]">
            <div className="img-zoom relative hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80"
                alt="Grand library reading hall"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
            </div>

            <div className="p-8 md:p-12">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Submit Your Proposal
              </p>
              <h2 className="font-serif text-3xl tracking-tight text-brand-ink">
                Ready to Publish Your Book?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-brand-body">
                Our editorial team will review your submission and aim to
                respond within <strong className="text-brand-ink">4–8 weeks</strong> with
                initial feedback and next steps. We charge no upfront reading
                fees or submission charges.
              </p>

              <div className="mt-6 space-y-3">
                <div className="rounded-xl bg-brand-surface p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                    Submit To
                  </p>
                  <a
                    href="mailto:HAPIbooks@hapiacademia.com"
                    className="mt-1 block text-sm font-semibold text-brand-primary hover:text-brand-primary-dark"
                  >
                    HAPIbooks@hapiacademia.com
                  </a>
                </div>
                <div className="rounded-xl bg-brand-surface p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                    Proposal Forms
                  </p>
                  <p className="mt-1 text-sm text-brand-body">
                    Book Series Proposal Form &amp; Book Proposal Form (Word format)
                  </p>
                </div>
              </div>

              <a
                href="mailto:HAPIbooks@hapiacademia.com"
                className="mt-7 inline-block rounded-full bg-brand-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-dark"
              >
                Submit Your Manuscript
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
