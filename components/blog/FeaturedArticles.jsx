import BlogCard from "./BlogCard";
import { featuredBlogs } from "@/data/blogs";

/* tablet shows two cards (the third is hidden between md and lg) */
export default function FeaturedArticles() {
  return (
    <section id="featured-section" className="px-4 pt-1 md:px-10">
      <p className="text-[13px] font-semibold tracking-[0.06em] text-primary-17 uppercase">
        / Featured article
      </p>

      <div className="mt-4 grid gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {featuredBlogs.map((post, i) => (
          <div key={post.slug} className={i === 2 ? "md:max-lg:hidden" : ""}>
            <BlogCard post={post} variant="featured" priority />
          </div>
        ))}
      </div>
    </section>
  );
}
