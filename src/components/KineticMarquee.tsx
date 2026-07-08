const row1 = [
  "Materials Science",
  "Plant Physiology",
  "Biomedical Discovery",
  "Social Sciences",
  "Computing Systems",
  "Surface Science",
  "Pharmacotherapy",
];

const row2 = [
  "Open Access",
  "Peer Reviewed",
  "Multidisciplinary",
  "Ethical Publishing",
  "Global Reach",
  "Author First",
];

export default function KineticMarquee() {
  const r1 = [...row1, ...row1];
  const r2 = [...row2, ...row2];

  return (
    <section className="overflow-hidden border-y border-brand-line bg-white py-10">
      <div className="marquee-mask">
        <div className="animate-marquee flex w-max items-center gap-10">
          {r1.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex shrink-0 items-center gap-10 font-serif text-4xl italic tracking-tight text-brand-ink/80 md:text-5xl"
            >
              {name}
              <span className="h-2 w-2 rounded-full bg-brand-primary/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-mask mt-6">
        <div className="animate-marquee-rev flex w-max items-center gap-10">
          {r2.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-outline flex shrink-0 items-center gap-10 font-heading text-4xl font-extrabold uppercase tracking-tight md:text-5xl"
            >
              {name}
              <span className="h-2 w-2 rounded-full bg-brand-ink/20" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
