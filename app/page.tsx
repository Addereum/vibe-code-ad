import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main id="top" className="relative">
      <Nav />
      <Hero />
      <Marquee />
      <Features />
      <Stats />
      <CTA />
      <footer className="border-t border-zinc-800/60 py-10 text-center text-sm text-zinc-600">
        Gebaut von Vibe Code – natürlich. 🧡
      </footer>
    </main>
  );
}
