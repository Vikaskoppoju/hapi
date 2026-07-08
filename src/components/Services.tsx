import Reveal from "@/components/Reveal";

const services = [
  {
    title: "Bioinformatics & Computational Biology",
    description:
      "Cutting-edge computational solutions for genomics, transcriptomics, and proteomics research.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Editing & Translating",
    description:
      "English editing, educational, and translating services to bring manuscripts to publication-ready standard.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Conferences & Symposia",
    description:
      "Academic conferences, symposia, and research events connecting scholars worldwide.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Career Counselling",
    description:
      "Guiding students, researchers, and professionals toward meaningful academic pathways.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Author Coaching & Writing Support",
    description:
      "Support for writers, researchers, and scholars at every stage of the publication journey.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Career Strategy & Growth",
    description:
      "Helping individuals and organizations navigate academic and professional growth with clarity.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="container-hapi">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Our Services
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-brand-ink md:text-5xl">
              Everything Rigorous Scholarship Requires
            </h2>
            <p className="mt-5 text-lg text-brand-body">
              Beyond publishing, we support the full academic journey — from
              research and writing to career growth.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 120}>
              <a
                href="/services"
                className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-line/70 bg-white"
              >
                <div className="img-zoom relative h-52">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-heading text-lg font-bold tracking-tight text-brand-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-body">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
                    Learn more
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
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
