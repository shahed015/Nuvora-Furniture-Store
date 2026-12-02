const stats = [
  { value: "12", label: "Years in the workshop" },
  { value: "8,400", label: "Pieces now in homes" },
  { value: "42", label: "Resident artisans" },
  { value: "94%", label: "Would buy again" },
];

export default function StatsSection() {
  return (
    <section
      id="stats-section"
      className="px-5 py-16 md:px-10 md:py-24 xl:px-14"
    >
      {/* header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium tracking-wide text-secondary-10 uppercase md:text-[13px]">
            / By the numbers
          </p>
          <div className="mt-3 h-px w-full bg-taupe-9" />
          <h2 className="mt-5 text-section font-medium text-primary-14">
            Small studio. Long memory
          </h2>
        </div>

        <p className="text-base leading-snug tracking-tight text-secondary-10 md:max-w-sm md:text-[17px] md:text-right">
          We build furniture the slow way — solid timber, honest joinery, and
          forms that settle into your home rather than shout across it.
        </p>
      </div>

      {/* stats: 2x2 on mobile/tablet, one row on desktop */}
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-16 lg:flex lg:justify-between">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-2">
            <dt className="text-xs font-medium tracking-tight text-primary-17 uppercase md:text-[13px]">
              {label}
            </dt>
            <dd className="text-[clamp(3rem,1.6rem+4.4vw,5rem)] font-bold leading-none  tracking-tighter text-primary-17">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
