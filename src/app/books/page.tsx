import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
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
        <PageHero
          eyebrow="Publish a Book With Us"
          title="Books"
          description="Hikmah Academia publishes high-quality academic and scholarly books that contribute to research, education, and global knowledge dissemination — spanning science, technology, agriculture, environment, and humanities. Every title undergoes structured editorial review."
          image="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Open book resting on a stack of hardcovers"
          accent="amber"
          chip={{ value: "4–8 wks", label: "Editorial Response" }}
          bandQuote="High-quality academic and scholarly books that contribute to research, education, and global knowledge."
        />
        <BooksBenefits />
        <BooksProcess />
        <BooksSubmission />
      </main>
      <Footer />
    </>
  );
}
