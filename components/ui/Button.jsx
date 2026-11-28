import Link from "next/link";

const base = `inline-flex items-center justify-center gap-5 rounded-full font-medium tracking-tight whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white-1`;

const variants = {
  glass:
    "border border-white-20-15 bg-white-10-4 text-white-1 backdrop-blur-lg hover:bg-white-20-15",
  light: "bg-white-1 text-primary-14 hover:bg-cream-11",
  dark: "bg-primary-14 text-white-1 hover:bg-dark-7",
};

const sizes = {
  sm: "h-12 px-7 text-[15px]",
  md: "h-16 px-7 text-[17px]",
};

export default function Button({
  children,
  href,
  variant = "light",
  size = "md",
  icon,
  className = "",
  ...props
}) {
  const classes = [
    base,
    variants[variant],
    sizes[size],
    icon ? "pr-2" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full bg-white-1 text-primary-14"
        >
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
