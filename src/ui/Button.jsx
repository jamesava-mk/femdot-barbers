const baseClasses =
  "inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

const variantClasses = {
  primary: "bg-neutral-900 text-white hover:bg-neutral-800",
  secondary:
    "bg-neutral-50 text-neutral-900 border border-neutral-200 hover:bg-neutral-100",
  ghost: "bg-transparent text-neutral-900 hover:bg-neutral-100",
};

function Button({
  children,
  className = "",
  variant = "primary",
  href,
  type = "button",
  ...rest
}) {
  const classes =
    `${baseClasses} ${variantClasses[variant] ?? variantClasses.primary} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;