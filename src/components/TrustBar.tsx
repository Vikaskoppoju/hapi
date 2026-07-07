const highlights = [
  "Multidisciplinary Journals",
  "Transparent Peer Review",
  "Ethical Publishing Standards",
  "Global Digital Accessibility",
  "Dedicated Author Support",
];

export default function TrustBar() {
  return (
    <section className="border-b border-brand-line bg-white py-8">
      <div className="container-hapi">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-wider text-brand-muted">
          An Independent, International Scholarly Publisher
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {highlights.map((name) => (
            <span
              key={name}
              className="flex items-center gap-2 text-sm font-semibold text-brand-body"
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
