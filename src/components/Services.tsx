const services = [
  {
    title: "Bioinformatics & Computational Biology",
    description:
      "Advanced bioinformatics and computational biology services supporting data-driven research across the life sciences.",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8M12 8v8" strokeLinecap="round" /></>,
  },
  {
    title: "Editing & Translating",
    description:
      "English editing, educational, and translating services to bring manuscripts to publication-ready standard.",
    icon: <path d="M12 20l-7 2 2-7L18.5 3.5a2.1 2.1 0 013 3L10 18l-2 2z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Conferences & Symposia",
    description:
      "Academic conferences, symposia, and research events that connect scholars and showcase emerging work.",
    icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" strokeLinecap="round" /></>,
  },
  {
    title: "Career Counselling",
    description:
      "Career counselling and professional development services tailored to researchers and academics.",
    icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" strokeLinecap="round" /></>,
  },
  {
    title: "Author Coaching & Writing Support",
    description:
      "One-on-one coaching and writing support to help authors develop and strengthen their manuscripts.",
    icon: <path d="M4 19.5A2.5 2.5 0 016.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Career Strategy & Growth",
    description:
      "Career strategy and professional growth services to guide researchers through their academic journey.",
    icon: <path d="M3 17l6-6 4 4 8-8M21 7v6h-6" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

export default function Services() {
  return (
    <section id="services" className="border-b border-brand-line bg-brand-surface-alt py-20 md:py-28">
      <div className="container-hapi">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
            Our Services
          </p>
          <h2 className="font-serif text-3xl text-brand-ink md:text-4xl">
            Everything Rigorous Scholarship Requires
          </h2>
          <p className="mt-4 text-brand-body">
            Beyond publishing, we support the full academic journey — from
            research and writing to career growth.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-brand-line bg-brand-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white p-8 transition-colors hover:bg-brand-surface-alt/60"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-brand-surface-alt text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  {service.icon}
                </svg>
              </div>
              <h3 className="font-heading text-lg font-bold text-brand-ink">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-body">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
