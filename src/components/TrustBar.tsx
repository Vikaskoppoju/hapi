const highlights = [
  "Multidisciplinary Journals",
  "Transparent Peer Review",
  "Ethical Publishing Standards",
  "Global Digital Accessibility",
  "Dedicated Author Support",
  "Open Access Publishing",
];

export default function TrustBar() {
  const row = [...highlights, ...highlights];

  return (
    <section className="border-y border-brand-line bg-white py-7">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-12">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex shrink-0 items-center gap-3 font-heading text-sm font-bold uppercase tracking-[0.14em] text-brand-ink/50"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
