const contactItems = [
  {
  label: "LOCATION",
  value: (
    <a
      href="https://www.google.com/maps/search/?api=1&query=Femdot+Barbers+4+Nosamu+St+Ajegunle+Lagos"
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-[var(--color-accent)]"
    >
      4 Nosamu St, Ajegunle, Lagos 102103
    </a>
  ),
},
  {
    label: "HOURS",
    value: (
      <>
        Monday–Saturday · 9:00 AM–6:00 PM
        <br />
        Sunday · Closed
      </>
    ),
  },
  {
    label: "PHONE",
    value: (
      <a
        href="tel:+2348029293831"
        className="hover:text-[var(--color-accent)]"
      >
        08029293831
      </a>
    ),
  },
  {
    label: "WHATSAPP",
    value: (
      <a
        href="https://wa.me/2348029293831?text=Hi%20Femdot%20Barbers%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[var(--color-accent)]"
      >
        08029293831
      </a>
    ),
  },
];

function ContactInfo() {
  return (
    <dl>
      {contactItems.map((item, index) => (
        <div
          key={item.label}
          className={`py-5 ${
            index !== contactItems.length - 1
              ? "border-b border-neutral-200"
              : ""
          }`}
        >
          <dt className="text-xs font-medium uppercase tracking-widest text-[var(--color-muted)]">
            {item.label}
          </dt>

          <dd className="mt-2 text-lg font-medium text-[var(--color-dark)]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default ContactInfo;