const values = [
  {
    title: "Multidisciplinary Journals",
    description: "A broad portfolio of journals spanning materials science, plant sciences, computing, medicine, and the social sciences.",
  },
  {
    title: "Transparent Peer Review",
    description: "Every submission is evaluated through a clear, rigorous peer-review process before publication.",
  },
  {
    title: "Ethical Publishing Standards",
    description: "We uphold strict standards of research integrity and publishing ethics across every title we publish.",
  },
  {
    title: "Dedicated Author Support",
    description: "Authors are supported end-to-end, from manuscript preparation through to global dissemination.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-brand-line bg-brand-tint-blue py-20 md:py-28">
      <div className="container-hapi grid gap-16 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
            About Hikmah Academia
          </p>
          <h2 className="font-serif text-3xl text-brand-ink md:text-4xl">
            An Independent, International Scholarly Publisher
          </h2>
          <p className="mt-6 max-w-xl text-brand-body">
            Hikmah Academia Publishing Institute is dedicated to the
            dissemination of high-quality, peer-reviewed research through
            multidisciplinary journals, transparent peer review, and ethical
            publishing standards — supported by modern publishing technology
            and global digital accessibility.
          </p>

          <div className="mt-10 grid gap-6 border-t border-brand-line pt-8 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-primary">
                Mission
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-body">
                Provide a reputable, peer-reviewed academic platform for
                researchers, scholars, professors, and students to publish
                original, high-quality research that contributes to academic
                discourse.
              </p>
            </div>
            <div className="rounded-lg bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-primary">
                Vision
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-body">
                To become a globally respected academic publishing institute
                that promotes ethical scholarship, interdisciplinary
                research, and the dissemination of high-quality knowledge.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-lg border border-brand-line bg-white p-6 transition-colors hover:border-brand-primary/40 hover:shadow-md"
            >
              <h3 className="font-heading text-base font-bold text-brand-ink">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-body">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
