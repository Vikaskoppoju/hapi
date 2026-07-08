import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import KineticMarquee from "@/components/KineticMarquee";
import DisciplineExplorer from "@/components/DisciplineExplorer";
import Bento from "@/components/Bento";
import DarkMission from "@/components/DarkMission";
import NewsEvents from "@/components/NewsEvents";
import Publications from "@/components/Publications";
import { Cta, Footer } from "@/components/CtaFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <KineticMarquee />
        <DisciplineExplorer />
        <Bento />
        <DarkMission />
        <Publications />
        <NewsEvents />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
