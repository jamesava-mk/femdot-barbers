import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import galleryOne from "../assets/gallery-01.webp";
import galleryTwo from "../assets/gallery-02.webp";
import galleryThree from "../assets/gallery-03.webp";

function Gallery() {
  return (
    <section id="gallery" className="overflow-x-hidden bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="GALLERY"
          title="Let the work speak."
          description="A glimpse at the precision, detail and finish we're building the Femdot experience around."
        />
      </Container>

      <div className="mt-16 px-4 sm:px-6 lg:w-screen lg:relative lg:left-1/2 lg:-translate-x-1/2 lg:px-12">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-2 lg:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="overflow-hidden lg:col-span-2 lg:row-span-2"
          >
            <img
              src={galleryOne}
              alt="Barber giving a client a detailed haircut"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-300 hover:scale-105 lg:aspect-auto lg:h-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="overflow-hidden"
          >
            <img
              src={galleryTwo}
              alt="Barber shaping up a Client's beards"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105 lg:h-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="overflow-hidden"
          >
            <img
              src={galleryThree}
              alt="Finished men's haircut with a clean, precise style"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105 lg:h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;