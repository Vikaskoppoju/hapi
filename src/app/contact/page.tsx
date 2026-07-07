import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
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
        <section className="border-b border-brand-line bg-gradient-to-b from-brand-surface to-white py-16 md:py-20">
          <div className="container-hapi text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl text-brand-ink md:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-body md:text-lg">
              Hikmah Academia Publishing Institute is committed to supporting
              authors, researchers, and institutions throughout their
              publishing journey. If you have inquiries related to journal
              submissions, book publishing, editorial services, conferences,
              or academic collaborations, please feel free to contact us.
              Our team will respond promptly with guidance tailored to your
              needs.
            </p>
          </div>
        </section>

        <section className="bg-brand-tint-blue py-20 md:py-28">
          <div className="container-hapi grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            {/* Contact details */}
            <div className="space-y-5">
              <div className="rounded-2xl border border-brand-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                  Email
                </p>
                <a
                  href="mailto:info@hapiacademia.com"
                  className="mt-2 block font-heading text-lg font-bold text-brand-primary hover:text-brand-primary-dark"
                >
                  info@hapiacademia.com
                </a>
              </div>

              <div className="rounded-2xl border border-brand-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                  Address
                </p>
                <ul className="mt-3 space-y-2">
                  {locations.map((loc) => (
                    <li key={loc} className="flex items-center gap-2 text-sm text-brand-body">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                      {loc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
