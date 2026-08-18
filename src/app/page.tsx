import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Work from "@/components/work/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Work />
      </main>
    </>
  );
}
