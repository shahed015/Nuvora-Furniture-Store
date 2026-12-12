import CollectionHero from "@/components/shop/CollectionHero";
import CollectionBrowser from "@/components/shop/CollectionBrowser";

export const metadata = {
  title: "Collection — Nuvora",
  description:
    "A living archive of solid-timber pieces, made slowly and edited down to only what we would keep ourselves.",
};

export default function CollectionPage() {
  return (
    <main>
      <CollectionHero />
      <CollectionBrowser />
    </main>
  );
}
