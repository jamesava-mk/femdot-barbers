import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import aboutImage from "../assets/hero.webp";

function About() {
  return (
    <section id="about" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img
              src={aboutImage}
              alt="Barbershop interior and grooming atmosphere"
              className="aspect-[4/5] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <SectionHeading
              eyebrow="ABOUT FEMDOT"
              title="More than a haircut."
              description="Femdot is built around precision, consistency and the confidence that comes from leaving the chair looking your best."
            />

            <p className="mt-4 text-sm text-[var(--color-muted)]">
              A considered approach to modern grooming.
            </p>
          </motion.div>
        </div>

        <p
          className="mt-16 text-center text-xl text-[var(--color-dark)] sm:text-2xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The difference is in the details.
        </p>
      </Container>
    </section>
  );
}

export default About;