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
    <section className="bg-brand-surface py-20 md:py-28">
      <div className="container-hapi">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-48 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-lg font-bold leading-snug text-brand-ink">
                  {service.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-body">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
