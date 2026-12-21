import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Bento } from "@/components/Bento";
import { Projects } from "@/components/Projects";
import { CurrentlyBoard } from "@/components/CurrentlyBoard";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="flex-1">
      <Hero />
      <Marquee />
      <Bento />
      <Projects />
      <CurrentlyBoard />
      <Contact />
      <Footer />
    </main>
  );
}