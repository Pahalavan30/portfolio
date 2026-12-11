import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import FeaturedProject from "@/components/FeaturedProject";
import Projects from "@/components/Projects";
// import Certifications from "@/components/Certifications"; // re-enable once certifications are earned
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        {/* <Certifications /> */}
      </main>
      <Contact />
    </>
  );
}
