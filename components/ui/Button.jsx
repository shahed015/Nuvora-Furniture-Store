import Link from "next/link";

const base =
  "inline-flex items-center justify-center rounded-full font-medium tracking-tight whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white-1";

const variants = {
  glass:
    "border border-white-20-15 bg-white-10-4 text-white-1 backdrop-blur-lg hover:bg-white-20-15",
  light: "bg-white-1 text-primary-14 hover:bg-cream-11",
  dark: "bg-primary-14 text-white-1 hover:bg-dark-7",
};

const sizes = {
  xs: "h-10 text-sm",
  sm: "h-12 text-sm sm:text-[15px]",
  md: "h-16 text-[17px]",
};

export default function Button({
  children,
  href,
  variant = "light",
  size = "md",
  icon,
  collapseLabel = false,
  className = "",
  ...props
}) {
  let padding;
  if (!icon) {
    padding = size === "xs" ? "px-5" : size === "sm" ? "px-5 sm:px-7" : "px-7";
  } else if (collapseLabel) {
    padding = "p-2 lg:pl-7";
  } else {
    padding = size === "sm" ? "pl-5 pr-2 sm:pl-7" : "pl-7 pr-2";
  }

  const gap = collapseLabel ? "gap-0 lg:gap-5" : "gap-5";

  const classes = [
    base,
    variants[variant],
    sizes[size],
    padding,
    gap,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className={collapseLabel ? " sr-only lg:not-sr-only" : ""}>
        {children}
      </span>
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
