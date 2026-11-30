"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";

/* Width is controlled by the parent wrapper; the card fills it. */
export default function FeaturedProductCard({
  product,
  viewHref = "#collection-section",
  viewLabel = "View Products",
  onAddToCart,
  className = "",
}) {
  const { name, category, price, tagline, image } = product;

  return (
    <article
      className={`w-full rounded-3xl border border-white-20-15 bg-white-10-4 p-3 text-white-1 backdrop-blur-2xl sm:p-4 ${className}`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="relative size-16 flex-none overflow-hidden rounded-xl sm:size-20 sm:rounded-2xl">
          <Image
            src={image}
            alt={name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-lg leading-tight font-medium tracking-[-0.03em] sm:text-[22px]">
            {name}
          </h3>
          <span className="text-xs font-medium tracking-wide text-white-60-2 uppercase">
            {category}
          </span>
          <span className="mt-0.5 text-lg font-semibold tracking-tight sm:mt-1 sm:text-xl">
            ${price.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm tracking-tight text-white-75-6 sm:mt-4 sm:text-[15px]">
        {tagline}
      </p>

      <div className="mt-3 flex gap-2 sm:mt-4 sm:gap-2.5">
        <Button
          variant="light"
          size="sm"
          className="flex-1"
          onClick={() => onAddToCart?.(product)}
        >
          Add to cart
        </Button>
        <Button variant="dark" size="sm" className="flex-1" href={viewHref}>
          View Products
        </Button>
      </div>
    </article>
  );
}
