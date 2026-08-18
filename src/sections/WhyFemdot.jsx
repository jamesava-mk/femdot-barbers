import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FeatureCard from "../components/FeatureCard";

const features = [
  {
    number: "01",
    title: "Precision",
    description:
      "Every detail matters, from the first pass of the clippers to the final finish.",
  },
  {
    number: "02",
    title: "Consistency",
    description:
      "A considered standard means you know what kind of experience to expect.",
  },
  {
    number: "03",
    title: "Confidence",
    description:
      "The goal is simple: leave the chair feeling like the best version of yourself.",
  },
];

function WhyFemdot() {
  return (
    <section id="why-femdot" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="WHY FEMDOT"
          title="Good grooming is in the details."
          description="We're designing the Femdot experience around a simple idea: a great cut should feel considered from the moment you walk in to the moment you leave."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {features.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default WhyFemdot;