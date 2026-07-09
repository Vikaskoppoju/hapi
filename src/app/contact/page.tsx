import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { Footer } from "@/components/CtaFooter";

export const metadata: Metadata = {
  title: "Contact Us – Hikmah Academia Publishing Institute",
  description:
    "Get in touch with Hikmah Academia Publishing Institute for journal submissions, book publishing, editorial services, conferences, or academic collaborations.",
};

const locations = [
  { name: "United Arab Emirates", tint: "bg-brand-surface-alt", accent: "text-brand-primary" },
  { name: "Malaysia", tint: "bg-brand-tint-teal", accent: "text-accent-teal" },
  { name: "Saudi Arabia", tint: "bg-brand-tint-amber", accent: "text-accent-amber" },
  { name: "United Kingdom", tint: "bg-brand-tint-blue", accent: "text-accent-blue" },
  { name: "India", tint: "bg-brand-tint-rose", accent: "text-accent-rose" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Get in Touch"
          title="Contact Us"
          description="Hikmah Academia Publishing Institute is committed to supporting authors, researchers, and institutions throughout their publishing journey. Our team will respond promptly with guidance tailored to your needs."
          image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Writing desk with letters, envelopes, and a fountain pen"
          accent="rose"
          chip={{ value: "5", label: "Global Offices" }}
          bandQuote="Supporting authors, researchers, and institutions throughout their publishing journey."
        />

        {/* Global presence strip */}
        <section className="border-y border-brand-line bg-white py-14">
          <div className="container-hapi">
            <Reveal>
              <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.22em] text-brand-muted">
                A Presence Across Five Countries
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
              {locations.map((loc, i) => (
                <Reveal key={loc.name} delay={i * 90} variant="scale">
                  <div
                    className={`card-lift flex h-full min-h-[120px] flex-col justify-between rounded-2xl p-5 ${loc.tint}`}
                  >
                    <span className={`text-[10px] font-bold uppercase tracking-[0.18em] ${loc.accent}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-serif text-lg leading-tight tracking-tight text-brand-ink">
                      {loc.name}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-brand-surface py-24 md:py-28">
          <div className="animate-mesh pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-brand-tint-rose blur-3xl" />

          <div className="container-hapi relative grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            {/* Contact details */}
            <div className="space-y-5">
              <Reveal variant="left">
                <div className="card-lift rounded-3xl border border-brand-line/70 bg-white p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint-rose text-accent-rose">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                    Email
                  </p>
                  <a
                    href="mailto:info@hapiacademia.com"
                    className="mt-1.5 block font-heading text-lg font-bold text-brand-primary transition-colors hover:text-brand-primary-dark"
                  >
                    info@hapiacademia.com
                  </a>
                </div>
              </Reveal>

              <Reveal delay={120} variant="left">
                <div className="card-lift rounded-3xl border border-brand-line/70 bg-white p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint-rose text-accent-rose">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M8 10h8M8 14h5M21 12a9 9 0 11-4.4-7.7L21 3l-1.3 4.4A8.96 8.96 0 0121 12z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                    Inquiries
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-body">
                    Journal submissions, book publishing, editorial services,
                    conferences, and academic collaborations.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <Reveal delay={200} variant="right">
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
