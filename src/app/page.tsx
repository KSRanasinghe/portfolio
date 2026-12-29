import ScrollReveal from "@/components/scroll-reveal";
import About from "@/components/sections/about";
import Certificates from "@/components/sections/certificates";
import Contact from "@/components/sections/contact";
import CoreStack from "@/components/sections/core-stack";
import Education from "@/components/sections/education";
import Experience from "@/components/sections/experience";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import TechStack from "@/components/sections/tech-stack";
import { showCertificates } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Education />
      <TechStack />
      <CoreStack />
      {showCertificates && <Certificates />}
      <Contact />
    </main>
  );
}
