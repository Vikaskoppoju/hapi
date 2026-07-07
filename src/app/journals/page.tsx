import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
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
        <section className="border-b border-brand-line bg-gradient-to-b from-brand-surface to-white py-16 md:py-20">
          <div className="container-hapi text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              14 Journals
            </p>
            <h1 className="font-serif text-4xl text-brand-ink md:text-5xl">
              Journals
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-body md:text-lg">
              At Hikmah Academia Publishing Institute, our academic journals
              provide a global platform for the dissemination of
              high-quality, peer-reviewed research across a wide range of
              disciplines.
            </p>
          </div>
        </section>

        <JournalsDirectory />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
