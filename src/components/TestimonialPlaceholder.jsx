function TestimonialPlaceholder() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center py-12 text-center">
      <div
        className="flex items-center gap-1 text-[var(--color-accent)]"
        aria-label="5 out of 5 stars"
      >
        <span aria-hidden="true">★</span>
        <span aria-hidden="true">★</span>
        <span aria-hidden="true">★</span>
        <span aria-hidden="true">★</span>
        <span aria-hidden="true">★</span>
      </div>

      <blockquote className="mt-5 text-2xl font-medium leading-relaxed text-[var(--color-dark)] sm:text-3xl">
        “wow”
      </blockquote>

      <p className="mt-4 text-xs font-medium uppercase tracking-widest text-[var(--color-muted)]">
        Verified customer review
      </p>
    </div>
  );
}

export default TestimonialPlaceholder;