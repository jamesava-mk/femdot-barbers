function FeatureCard({ number, title, description }) {
  return (
    <article className="border-b border-neutral-200 pb-6">
      <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
        {number}
      </span>

      <h3 className="mt-2 text-lg font-semibold text-[var(--color-dark)]">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
        {description}
      </p>
    </article>
  );
}

export default FeatureCard;