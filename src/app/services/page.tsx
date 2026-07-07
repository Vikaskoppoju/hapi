import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ServicesDetail from "@/components/ServicesDetail";
import { Cta, Footer } from "@/components/CtaFooter";

export const metadata: Metadata = {
  title: "Services – Hikmah Academia Publishing Institute",
  description:
    "Comprehensive academic publishing and scholarly support services from Hikmah Academia — bioinformatics, editing, conferences, career counselling, author coaching, and career strategy.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-brand-line bg-gradient-to-b from-brand-surface to-white py-16 md:py-20">
          <div className="container-hapi text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              Our Services
            </p>
            <h1 className="font-serif text-4xl text-brand-ink md:text-5xl">
              Services
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-body md:text-lg">
              Hikmah Academia Publishing Institute offers comprehensive
              academic publishing and scholarly support services designed to
              empower researchers, authors, and institutions worldwide.
            </p>
          </div>
        </section>

        <ServicesDetail />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
