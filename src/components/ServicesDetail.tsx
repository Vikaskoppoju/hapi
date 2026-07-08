import Reveal from "@/components/Reveal";

const services = [
  {
    title: "Advanced Bioinformatics & Computational Biology Services",
    description:
      "Our Bioinformatics Services provide cutting-edge computational solutions for biological and biomedical research. The team specializes in analyzing genomics, transcriptomics, and proteomics datasets using current bioinformatics tools and pipelines.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "English Editing, Educational and Translational Services",
    description:
      "Hikmah Academia Publishing Institute offers a wide range of high-quality services tailored to empower researchers, authors, scholars, students, and professionals — spanning academic publishing, language enhancement, educational support, and translational expertise.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Academic Conferences, Symposia & Research Events",
    description:
      "We organize and host academic conferences, symposia, and workshops that bring together scholars, researchers, and professionals from around the world.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Career Counselling & Professional Development Services",
    description:
      "Our Career Counselling Services are designed to guide students, researchers, and professionals toward meaningful academic and career pathways.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Author Coaching & Writing Support Services",
    description:
      "Our Author Coaching Services are designed to support writers, researchers, and scholars at every stage of their publication journey.",
    image:
      "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Career Strategy & Professional Growth Services",
    description:
      "Our Career Strategy Services help individuals and organizations navigate academic and professional growth with clarity and purpose.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
  },
];

export default function ServicesDetail() {
  return (
    <section className="relative overflow-hidden bg-brand-surface py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-brand-tint-blue blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-40 h-[400px] w-[400px] rounded-full bg-brand-tint-rose blur-3xl" />

      <div className="container-hapi relative">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 140} variant="scale">
              <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-line/70 bg-white">
                <div className="img-zoom relative h-52">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-heading text-lg font-bold leading-snug tracking-tight text-brand-ink">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-body">
                    {service.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
