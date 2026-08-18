import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

function Services() {
  return (
    <section id="services" className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="SERVICES"
          title="Precision in every detail."
          description="A focused selection of grooming services. Contact Femdot for current pricing and availability."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;