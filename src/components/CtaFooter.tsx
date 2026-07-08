import Reveal from "@/components/Reveal";

export function Cta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-dark">
      {/* Decorative rings */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[420px] w-[420px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

      <div className="container-hapi relative py-24 text-center md:py-28">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-serif text-4xl leading-tight tracking-tight text-white md:text-5xl">
            Ready to Publish Your Research?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
            Join a growing community of scholars publishing
            multidisciplinary, open-access research with Hikmah Academia.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@hapiacademia.com"
              className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand-primary shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Submit Manuscript
            </a>
            <a
              href="/services"
              className="rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Explore Services
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const socials = [
  { label: "Facebook", href: "#" },
  { label: "X (Twitter)", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-brand-dark to-brand-dark-alt text-white/60">
      <div className="container-hapi py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-primary-dark font-heading text-base font-bold text-white">
                H
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-base font-bold text-white">
                  Hikmah Academia
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  Publishing Institute
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Publishing Insight. Cultivating Wisdom.
            </p>
          </div>

          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="/" className="transition-colors hover:text-white">Home</a></li>
              <li><a href="/journals" className="transition-colors hover:text-white">Journals</a></li>
              <li><a href="/books" className="transition-colors hover:text-white">Books</a></li>
              <li><a href="/services" className="transition-colors hover:text-white">Services</a></li>
              <li><a href="/contact" className="transition-colors hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Locations
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>United Arab Emirates</li>
              <li>Malaysia</li>
              <li>United Kingdom</li>
              <li>Saudi Arabia</li>
              <li>India</li>
            </ul>
          </div>

          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Contact
            </p>
            <a
              href="mailto:info@hapiacademia.com"
              className="mt-5 block text-sm transition-colors hover:text-white"
            >
              info@hapiacademia.com
            </a>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs transition-all duration-300 hover:border-white/50 hover:bg-white/5 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7 text-center text-xs text-white/40">
          Copyright © {new Date().getFullYear()} hapiacademia. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
