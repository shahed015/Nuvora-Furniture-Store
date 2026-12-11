import Image from "next/image";
import AnimatedGradientBg from "@/components/ui/AnimatedGradientBg";

/* Article header, hero image and body text.
   Do not add `isolate` / z-index here, the gradient must stay behind the page. */
export default function ArticleContent({ post }) {
  const { title, category, author, readTime, image, body } = post;

  return (
    <article className="relative px-4 pt-30 pb-16 md:px-10 md:pt-38 xl:px-14">
      <AnimatedGradientBg />

      <header className="mx-auto max-w-220 text-center">
        <p className="font-serif text-sm tracking-[0.08em] text-primary-17 uppercase">
          {category}
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,1rem+4vw,4rem)] leading-[1.05] font-medium tracking-[-0.04em] text-primary-14">
          {title}
        </h1>
      </header>

      <div className="relative mx-auto mt-5 aspect-16/9 max-w-220 overflow-hidden rounded-lg bg-taupe-9/40">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(min-width: 1024px) 880px, 100vw"
          className="object-cover"
        />
      </div>

      <p className="mt-5 flex items-center justify-center gap-2 text-[13px] uppercase">
        <span className="text-primary-14">{author}</span>
        <span aria-hidden="true" className="text-taupe-9">
          ·
        </span>
        <span className="text-[#87817B]">{readTime} min</span>
      </p>

      <div className="mx-auto mt-16 max-w-220 space-y-3 text-lg leading-[1.5] tracking-[-0.02em] text-secondary-10 md:text-xl">
        {body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
