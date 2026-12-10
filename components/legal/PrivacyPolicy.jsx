import LegalPage from "./LegalPage";

/* Placeholder text: replace the company details and have it reviewed
   before publishing a real shop. */
const sections = [
  {
    title: "Who we are",
    body: "Nuvora is the trading name of the business that is the data controller for the personal information described here. We are a furniture atelier: we design, make, sell and deliver pieces, and everything we collect exists to serve one of those steps and nothing more. If you would like to speak to a real person about your data, write to privacy@nuvora.studio. A member of our team, never an automated system, will reply, usually within two working days.",
  },
  {
    title: "What we collect",
    body: "We collect only what we need to design, sell and deliver furniture, and to look after you long afterwards. In practice that means the account and order details you give us (your name, email, delivery and billing addresses, phone number and the pieces you have bought or saved); payment confirmations from our provider, since we never see or store your full card number; the messages and showroom notes you send us, kept so we have context next time; your delivery preferences, such as access instructions and preferred time windows; and anonymous, aggregated analytics about which pages are read, and only where you have consented.",
  },
  {
    title: "Why we collect it",
    body: [
      "Every piece of data we hold maps to a specific, lawful reason. We process your order details to fulfil the contract between us: taking payment, arranging delivery and providing customer support all fall under that same basis.",
      "We keep tax and accounting records because the law requires it. We send the newsletter only on the basis of your consent, and we measure site analytics only with consent that you are free to withdraw at any time.",
    ],
  },
  {
    title: "What we do not do",
    body: "We do not sell your data, ever. We do not build advertising profiles about you, and we do not use your messages to train any automated system. We do not buy lists, and we do not add you to a newsletter because you bought a sofa. If we ever want to do something new with your information, we will ask you first.",
  },
  {
    title: "Who we share it with",
    body: "We share information only with the handful of companies we rely on to run the business, and each receives only the minimum it needs: our payment processor, our delivery partners, our email provider and our hosting provider. They act on our instructions under written agreements. We may also disclose information where the law requires it, for example to tax authorities.",
  },
  {
    title: "How long we keep it",
    body: "We keep data only for as long as it is genuinely useful or legally required. Order and invoice records are kept for the period the law demands, warranty details for the life of the guarantee, and messages for as long as it takes to resolve your question and a reasonable time after. Analytics data is anonymised. When a retention period ends, the data is deleted or permanently anonymised.",
  },
  {
    title: "Your rights",
    body: "Wherever you live, you can ask us what we hold about you, ask us to correct it, ask us to delete it, ask us to restrict how we use it, receive a copy in a portable format, and object to processing that relies on our legitimate interests. You can withdraw consent at any time, and doing so never affects anything that happened before. Write to privacy@nuvora.studio and we will respond within one month. If you are unhappy with our answer you can complain to your local data protection authority.",
  },
  {
    title: "International transfers",
    body: "Some of our providers are located outside your country. Where your data leaves the region you live in, we make sure it is protected by an approved safeguard, such as standard contractual clauses or an adequacy decision, and we choose providers that commit to the same standards we hold ourselves to.",
  },
  {
    title: "Children",
    body: "Our site and our furniture are meant for adults. We do not knowingly collect personal information from children. If you believe a child has given us information, write to us and we will delete it promptly.",
  },
  {
    title: "Changes to this policy",
    body: "From time to time we may update this policy, for example if we add a new service or the law changes. When we do, we will update the date at the top of the page, and if a change is significant we will tell you directly. We will never quietly make the policy weaker.",
  },
  {
    title: "Contact",
    body: "If you have a question, a request or a concern about your privacy, write to privacy@nuvora.studio. You can also write to us at our registered office, listed below. A real person will answer you.",
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy"
      accent="Policy"
      description="What we collect, why we collect it, and how to make us delete it."
      sections={sections}
    />
  );
}
