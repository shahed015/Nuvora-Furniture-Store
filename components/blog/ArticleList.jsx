"use client";

import { useMemo, useState } from "react";
import BlogCard from "./BlogCard";
import { CATEGORIES, blogs } from "@/data/blogs";

const TABS = ["All", ...CATEGORIES];

export default function ArticleList() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return blogs.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (!q) return true;
      return [post.title, post.excerpt, post.author, post.category]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [category, query]);

  return (
    <section
      id="articles-section"
      className="px-4 pt-16 pb-20 md:px-10 md:pt-20 md:pb-28"
    >
      {/* tabs + search */}
      <div className="border-b border-taupe-9 pb-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <nav
            aria-label="Article categories"
            className="flex items-center gap-x-6.5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {TABS.map((tab) => {
              const active = tab === category;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(tab)}
                  className={`shrink-0 border-b-2 py-1 text-[15px] tracking-[-0.01em] whitespace-nowrap transition-colors ${
                    active
                      ? "border-primary-17 text-primary-17"
                      : "border-transparent text-secondary-10 hover:text-primary-14"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search articles"
            placeholder="Search"
            className="h-10.5 w-full flex-none rounded-2xl border border-[#E8E2DA] bg-[#E8E2DA] px-4 text-[15px] text-primary-14 outline-none placeholder:text-secondary-10 focus-visible:border-primary-17 md:w-50"
          />
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {results.length} {results.length === 1 ? "article" : "articles"} shown
      </p>

      {/* grid */}
      {results.length > 0 ? (
        <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {results.map((post) => (
            <BlogCard key={post.slug} post={post} variant="grid" />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-base text-secondary-10">
          No articles match “{query}”
          {category !== "All" ? ` in ${category}` : ""}.
        </p>
      )}
    </section>
  );
}
