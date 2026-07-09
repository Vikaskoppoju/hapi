import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import JournalsDirectory from "@/components/JournalsDirectory";
import { Cta, Footer } from "@/components/CtaFooter";

export const metadata: Metadata = {
  title: "Journals – Hikmah Academia Publishing Institute",
  description:
    "Browse Hikmah Academia's 14 multidisciplinary, peer-reviewed, open-access journals across materials science, plant sciences, computing, medicine, and the social sciences.",
};

export default function JournalsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Peer-Reviewed Portfolio"
          title="Journals"
          description="At Hikmah Academia Publishing Institute, our academic journals provide a global platform for the dissemination of high-quality, peer-reviewed research across a wide range of disciplines."
          image="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Grand library reading hall lined with books"
          accent="blue"
          chip={{ value: "14", label: "Active Journals" }}
          bandQuote="A global platform for the dissemination of high-quality, peer-reviewed research."
        />
        <JournalsDirectory />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
