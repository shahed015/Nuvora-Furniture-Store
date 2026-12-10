import PageHero from "@/components/ui/PageHero";
import LegalContent from "./LegalContent";

/* Hero (animated gradient) + legal sections. Used by all three policy pages. */
export default function LegalPage({ title, accent, description, sections }) {
  return (
    <main>
      <PageHero
        title={title}
        accent={accent}
        description={description}
        align="left"
      />
      <LegalContent sections={sections} />
    </main>
  );
}
