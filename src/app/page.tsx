import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Principles } from "@/components/Principles";
import { Ribbon } from "@/components/Ribbon";
import { Stats } from "@/components/Stats";
import { Toolkit } from "@/components/Toolkit";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ribbon />
        <About />
        <Stats />
        <Expertise />
        <Experience />
        <Principles />
        <Education />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
