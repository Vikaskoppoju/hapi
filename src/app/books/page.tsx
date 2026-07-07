import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { BooksBenefits, BooksProcess, BooksSubmission } from "@/components/BooksContent";
import { Footer } from "@/components/CtaFooter";

export const metadata: Metadata = {
  title: "Books – Hikmah Academia Publishing Institute",
  description:
    "Publish high-quality academic and scholarly books with Hikmah Academia — spanning science, technology, agriculture, environment, and humanities.",
};

export default function BooksPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-brand-line bg-gradient-to-b from-brand-surface to-white py-16 md:py-20">
          <div className="container-hapi text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              Publish a Book With Us
            </p>
            <h1 className="font-serif text-4xl text-brand-ink md:text-5xl">
              Books
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-body md:text-lg">
              Hikmah Academia publishes high-quality academic and scholarly
              books that contribute to research, education, and global
              knowledge dissemination — spanning multidisciplinary fields
              including science, technology, agriculture, environment, and
              humanities. Every title undergoes structured editorial review.
            </p>
          </div>
        </section>

        <BooksBenefits />
        <BooksProcess />
        <BooksSubmission />
      </main>
      <Footer />
    </>
  );
}
