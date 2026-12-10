import LegalPage from "./LegalPage";

/* Placeholder policy: adjust the coverage periods to what you really offer
   and have it reviewed before running a real shop. */
const sections = [
  {
    title: "Our guarantee",
    body: "We build furniture to be lived with for a long time, and we stand behind it. Every piece is guaranteed against defects in materials and craftsmanship for the periods set out below. This guarantee is our promise on top of your legal rights as a consumer, which it never replaces or reduces.",
  },
  {
    title: "What is covered",
    body: "The guarantee covers faults that come from how a piece was made or what it was made from: a joint that loosens or fails, timber that splits along a glue line, a drawer or mechanism that stops working properly, a finish that peels or flakes under normal use, or upholstery that comes apart at the seams. If it is our fault, we will put it right.",
  },
  {
    title: "Coverage periods",
    body: [
      "Frames, structure and joinery are guaranteed for ten years from the date of delivery. Upholstery, foam and fabrics are guaranteed for two years. Finishes, hardware and moving parts, such as hinges, runners and extending mechanisms, are guaranteed for two years.",
      "Outdoor pieces are guaranteed for five years against structural defects, provided they are cared for as described in the care guide that comes with them. The period for each piece is also stated on its product page and in your order confirmation.",
    ],
  },
  {
    title: "What is not covered",
    body: "The guarantee does not cover everyday wear and tear, scratches, stains and fading from sunlight; damage caused by accidents, misuse, pets or moving house; changes caused by extreme heat, cold or humidity; repairs or alterations made by anyone other than us; or pieces used commercially unless they were sold as commercial furniture. Where damage falls outside the guarantee, we will still gladly advise and, where we can, offer a repair at a fair price.",
  },
  {
    title: "Natural materials",
    body: "Solid timber is alive. It moves with the seasons, and each board has its own grain, colour and character. Small variations in tone, knots, mineral streaks and fine hairline cracks along the grain are signs of real wood rather than faults, and they are not covered as defects. Leather and natural fabrics also develop a patina with use. We think this is part of what makes a piece worth keeping, and we will always tell you honestly which side of the line something falls on.",
  },
  {
    title: "How to make a claim",
    body: [
      "Write to hello@nuvora.studio with your order number, a short description of the problem and a few clear photos, including one of the whole piece and one close up of the issue. There is no form to fill in and no call centre to get through.",
      "A member of the team will reply, usually within one working day, and may ask a few questions or arrange for someone to look at the piece in person.",
    ],
  },
  {
    title: "What we will do",
    body: "If a claim is covered, we will repair the piece, replace the affected part or the whole piece, or, if neither is reasonable, refund you, choosing the option that gets you back to a working piece fastest. We cover the cost of materials, labour and any collection or delivery involved. A repair or replacement does not restart the guarantee, but it stays covered for the rest of the original period.",
  },
  {
    title: "Care and maintenance",
    body: "A little care keeps a piece looking and working well for decades. Wipe timber with a soft damp cloth, keep it away from direct heat and strong sunlight, use coasters and mats, and oil it about once a year. Vacuum upholstery regularly and treat spills straight away. A care guide and a small kit come with every order, and we are always happy to answer questions about a particular finish.",
  },
  {
    title: "Transferring your guarantee",
    body: "If you give or sell a piece to someone else during its guarantee period, the remaining cover passes to the new owner. They only need to show the original order number or a copy of your order confirmation, and to write to us in the same way. We think a well-made piece should be able to move on to a second home without losing its protection.",
  },
  {
    title: "Your statutory rights",
    body: "This guarantee is in addition to the rights you have under the law where you live, including the right to goods that are of satisfactory quality, fit for purpose and as described. Nothing in it limits those rights, and where the law gives you more than we do here, the law applies.",
  },
  {
    title: "Questions",
    body: "If you are unsure whether something is covered, or you would simply like advice on caring for a piece, write to hello@nuvora.studio and a real person will answer. We would always rather hear from you early than have a small problem grow.",
  },
];

export default function WarrantyGuarantee() {
  return (
    <LegalPage
      title="Warranty &"
      accent="Guarantee"
      description="How long each piece is guaranteed, what is covered, and how to claim."
      sections={sections}
    />
  );
}
