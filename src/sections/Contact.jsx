import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ContactInfo from "../components/ContactInfo";

function Contact() {
  return (
    <section id="contact" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <SectionHeading
              eyebrow="CONTACT"
              title="Come through."
              description="Visit Femdot Barbers in Ajegunle or get in touch directly to ask about your next cut."
            />

            <div className="mt-6">
              <p className="text-sm text-[var(--color-muted)]">
                Open Monday to Saturday, 9:00 AM to 6:00 PM. Closed Sundays.
              </p>

              <a
                href="https://wa.me/2348029293831?text=Hi%20Femdot%20Barbers%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-md bg-[var(--color-dark)] px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
              >
                Message on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: 0.1,
            }}
            className="rounded-lg border border-neutral-200 px-6 py-8 sm:px-8"
          >
            <ContactInfo />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;