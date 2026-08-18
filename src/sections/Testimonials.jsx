import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import TestimonialPlaceholder from "../components/TestimonialPlaceholder";

function Testimonials() {
  return (
    <section id="testimonials" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="TESTIMONIALS"
          title="Let the experience speak."
          description="A few words can say a lot. Here's one of the first customer reactions to the Femdot experience."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-12 rounded-lg border border-neutral-200 px-6 py-10 sm:px-12"
        >
          <TestimonialPlaceholder />
        </motion.div>
      </Container>
    </section>
  );
}

export default Testimonials;