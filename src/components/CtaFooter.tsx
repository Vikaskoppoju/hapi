export function Cta() {
  return (
    <section id="contact" className="bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-dark">
      <div className="container-hapi py-20 text-center">
        <h2 className="font-serif text-3xl text-white md:text-4xl">
          Ready to Publish Your Research?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80">
          Join a growing community of scholars publishing multidisciplinary,
          open-access research with Hikmah Academia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:info@hapiacademia.com"
            className="rounded-md bg-white px-8 py-3.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-surface"
          >
            Submit Manuscript
          </a>
          <a
            href="#services"
            className="rounded-md border border-white px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-primary"
          >
            Explore Services
          </a>
        </div>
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
    <footer className="bg-gradient-to-b from-brand-dark to-brand-dark-alt text-white/70">
      <div className="container-hapi py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-heading text-lg font-bold text-white">
              Hikmah Academia
            </p>
            <p className="mt-1 text-sm">Publishing Institute</p>
            <p className="mt-4 text-sm">
              Publishing Insight. Cultivating Wisdom.
            </p>
          </div>

          <div>
            <p className="font-heading text-sm uppercase tracking-wide text-white">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/journals" className="hover:text-white">Journals</a></li>
              <li><a href="/books" className="hover:text-white">Books</a></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/contact" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm uppercase tracking-wide text-white">
              Locations
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>United Arab Emirates</li>
              <li>Malaysia</li>
              <li>United Kingdom</li>
              <li>Saudi Arabia</li>
              <li>India</li>
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm uppercase tracking-wide text-white">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>info@hapiacademia.com</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs hover:border-white/40 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs">
          Copyright © {new Date().getFullYear()} hapiacademia. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
