/* Change these two values to your own details. */
const EMAIL = "hello@nuvora.studio";
const ADDRESS = "30No, North Nalapara, Chittagong";

const eyebrow =
  "text-sm font-medium tracking-[-0.03em] text-primary-17 uppercase";

const serif =
  "font-serif text-2xl leading-[1.1] tracking-[-0.03em] text-primary-14 md:text-[28px] [overflow-wrap:anywhere]";

export default function ContactInfo({ email = EMAIL, address = ADDRESS }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    address,
  )}&output=embed`;

  return (
    <div className="lg:pt-5">
      {/* email */}
      <p className={eyebrow}>/ Email</p>
      <a href={`mailto:${email}`} className={`mt-2 block ${serif}`}>
        {email}
      </a>
      <p className="mt-3 text-[15px] leading-[1.45] tracking-[-0.02em] text-[#544437]">
        The fastest way to reach us. Everything lands in one inbox and gets read
        by a maker, not a chatbot.
      </p>

      <div className="mt-6 h-px w-full bg-taupe-9/60" />

      {/* workshop */}
      <p className={`mt-11 ${eyebrow}`}>/ The workshop &amp; showroom</p>
      <address className={`mt-2 not-italic ${serif}`}>{address}</address>

      <div className="mt-4 aspect-4/3 w-full overflow-hidden rounded-2xl bg-taupe-9/40">
        <iframe
          title={`Map showing ${address}`}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    </div>
  );
}
