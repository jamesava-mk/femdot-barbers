import { motion } from "framer-motion";
import Button from "../ui/Button";
import Container from "../ui/Container";

function FinalCTA() {
  return (
    <section id="final-cta" className="bg-[var(--color-dark)] py-20 sm:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto flex max-w-xl flex-col items-center text-center"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-accent)]">
            READY FOR YOUR NEXT CUT?
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Good grooming starts with a good decision.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Precision, style and confidence — crafted into every cut.
          </p>

          <div className="mt-8">
            <Button
              href="https://wa.me/2348029293831?text=Hi%20Femdot%20Barbers%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              WhatsApp Us
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default FinalCTA;