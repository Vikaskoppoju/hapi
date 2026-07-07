import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Publications from "@/components/Publications";
import { Cta, Footer } from "@/components/CtaFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Publications />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
