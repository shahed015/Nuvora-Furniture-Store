import LegalPage from "./LegalPage";

/* Placeholder policy: adjust regions, lead times and costs to your real business
   and have it reviewed before running a real shop. */
const sections = [
  {
    title: "Where we deliver",
    body: "We deliver across the regions listed at checkout, to homes, studios and businesses alike. If your address does not appear, write to us before ordering. We can often arrange a route, quote a freight cost, or point you to a partner who can help. We do not want a postcode to be the reason a piece never finds its room.",
  },
  {
    title: "Lead times",
    body: [
      "Pieces we hold in stock usually leave the workshop within a few working days. Most of what we make is built to order, and those pieces take six to ten weeks from the day you confirm to the day we deliver.",
      "The current range is shown on each product page and in your order confirmation. These are honest estimates rather than guarantees, because natural materials and handwork cannot be rushed, and we would rather tell you the truth than a number that sounds good.",
    ],
  },
  {
    title: "How we deliver",
    body: "Nearly everything is delivered by our own two-person team, in a vehicle fitted for furniture, so your piece is handled by people who know how it was made. For longer distances or very large orders we use a specialist furniture carrier whom we choose carefully, and we tell you in advance who is coming.",
  },
  {
    title: "Room of choice and access",
    body: "We carry the piece into the room you want it in, not just to your front door. Please tell us about anything that could make access difficult: narrow stairwells, tight corners, lifts, steps, parking restrictions or a long carry from the road. If we know in advance we can plan for it, and if a piece genuinely cannot reach the room, we will tell you before the day rather than on it.",
  },
  {
    title: "Scheduling your delivery",
    body: "About a week before your piece is ready, we write to offer a delivery date and a time window. You choose what suits you, and you can move it once without charge if you give us at least 48 hours. We will confirm the day before, and share a contact number for the team on the road so you are never left waiting without news.",
  },
  {
    title: "Delivery costs",
    body: "Delivery is priced by size, weight and distance, and the exact cost is shown at checkout before you pay, never added afterwards. Some orders qualify for free delivery, which we flag clearly on the product page. If we need to quote a cost for a remote address or a complicated route, we will do that in writing first.",
  },
  {
    title: "On the day",
    body: "Someone aged 18 or over should be present to receive the delivery and approve where the piece goes. Our team will bring the piece in, place it where you like, remove all the packaging and take it away with them. If you would like to see the piece unwrapped before it is placed, just ask.",
  },
  {
    title: "Checking your piece",
    body: "Please look the piece over with the team before they leave, and note anything that looks wrong on the delivery paperwork. If you notice damage later, write to us within 48 hours with a few photos and we will put it right, at our cost. Signing for a delivery never takes away your rights, but telling us quickly helps us fix it faster.",
  },
  {
    title: "Assembly",
    body: "Most pieces arrive fully assembled and ready to use. Larger items, such as beds, tall shelving and modular sofas, are assembled in the room by our team as part of the delivery, with no extra charge. If a piece has to be delivered in parts, we say so on the product page and include clear instructions.",
  },
  {
    title: "Delays and missed deliveries",
    body: "If something delays your order, such as a material shortage or a problem on the road, we tell you straight away and give you a new date. If a delay is significant, you can wait, change the order, or cancel for a full refund. If no one is available at the agreed time, we will try to rearrange, though repeated missed deliveries may involve a re-delivery charge, which we always agree with you first.",
  },
  {
    title: "Questions",
    body: "If you have a question about delivery, or a hallway you are not sure a sofa will fit down, write to hello@nuvora.studio and a real person will answer, usually the same day. We would much rather measure twice than turn around at the door.",
  },
];

export default function ShippingDelivery() {
  return (
    <LegalPage
      title="Shipping &"
      accent="Delivery"
      description="Where we ship, how long it takes, and how a piece reaches your room."
      sections={sections}
    />
  );
}
