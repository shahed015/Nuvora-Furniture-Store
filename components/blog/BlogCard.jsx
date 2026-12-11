import Image from "next/image";
import Link from "next/link";

/**
 * Article card, three sizes:
 *   featured : big title, taller image (top of /blogs)
 *   grid     : the main article grid
 *   compact  : "more from the journal" under an article
 */
const VARIANTS = {
  featured: {
    media: "aspect-10/7",
    category: "text-[13px]",
    title: "text-[28px] leading-[1.15]",
    excerpt: "line-clamp-2",
    meta: "text-[13px]",
    sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  },
  grid: {
    media: "aspect-11/6",
    category: "text-xs",
    title: "text-xl leading-[1.2]",
    excerpt: "line-clamp-2",
    meta: "text-xs",
    sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  },
  compact: {
    media: "aspect-10/9",
    category: "text-xs",
    title: "text-xl leading-[1.2]",
    excerpt: "line-clamp-3",
    meta: "text-xs",
    sizes: "(min-width: 1024px) 280px, (min-width: 640px) 33vw, 100vw",
  },
};

export default function BlogCard({ post, variant = "grid", priority = false }) {
  const { slug, title, category, excerpt, author, readTime, image } = post;
  const v = VARIANTS[variant] ?? VARIANTS.grid;

  return (
    <Link href={`/blogs/${slug}`} className="group block">
      <article>
        <div className={`relative overflow-hidden bg-taupe-9/40 ${v.media}`}>
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            sizes={v.sizes}
            className="object-cover"
          />
        </div>

        <p
          className={`mt-3 tracking-[0.02em] text-primary-17 uppercase ${v.category}`}
        >
          {category}
        </p>

        <h3
          className={`mt-3 font-medium tracking-[-0.02em] text-primary-14 transition-colors group-hover:text-primary-17 ${v.title}`}
        >
          {title}
        </h3>

        <p
          className={`mt-2 text-[15px] leading-[1.4] tracking-[-0.02em] text-secondary-10 ${v.excerpt}`}
        >
          {excerpt}
        </p>

        <p className={`mt-4 flex items-center gap-2 uppercase ${v.meta}`}>
          <span className="text-primary-14">{author}</span>
          <span aria-hidden="true" className="text-taupe-9">
            ·
          </span>
          <span className="text-[#87817B]">{readTime} min</span>
        </p>
      </article>
    </Link>
  );
}
