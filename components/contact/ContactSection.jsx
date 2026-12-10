import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

/* mobile: stacked, no card
   tablet (md): card + info side by side
   desktop (lg): wider gap */
export default function ContactSection() {
  return (
    <section
      id="contact-section"
      className="px-5 pb-20 md:px-10 md:pb-28 xl:px-14"
    >
      <div className="mx-auto grid max-w-270 gap-12 md:grid-cols-[1.2fr_1fr] md:items-start md:gap-8 lg:gap-16">
        <ContactForm />
        <ContactInfo />
      </div>
    </section>
  );
}
