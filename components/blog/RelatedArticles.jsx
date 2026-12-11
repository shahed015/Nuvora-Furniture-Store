import BlogCard from "./BlogCard";
import { getRelatedBlogs } from "@/data/blogs";

/* Same category first, then the rest. Never includes the current article. */
export default function RelatedArticles({ slug, limit = 3 }) {
  const related = getRelatedBlogs(slug, limit);
  if (related.length === 0) return null;

  return (
    <section className="px-4 pb-24 md:px-10 md:pb-28 xl:px-14">
      <div className="mx-auto max-w-220">
        <p className="text-sm font-medium tracking-[-0.01em] text-primary-17 uppercase">
          / More from the journal
        </p>

        <div className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((post) => (
            <BlogCard key={post.slug} post={post} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  );
}
