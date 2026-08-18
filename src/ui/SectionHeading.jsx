function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`.trim()}>
      {eyebrow && (
        <span
          className="text-sm font-medium uppercase tracking-wide text-[var(--color-accent)]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {eyebrow}
        </span>
      )}

      {title && (
        <h2
          className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-500"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;