import { LuAsterisk } from "react-icons/lu";

const defaultItems = [
  "Ethically sourced",
  "Carbon neutral delivery",
  "Ten-year guarantee",
  "Solid timber",
  "Made to last",
];

function Track({ items, hidden = false }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex flex-none items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex flex-none items-center">
          <span className="text-base font-sm tracking-[-0.03em] whitespace-nowrap uppercase">
            {item}
          </span>
          <LuAsterisk
            aria-hidden="true"
            size={16}
            className="mx-6 flex-none text-star-18/70 md:mx-10"
          />
        </li>
      ))}
    </ul>
  );
}

/* Two identical tracks + translateX(-50%) = seamless infinite loop. */
export default function Marquee({ items = defaultItems }) {
  return (
    <section
      aria-label="Our promises"
      className="group overflow-hidden bg-dark-7 py-2.5 text-white-1 md:py-5 mb-5"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        <Track items={items} />
        <Track items={items} hidden />
      </div>
    </section>
  );
}
