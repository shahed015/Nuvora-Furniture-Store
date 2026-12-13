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

/**
 * One filter group, two looks:
 *   below lg : pill chips that wrap onto new rows (no scrolling)
 *   lg+      : vertical list, orange dash on the active item
 *
 * compact: slightly smaller chips (used for the price filter)
 */
function FilterGroup({
  title,
  options,
  value,
  onChange,
  showCount = false,
  compact = false,
}) {
  return (
    <div>
      <p className={groupLabel}>{title}</p>

      <div
        role="group"
        aria-label={title}
        className="mt-3 flex flex-wrap gap-2 lg:mt-4 lg:flex-col lg:gap-0"
      >
        {options.map((option) => {
          const active = option.id === value;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.id)}
              className={`flex items-center gap-2.5 rounded-full border tracking-[-0.01em] whitespace-nowrap transition-colors lg:w-full lg:justify-between lg:rounded-none lg:border-0 lg:px-0 lg:py-2.5 lg:text-[15px] ${
                compact ? "px-3.5 py-1.5 text-[13px]" : "px-4 py-2 text-sm"
              } ${
                active
                  ? "border-primary-17 text-primary-17"
                  : "border-taupe-9/60 text-primary-14 hover:text-primary-17"
              }`}
            >
              <span className="flex items-center gap-3">
                {active && (
                  <span
                    aria-hidden="true"
                    className="hidden h-[3px] w-4 bg-primary-17 lg:block"
                  />
                )}
                {option.label}
              </span>

              {showCount && (
                <span className="text-xs text-[#87817B] lg:text-[13px]">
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
      {/* grid-cols-1 + minmax(0,1fr) + min-w-0 stop wide children (the scrolling
          chip rows) from stretching the whole page on small screens */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[236px_minmax(0,1fr)] lg:items-start lg:gap-12">
        {/* filters */}
        <aside
          aria-label="Filter products"
          className="min-w-0 lg:sticky lg:top-28"
        >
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

          <div className="mt-5 border-t border-taupe-9/60 pt-5 lg:mt-13 lg:border-0 lg:pt-0">
            <FilterGroup
              title="Price"
              options={priceOptions}
              value={priceId}
              onChange={setPriceId}
              compact
            />
          </div>
        </aside>

        {/* products */}
        <div className="min-w-0">
          <p aria-live="polite" className="sr-only">
            {results.length} {results.length === 1 ? "piece" : "pieces"} shown
          </p>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
