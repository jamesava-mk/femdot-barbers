import { motion } from "framer-motion";
import Button from "../ui/Button";
import Container from "../ui/Container";
import heroImage from "../assets/hero.webp";

function Hero() {
  return (
    <section id="hero" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
              LAGOS · PRECISION GROOMING
            </span>

            <h1 className="mt-4 max-w-xl font-[var(--font-display)] text-5xl leading-[0.95] tracking-[-0.02em] text-[var(--color-dark)] sm:text-6xl lg:text-7xl">
              The art of a clean cut.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-muted)]">
              Precision, style and confidence — crafted into every cut.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                href="https://wa.me/2348029293831?text=Hi%20Femdot%20Barbers%2C%20I%27d%20like%20to%20make%20an%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                WhatsApp Us
              </Button>

              <Button href="#services" variant="ghost">
                Explore Services
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:translate-y-4"
          >
            <img
              src={heroImage}
              alt="Barber giving a client a precise haircut"
              className="aspect-[4/5] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/5]"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;