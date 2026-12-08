import Accordion from "@/components/ui/Accordion";

/* Placeholder content, replace with your own questions. */
const defaultItems = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Within one working day, and usually the same day. Every message lands in one inbox and is read by a person here — there is no ticketing system and no automated triage. If it is genuinely urgent, phone us; someone on the workshop floor will pick up.",
  },
  {
    question: "How long does a commission take?",
    answer:
      "Most pieces are made to order and take six to ten weeks from sign-off to delivery. We give you a firm date before you pay a deposit, and tell you straight away if anything slips.",
  },
  {
    question: "Do you deliver, and will you bring it inside?",
    answer:
      "Yes. A two-person team delivers, carries the piece into the room you chose and takes the packaging away. Tight stairwells are fine, just tell us about them so we can plan.",
  },
  {
    question: "What if a piece does not fit the room?",
    answer:
      "Send us the dimensions or a few photos before you order and we will tell you honestly whether it will fit. After delivery you have 30 days to return it.",
  },
  {
    question: "How should I look after solid timber?",
    answer:
      "Wipe with a damp cloth, keep it away from direct heat and oil it once a year. A small care kit and a short guide come with every order.",
  },
];

export default function FaqSection({ items = defaultItems }) {
  return (
    <section
      id="faq-section"
      className="px-5 pt-20 pb-20 md:px-10 md:pt-28 md:pb-30 xl:px-14"
    >
      <div className="mx-auto max-w-200">
        <p className="text-center text-sm font-medium tracking-[-0.02em] text-primary-17 uppercase">
          / FAQs
        </p>

        <h2 className="mt-3 text-center text-[clamp(2.5rem,1rem+4.4vw,4.5rem)] leading-[1.05] font-medium tracking-[-0.04em] text-primary-14">
          A few things people ask.
        </h2>

        {/* left-aligned text inside a centered narrow box (like the reference) */}
        <p className="mx-auto mt-5 max-w-125 text-base leading-[1.4] tracking-[-0.02em] text-secondary-10">
          A commission, a question about a piece, or a hallway you’re not sure a
          sofa will fit down. Whatever it is, a person reads it
        </p>

        <Accordion items={items} defaultOpen={0} className="mt-10" />
      </div>
    </section>
  );
}
