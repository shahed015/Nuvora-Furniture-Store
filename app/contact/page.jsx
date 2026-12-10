import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import FaqSection from "@/components/faq/FaqSection";

export const metadata = {
  title: "Contact — Nuvora",
  description: "Talk to a person, not a system.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactSection />
      <FaqSection />
    </main>
  );
}
