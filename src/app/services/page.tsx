import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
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
        <PageHero
          eyebrow="Our Services"
          title="Services"
          description="Hikmah Academia Publishing Institute offers comprehensive academic publishing and scholarly support services designed to empower researchers, authors, and institutions worldwide."
          image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Team collaborating around a table with laptops and notes"
          accent="teal"
          chip={{ value: "6", label: "Specialist Services" }}
          bandQuote="Designed to empower researchers, authors, and institutions worldwide."
        />
        <ServicesDetail />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
