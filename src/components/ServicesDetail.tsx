import Reveal from "@/components/Reveal";

const services = [
  {
    title: "Advanced Bioinformatics & Computational Biology Services",
    description:
      "Our Bioinformatics Services provide cutting-edge computational solutions for biological and biomedical research. The team specializes in analyzing genomics, transcriptomics, and proteomics datasets using current bioinformatics tools and pipelines.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "English Editing, Educational and Translational Services",
    description:
      "Hikmah Academia Publishing Institute offers a wide range of high-quality services tailored to empower researchers, authors, scholars, students, and professionals — spanning academic publishing, language enhancement, educational support, and translational expertise.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Academic Conferences, Symposia & Research Events",
    description:
      "We organize and host academic conferences, symposia, and workshops that bring together scholars, researchers, and professionals from around the world.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Career Counselling & Professional Development Services",
    description:
      "Our Career Counselling Services are designed to guide students, researchers, and professionals toward meaningful academic and career pathways.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Author Coaching & Writing Support Services",
    description:
      "Our Author Coaching Services are designed to support writers, researchers, and scholars at every stage of their publication journey.",
    image:
      "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Career Strategy & Professional Growth Services",
    description:
      "Our Career Strategy Services help individuals and organizations navigate academic and professional growth with clarity and purpose.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function ServicesDetail() {
  return (
    <section className="relative overflow-hidden bg-brand-surface py-24 md:py-32">
      <div className="animate-mesh pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-brand-tint-teal blur-3xl" />
      <div className="animate-mesh-slow pointer-events-none absolute -right-40 bottom-40 h-[420px] w-[420px] rounded-full bg-brand-tint-blue blur-3xl" />

      <div className="container-hapi relative space-y-20 md:space-y-28">
        {services.map((service, i) => {
          const reversed = i % 2 === 1;
          return (
            <div
              key={service.title}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                reversed ? "lg:[direction:rtl]" : ""
              }`}
            >
              <Reveal variant={reversed ? "right" : "left"} className="lg:[direction:ltr]">
                <div className="img-zoom relative overflow-hidden rounded-[2rem] shadow-[0_28px_72px_rgba(20,24,31,0.18)]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-[320px] w-full object-cover md:h-[380px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/35 to-transparent" />
                  <span className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 font-serif text-lg text-accent-teal backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>

              <Reveal
                variant={reversed ? "left" : "right"}
                delay={150}
                className="lg:[direction:ltr]"
              >
                <div>
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent-teal">
                    Service {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="font-serif text-3xl leading-tight tracking-tight text-brand-ink md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-body">
                    {service.description}
                  </p>
                  <a
                    href="/contact"
                    className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent-teal"
                  >
                    Enquire about this service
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
                  </a>
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
