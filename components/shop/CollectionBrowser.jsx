"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import {
  PRICE_RANGES,
  filterProducts,
  getCategoryCounts,
} from "@/data/products";

const categoryOptions = getCategoryCounts().map(({ slug, label, count }) => ({
  id: slug,
  label,
  count,
}));

const priceOptions = PRICE_RANGES.map(({ id, label }) => ({ id, label }));

const groupLabel =
  "text-[11px] font-semibold tracking-[0.06em] text-secondary-10 uppercase";

/* Below lg: a horizontally scrolling row of chips.
   lg and up: a vertical list with an orange dash on the active item. */
function FilterGroup({ title, options, value, onChange, showCount = false }) {
  return (
    <div>
      <p className={groupLabel}>{title}</p>

      <div
        role="group"
        aria-label={title}
        className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 scrollbar-none md:-mx-10 md:px-10 lg:mx-0 lg:mt-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {options.map((option) => {
          const active = option.id === value;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.id)}
              className={`flex shrink-0 items-center justify-between gap-3 rounded-full border px-4 py-2 text-[15px] tracking-[-0.01em] whitespace-nowrap transition-colors lg:w-full lg:rounded-none lg:border-0 lg:px-0 lg:py-2.5 ${
                active
                  ? "border-primary-17 text-primary-17"
                  : "border-taupe-9/60 text-primary-14 hover:text-primary-17"
              }`}
            >
              <span className="flex items-center gap-3">
                {active && (
                  <span
                    aria-hidden="true"
                    className="hidden h-0.75 w-4 bg-primary-17 lg:block"
                  />
                )}
                {option.label}
              </span>

              {showCount && (
                <span className="text-[13px] text-[#87817B]">
                  {option.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function CollectionBrowser() {
  const [category, setCategory] = useState("all");
  const [priceId, setPriceId] = useState("any");
  const [query, setQuery] = useState("");

  const results = useMemo(
    () => filterProducts({ category, priceId, query }),
    [category, priceId, query],
  );

  const reset = () => {
    setCategory("all");
    setPriceId("any");
    setQuery("");
  };

  return (
    <section id="collection-section" className="px-4 pb-24 md:px-10 md:pb-32">
      <div className="grid gap-8 lg:grid-cols-[236px_1fr] lg:items-start lg:gap-12">
        {/* filters */}
        <aside aria-label="Filter products" className="lg:sticky lg:top-28">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
            placeholder="Search"
            className="h-10.5 w-full rounded-2xl border border-[#E4DED6] bg-[#E9E3DC] px-4 text-[15px] text-primary-14 outline-none placeholder:text-secondary-10 focus-visible:border-primary-17"
          />

          <div className="mt-6 lg:mt-7">
            <FilterGroup
              title="Category"
              options={categoryOptions}
              value={category}
              onChange={setCategory}
              showCount
            />
          </div>

          <div className="mt-6 lg:mt-13">
            <FilterGroup
              title="Price"
              options={priceOptions}
              value={priceId}
              onChange={setPriceId}
            />
          </div>
        </aside>

        {/* products */}
        <div>
          <p aria-live="polite" className="sr-only">
            {results.length} {results.length === 1 ? "piece" : "pieces"} shown
          </p>

          {results.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((product, i) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  priority={i < 3}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-taupe-9/60 px-6 py-16 text-center">
              <p className="text-lg text-primary-14">
                Nothing matches that yet.
              </p>
              <p className="mt-1 text-[15px] text-secondary-10">
                Try a different word, category or price.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 inline-flex h-10 items-center rounded-full bg-primary-14 px-6 text-sm font-medium text-white-1 hover:bg-dark-7"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
