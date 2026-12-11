import { Suspense } from "react";
import { notFound } from "next/navigation";
import ArticleContent from "@/components/blog/ArticleContent";
import RelatedArticles from "@/components/blog/RelatedArticles";
import { blogs, getBlogBySlug } from "@/data/blogs";

/* pre-build one page per article */
export function generateStaticParams() {
  return blogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} — Nuvora`,
    description: post.excerpt,
  };
}

/* `params` is URL data. Reading it inside <Suspense> lets Next.js show the
   fallback instantly while the article is resolved (instant navigation). */
async function Article({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <ArticleContent post={post} />
      <RelatedArticles slug={post.slug} />
    </>
  );
}

function ArticleFallback() {
  return (
    <div className="px-4 pt-30 md:px-10 md:pt-38 xl:px-14" aria-busy="true">
      <div className="mx-auto max-w-220">
        <div className="mx-auto h-4 w-24 rounded bg-taupe-9/40" />
        <div className="mx-auto mt-5 h-12 w-3/4 rounded bg-taupe-9/40" />
        <div className="mt-6 aspect-video rounded-lg bg-taupe-9/30" />
      </div>
    </div>
  );
}

export default function BlogPostPage({ params }) {
  return (
    <main>
      <Suspense fallback={<ArticleFallback />}>
        <Article params={params} />
      </Suspense>
    </main>
  );
}
