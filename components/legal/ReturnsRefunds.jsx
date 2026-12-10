import LegalPage from "./LegalPage";

/* Placeholder policy: adjust the days, fees and timings to your real business
   and have it reviewed before running a real shop. */
const sections = [
  {
    title: "Our promise",
    body: "Furniture is a considered purchase, and we want you to live with a piece before you fully commit to it. If something is not right, we make returning it straightforward and human. This policy explains how, and it sits alongside, never instead of, the statutory rights you have as a consumer.",
  },
  {
    title: "Your right to return",
    body: "You have 30 days from the day your piece is delivered to change your mind and return it, for any reason. You do not need to justify the decision, and you will not be pressured to keep anything. The 30 days run from delivery, not from the day you ordered, so you always have time to see the piece in its room.",
  },
  {
    title: "Made-to-order and bespoke",
    body: "Pieces we build specifically for you, such as a custom size, finish or fabric, cannot be returned for a change of mind, because we cannot sell them on. We tell you clearly on the product page and in your order confirmation when a piece is made to order. If a made-to-order piece is faulty or not as described, you are fully covered, just as with any other piece.",
  },
  {
    title: "How to start a return",
    body: [
      "Write to hello@nuvora.studio within 30 days of delivery with your order number and a line about why you are returning the piece. A real person will reply, usually within one working day, with the next steps.",
      "We will confirm the return in writing and agree a collection date with you. Please do not send a piece back before you have heard from us.",
    ],
  },
  {
    title: "Collection and cost",
    body: "We arrange the collection ourselves, using the same careful two-person team that delivered your piece. If you are returning a piece because you changed your mind, a flat collection fee applies, which we show you before you confirm the return and deduct from your refund. If the piece is damaged or faulty, collection is always free.",
  },
  {
    title: "Condition and packaging",
    body: "Please return the piece in the condition you received it: clean, undamaged and free of marks, pet hair and odours. Light, ordinary use is expected and perfectly fine. We will supply protective wrapping on collection, so you do not need to keep the original packaging. If a piece comes back in a worse condition than it left us, we may reduce the refund to reflect the loss in value, and we will explain exactly why.",
  },
  {
    title: "Refund method and timing",
    body: "Once the piece has been collected and checked, we refund the price you paid, plus the original delivery charge for a standard return, to the payment method you used. This normally happens within 14 days of the piece reaching us, and your bank may take a few more days to show it. We will email you as soon as the refund has been issued.",
  },
  {
    title: "Exchanges",
    body: "If you would rather have a different piece, a different size or a different finish, tell us when you start the return. We can swap the piece and either refund or collect the difference in price, so you only handle one conversation. Exchanges for made-to-order pieces follow the same rules as a new commission.",
  },
  {
    title: "Damaged or faulty items",
    body: "If a piece arrives damaged, or develops a fault, write to us as soon as you notice it, ideally within 48 hours of delivery for transport damage, and include a few photos. We will repair it, replace it or refund you, whichever you prefer where that is reasonable, and we cover all costs involved. This is in addition to the 30-day return window and to your statutory rights.",
  },
  {
    title: "Non-returnable items",
    body: "For hygiene and practical reasons we cannot take back gift cards, fabric and finish samples, care products that have been opened, or pieces that have been altered, cut or modified after delivery. Pieces that are damaged through misuse, or that are not returned within a reasonable time after we agree a collection, may also be refused. None of this affects your statutory rights.",
  },
  {
    title: "Questions",
    body: "If anything here is unclear, or your situation does not quite fit, write to hello@nuvora.studio and a member of the team will help, usually the same day. We would always rather talk it through than have you guess.",
  },
];

export default function ReturnsRefunds() {
  return (
    <LegalPage
      title="Returns &"
      accent="Refunds"
      description="Thirty days to live with a piece — and a simple way to send it back."
      sections={sections}
    />
  );
}
