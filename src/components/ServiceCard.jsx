function ServiceCard({ service }) {
  const { name, description, price, duration, featured } = service;

  return (
    <article
      className={`flex flex-col justify-between rounded-lg border p-6 ${
        featured
          ? "border-[var(--color-accent)] bg-neutral-50"
          : "border-neutral-200 bg-white"
      }`}
    >
      <div>
        {featured && (
          <span className="mb-3 inline-block text-xs font-medium uppercase tracking-wide text-[var(--color-accent)]">
            Featured
          </span>
        )}

        <h3 className="text-lg font-semibold text-neutral-900">{name}</h3>

        <p className="mt-2 text-sm leading-relaxed text-neutral-500">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4 text-sm">
        <span className="text-neutral-500">{duration}</span>
        <span className="font-medium text-neutral-900">{price}</span>
      </div>
    </article>
  );
}

export default ServiceCard;