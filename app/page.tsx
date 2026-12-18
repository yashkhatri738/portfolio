import About from "./_components/About";
import { Contact, Footer } from "./_components/Contact";
import Hero from "./_components/Hero";
import Interactions from "./_components/Interactions";
import Marquee from "./_components/Marquee";
import Navbar from "./_components/Navbar";
import Skills from "./_components/Skills";
import Work from "./_components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
      {/* Last, so its scroll triggers measure the page after the work gallery is pinned. */}
      <Interactions />
    </>
  );
}
