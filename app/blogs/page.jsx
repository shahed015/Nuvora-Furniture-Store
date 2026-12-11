import BlogHero from "@/components/blog/BlogHero";
import FeaturedArticles from "@/components/blog/FeaturedArticles";
import ArticleList from "@/components/blog/ArticleList";

export const metadata = {
  title: "Blogs — Nuvora",
  description: "Long reads on timber, restraint and the things worth keeping.",
};

export default function BlogsPage() {
  return (
    <main>
      <BlogHero />
      <FeaturedArticles />
      <ArticleList />
    </main>
  );
}
