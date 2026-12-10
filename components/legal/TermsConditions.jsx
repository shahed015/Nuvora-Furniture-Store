import LegalPage from "./LegalPage";

/* Placeholder text: replace the company details and have it reviewed
   before publishing a real shop. */
const sections = [
  {
    title: "These terms",
    body: "These terms set out the agreement between you and Nuvora whenever you browse our site, place an order, or accept a delivery. By using the site or buying from us you agree to them, so please read them once. They are written to be understood, not to trap you. Nothing here removes the rights the law gives you as a consumer.",
  },
  {
    title: "Ordering",
    body: "When you place an order you are making an offer to buy. We confirm receipt straight away, but the contract between us forms only when we send you a dispatch or production confirmation. We may decline or cancel an order, for example if a piece is unavailable, a price is clearly wrong, or we cannot verify payment, and if we do, we refund anything you have paid in full.",
  },
  {
    title: "Pricing and payment",
    body: "Prices are shown in your local currency and include applicable taxes unless stated otherwise. We take payment when you order made-to-order pieces, since work begins immediately, and we accept the methods listed at checkout. If a price is shown incorrectly through obvious error, we will contact you before proceeding rather than simply charge the higher amount.",
  },
  {
    title: "Availability and lead times",
    body: "Much of what we make is built to order, so lead times are honest estimates, not guarantees, and we give the current range on each product page and in your confirmation. Natural materials and handwork occasionally take longer; if a piece will be significantly delayed we tell you promptly and offer the choice to wait, change the order, or cancel for a full refund.",
  },
  {
    title: "Delivery",
    body: "We deliver on the terms set out in our Shipping & Delivery policy, which forms part of these terms. Risk in the goods passes to you on delivery, and ownership passes once we have received payment in full. Please check your piece on arrival and raise any concern with the delivery team, as described in that policy.",
  },
  {
    title: "Cancellation and returns",
    body: "You may cancel or return most pieces under our Returns & Refunds policy, which also forms part of this agreement. Made-to-order and customised pieces are produced specifically for you and are treated differently there. None of this affects your statutory right to reject goods that are faulty or not as described.",
  },
  {
    title: "Warranty",
    body: "Our furniture is covered by the guarantee described in our Warranty & Guarantee policy. It protects against defects in materials and craftsmanship for the periods stated there, sits alongside your legal rights, and does not replace them.",
  },
  {
    title: "Acceptable use",
    body: "Please use the site fairly: do not attempt to disrupt it, scrape it at scale, misuse accounts, or resell our pieces as your own work. We may suspend access where use is clearly abusive or unlawful. Ordinary browsing and buying, of course, need no permission at all.",
  },
  {
    title: "Intellectual property",
    body: "The Nuvora name, our designs, photography, words, and the look of this site belong to us or our licensors and are protected by law. You are welcome to share and reference them, but not to copy our designs for manufacture or to use our materials commercially without written permission.",
  },
  {
    title: "Liability",
    body: "We stand behind our work and will always put right anything we get wrong. To the extent the law allows, our liability is limited to the value of your order, and we are not responsible for indirect or unforeseeable losses. Nothing in these terms limits liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot lawfully be excluded.",
  },
  {
    title: "Governing law and contact",
    body: "These terms are governed by the laws of the jurisdiction in which we are registered, and disputes fall to its courts, without affecting the protections you enjoy where you live. If any part is found unenforceable, the rest stands. Questions about these terms are welcome at hello@nuvora.studio, and a member of the team will reply.",
  },
];

export default function TermsConditions() {
  return (
    <LegalPage
      title="Terms &"
      accent="Conditions"
      description="The plain-English agreement for browsing, buying, and taking delivery."
      sections={sections}
    />
  );
}
