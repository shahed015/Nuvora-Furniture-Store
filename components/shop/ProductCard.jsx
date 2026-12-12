import Image from "next/image";
import Link from "next/link";
import { getCategoryLabel } from "@/data/products";
import { formatPrice } from "@/lib/format";

/* The detail page (/collection/[slug]) is built in a later step. */
export default function ProductCard({ product, priority = false }) {
  const {
    slug,
    name,
    category,
    material,
    price,
    badge,
    rating,
    description,
    colors,
    image,
  } = product;

  return (
    <Link href={`/collection/${slug}`} className="group block">
      <article>
        <div className="relative aspect-20/17 overflow-hidden rounded-sm bg-taupe-9/40">
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />

          {badge && (
            <span className="absolute top-3 left-3 rounded-full bg-primary-14 px-3 py-1.5 text-[11px] leading-none font-semibold tracking-[0.04em] text-white-1 uppercase">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between gap-4">
          <h3 className="text-base tracking-[-0.01em] text-primary-14 transition-colors group-hover:text-primary-17">
            {name}
          </h3>
          <p className="flex-none text-xl tracking-[-0.02em] text-primary-14">
            {formatPrice(price)}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-xs font-semibold tracking-wider text-primary-17 uppercase">
            {getCategoryLabel(category)} · {material}
          </p>
          <p className="flex flex-none items-center gap-1 text-[13px] text-secondary-10">
            <span aria-hidden="true" className="text-primary-14">
              ★
            </span>
            {rating.toFixed(1)}
            <span className="sr-only"> out of 5</span>
          </p>
        </div>

        <p className="mt-2 truncate text-[13px] tracking-[-0.01em] text-secondary-10">
          {description}
        </p>

        <ul
          aria-label="Available finishes"
          className="mt-2.5 flex items-center gap-1.5"
        >
          {colors.map(({ name: colorName, hex }) => (
            <li
              key={colorName}
              title={colorName}
              className="size-4 rounded-full border border-black/10"
              style={{ backgroundColor: hex }}
            >
              <span className="sr-only">{colorName}</span>
            </li>
          ))}
        </ul>
      </article>
    </Link>
  );
}
