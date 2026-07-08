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
  "United Arab Emirates",
  "Malaysia",
  "Saudi Arabia",
  "United Kingdom",
  "India",
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Get in Touch"
          title="Contact Us"
          description="Hikmah Academia Publishing Institute is committed to supporting authors, researchers, and institutions throughout their publishing journey. If you have inquiries related to journal submissions, book publishing, editorial services, conferences, or academic collaborations, please feel free to contact us. Our team will respond promptly with guidance tailored to your needs."
          image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Writing desk with letters, envelopes, and a fountain pen"
          accent="rose"
          chip={{ value: "5", label: "Global Offices" }}
        />

        <section className="relative overflow-hidden bg-brand-surface py-24 md:py-28">
          <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-brand-tint-blue blur-3xl" />

          <div className="container-hapi relative grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            {/* Contact details */}
            <div className="space-y-5">
              <Reveal variant="left">
                <div className="card-lift rounded-3xl border border-brand-line/70 bg-white p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface-alt text-brand-primary">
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
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface-alt text-brand-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                    Address
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {locations.map((loc) => (
                      <li key={loc} className="flex items-center gap-2.5 text-sm text-brand-body">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                        {loc}
                      </li>
                    ))}
                  </ul>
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
