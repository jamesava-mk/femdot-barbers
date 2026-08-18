import Hero from "../sections/Hero";
import SectionDivider from "../components/SectionDivider";
import Services from "../sections/Services";
import About from "../sections/About";
import Gallery from "../sections/Gallery";
import WhyFemdot from "../sections/WhyFemdot";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import FinalCTA from "../sections/FinalCTA";

function Home() {
  return (
    <main>
      <Hero />

      <SectionDivider />

      <Services />

      <About />

      <Gallery />

      <WhyFemdot />

      <Testimonials />

      <Contact />

      <FinalCTA />
    </main>
  );
}

export default Home;