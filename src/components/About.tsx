import Reveal from "@/components/Reveal";

const values = [
  {
    title: "Multidisciplinary Journals",
    description:
      "A broad portfolio spanning materials science, plant sciences, computing, medicine, and the social sciences.",
  },
  {
    title: "Transparent Peer Review",
    description:
      "Every submission is evaluated through a clear, rigorous peer-review process before publication.",
  },
  {
    title: "Ethical Publishing Standards",
    description:
      "We uphold strict standards of research integrity and publishing ethics across every title we publish.",
  },
  {
    title: "Dedicated Author Support",
    description:
      "Authors are supported end-to-end, from manuscript preparation through to global dissemination.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-surface py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand-tint-blue blur-3xl" />

      <div className="container-hapi relative grid items-center gap-16 lg:grid-cols-2">
        {/* Image side */}
        <Reveal variant="left">
          <div className="relative">
            <div className="img-zoom rounded-[2rem] shadow-[0_24px_64px_rgba(20,24,31,0.16)]">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80"
                alt="Researchers collaborating over an open laptop"
                className="h-[480px] w-full rounded-[2rem] object-cover"
              />
            </div>

            <div className="animate-float absolute -bottom-8 -right-4 max-w-[260px] rounded-2xl border border-white/60 bg-white/95 p-6 shadow-2xl backdrop-blur md:-right-10">
              <p className="font-serif text-xl italic leading-snug text-brand-ink">
                &ldquo;Promoting ethical scholarship and interdisciplinary
                research.&rdquo;
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-primary">
                Our Vision
              </p>
            </div>
          </div>
        </Reveal>

        {/* Copy side */}
        <div>
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              About Hikmah Academia
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-brand-ink md:text-5xl">
              An Independent, International Scholarly Publisher
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-body">
              Dedicated to the dissemination of high-quality, peer-reviewed
              research — providing a reputable platform for researchers,
              scholars, professors, and students to publish original work
              that contributes to academic discourse.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 100}>
                <div className="card-lift h-full rounded-2xl border border-brand-line/70 bg-white p-6">
                  <h3 className="font-heading text-base font-bold text-brand-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-body">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
