import LegalPage from "./LegalPage";

/* Placeholder text: update it to match the cookies your site really sets. */
const sections = [
  {
    title: "What cookies are",
    body: "A cookie is a small text file a website stores on your device so it can remember something between visits: that your cart still holds a sofa, that you have already chosen your region, or that you dismissed a notice. Some are set by us and some by the services we use, and none of them can read the rest of your device or run programs. This policy explains exactly which cookies we use, what each one does, and how to change your mind at any time.",
  },
  {
    title: "How we think about cookies",
    body: "We treat cookies the way we treat everything else about your data: the fewer, the better. Nothing optional runs until you have said yes, rejecting them is as easy as accepting them, and the site works perfectly well either way. We do not use cookies to follow you around the internet, and we never sell what they tell us.",
  },
  {
    title: "Essential cookies",
    body: "These keep the site working and cannot be switched off. They remember the contents of your cart, keep you signed in as you move between pages, hold your place through checkout, and help protect the site against fraud and abuse. They store no advertising data and do not track your behaviour across other sites. Because the site cannot function without them, they rely on legitimate interest rather than consent.",
  },
  {
    title: "Analytics cookies",
    body: "With your permission, we use privacy-respecting analytics to understand which pages people actually read, which pieces they linger on, and where they leave. The data is aggregated and anonymised, so we cannot use it to identify you, and it exists purely to help us design a better website and a clearer catalogue. If you decline, we simply see less; nothing about your experience changes.",
  },
  {
    title: "Preference cookies",
    body: "These remember the small choices that make return visits smoother: your region and currency, your recently viewed pieces, or whether you prefer a particular delivery window. They are entirely optional. Turning them off means the site forgets these details between visits, but everything still works.",
  },
  {
    title: "Marketing cookies",
    body: "We keep these to an absolute minimum, and they stay off unless you turn them on. When enabled, they let us measure whether a campaign reached the right people and avoid showing you the same thing twice. We do not build detailed advertising profiles, and we do not share your identity with ad networks.",
  },
  {
    title: "Third-party cookies",
    body: "A few trusted services we embed, such as a video player, a map or a payment field, may set their own cookies when you use them. We choose these partners carefully, load them only where they are needed, and hold each to using cookies only for the function you asked for. Their own privacy policies govern the data they collect, and we link to them where relevant.",
  },
  {
    title: "Managing your choices",
    body: "You are always in control. Use the cookie settings link in the footer to open your preferences and change any category at any time, and your choice takes effect immediately. You can also clear or block cookies in your browser settings, though doing so may sign you out or empty your cart. Withdrawing consent never affects anything that happened while it was still in place.",
  },
  {
    title: "How long cookies last",
    body: "Some cookies disappear the moment you close the tab: these session cookies keep things like your checkout intact. Others persist for a set period so the site can remember your preferences on your next visit, typically no longer than twelve months, and often much less. When a cookie reaches the end of its life it is deleted automatically, and consented analytics are held for no more than twenty-four months.",
  },
  {
    title: "Changes to this policy",
    body: "As we add or remove tools, this list will change. Whenever it does, we will update the date at the top of the page, and if a change introduces a new non-essential cookie we will ask for your consent again before it runs. We will never quietly switch something on that you previously turned off.",
  },
  {
    title: "Questions",
    body: "If anything here is unclear, or you would like a full technical list of every cookie we set, write to privacy@nuvora.studio and a real person will answer, usually the same day. We would always rather explain than have you guess.",
  },
];

export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie"
      accent="Policy"
      description="The small files we use, why we use them, and how to switch them off."
      sections={sections}
    />
  );
}
