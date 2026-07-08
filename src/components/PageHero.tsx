import Reveal from "@/components/Reveal";

type Accent = "violet" | "blue" | "amber" | "teal" | "rose";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accent?: Accent;
  chip?: { value: string; label: string };
};

const accents: Record<
  Accent,
  { eyebrow: string; blob: string; chipBg: string; gradient: string }
> = {
  violet: {
    eyebrow: "text-brand-primary",
    blob: "from-brand-surface-alt via-brand-tint-blue to-transparent",
    chipBg: "bg-brand-primary",
    gradient: "from-brand-primary via-brand-primary-dark to-brand-primary",
  },
  blue: {
    eyebrow: "text-accent-blue",
    blob: "from-brand-tint-blue via-brand-surface-alt to-transparent",
    chipBg: "bg-accent-blue",
    gradient: "from-accent-blue via-brand-primary to-accent-blue",
  },
  amber: {
    eyebrow: "text-accent-amber",
    blob: "from-brand-tint-amber via-brand-tint-rose to-transparent",
    chipBg: "bg-accent-amber",
    gradient: "from-accent-amber via-brand-primary to-accent-amber",
  },
  teal: {
    eyebrow: "text-accent-teal",
    blob: "from-brand-tint-teal via-brand-tint-blue to-transparent",
    chipBg: "bg-accent-teal",
    gradient: "from-accent-teal via-brand-primary to-accent-teal",
  },
  rose: {
    eyebrow: "text-accent-rose",
    blob: "from-brand-tint-rose via-brand-surface-alt to-transparent",
    chipBg: "bg-accent-rose",
    gradient: "from-accent-rose via-brand-primary to-accent-rose",
  },
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  accent = "violet",
  chip,
}: PageHeroProps) {
  const a = accents[accent];

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className={`pointer-events-none absolute -top-32 -left-32 h-[520px] w-[720px] rounded-full bg-gradient-to-br ${a.blob} blur-3xl`}
      />

      <div className="container-hapi relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        {/* Copy */}
        <div>
          <Reveal variant="blur">
            <p
              className={`mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${a.eyebrow}`}
            >
              <span className={`h-1.5 w-6 rounded-full ${a.chipBg}`} />
              {eyebrow}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-brand-ink md:text-6xl lg:text-7xl">
              <span
                className={`animate-gradient-pan bg-gradient-to-r ${a.gradient} bg-clip-text text-transparent`}
              >
                {title}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-brand-body">
              {description}
            </p>
          </Reveal>
        </div>

        {/* Image */}
        <Reveal variant="right" delay={200}>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_28px_72px_rgba(20,24,31,0.2)]">
              <img
                src={image}
                alt={imageAlt}
                className="animate-kenburns h-[340px] w-full object-cover md:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
            </div>

            {chip && (
              <div className="animate-float absolute -bottom-6 left-8 rounded-2xl border border-white/50 bg-white/95 px-6 py-4 shadow-xl backdrop-blur-lg">
                <p className="font-serif text-3xl text-brand-ink">{chip.value}</p>
                <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                  {chip.label}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
