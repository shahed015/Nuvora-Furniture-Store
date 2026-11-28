"use client";

import Image from "next/image";
import Button from "../ui/Button";

export default function FeaturedProductCard({
  product,
  viewHref = "#collection-section",
  onAddToCart,
  className = "",
}) {
  const { name, category, price, tagline, image } = product;

  return (
    <article
      className={`w-full rounded-3xl border border-white-20-15 bg-white-10-4 p-4 text-white-1 backdrop-blur-2xl lg:max-w-84 ${className}`}
    >
      <div className="flex items-center gap-4">
        <div className="relative size-20 flex-none overflow-hidden rounded-2xl">
          <Image
            src={image}
            alt={name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-[22px] leading-tight font-medium tracking-[-0.03em]">
            {name}
          </h3>
          <span className="text-xs font-medium tracking-wide text-white-60-2 uppercase">
            {category}
          </span>
          <span className="mt-1 text-xl font-semibold tracking-tight">
            ${price.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      <p className="mt-4 text-[15px] tracking-tight text-white-75-6">
        {tagline}
      </p>

      <div className="mt-4 flex flex-wrap gap-2.5">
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
