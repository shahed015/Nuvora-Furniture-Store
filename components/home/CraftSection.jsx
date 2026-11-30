import Image from "next/image";
import FeaturedProductCard from "@/components/layout/FeaturedProductCard";

/* UI only. Add images to /public/img/craft/ (terrace, evenings, courtyard).
   Product thumbnails reuse /img/sofa.avif until you add your own. */
const panels = [
  {
    index: "01",
    pill: "Terrace",
    title: "Timber and stone lounges for terraces with a view",
    image: "/img/craft/terrace.avif",
    product: {
      name: "Hillside Lounge Set",
      category: "Outdoor",
      price: 3400,
      tagline: "Weatherproof teak, built for the view",
      image: "/img/sofa.avif",
    },
  },
  {
    index: "02",
    pill: "Evenings",
    title: "Woven lounges made for long summer evenings",
    image: "/img/craft/evenings.avif",
    product: {
      name: "Ember Rope Sofa",
      category: "Outdoor",
      price: 2350,
      tagline: "Hand-woven rope that softens with age",
      image: "/img/sofa.avif",
    },
  },
  {
    index: "03",
    pill: "Courtyard",
    title: "Quiet corners for courtyards that gather people",
    image: "/img/craft/courtyard.avif",
    product: {
      name: "Courtyard Low Sofa",
      category: "Outdoor",
      price: 2780,
      tagline: "Outdoor bones, living-room comfort",
      image: "/img/sofa.avif",
    },
  },
];

function CraftPanel({ index, pill, title, image, product }) {
  return (
    /* sticky + h-svh = each panel pins, the next one slides over it (pure CSS) */
    <article className="sticky top-0 isolate flex h-svh min-h-144 flex-col overflow-hidden bg-primary-14 text-white-1">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/50 via-black/10 to-black/30" />

      <div className="flex flex-1 flex-col px-5 pt-6 pb-5 md:px-10 md:pt-8 md:pb-10 xl:px-14 xl:pb-14">
        <p className="text-center text-[10px] tracking-[0.2em] text-white-70-3 uppercase">
          [Scroll to explore]
        </p>

        {/* label + pill + heading */}
        <div className="my-auto py-8 lg:grid lg:grid-cols-[9rem_1fr] lg:gap-y-5">
          <div className="-mx-5 flex items-center justify-between border-b border-white-30-13 px-5 pb-4 md:mx-0 md:justify-start md:gap-8 md:border-0 md:px-0 md:pb-0 lg:contents">
            <span className="text-xs font-medium tracking-wide uppercase lg:col-start-1 lg:row-start-1">
              {index} / Outdoor Living
            </span>
            <span className="rounded-md bg-primary-17 px-3 py-1.5 text-[11px] font-semibold tracking-wide uppercase lg:col-start-2 lg:row-start-1 lg:justify-self-start">
              {pill}
            </span>
          </div>

          <h2 className="mt-6 max-w-2xl text-section font-medium md:mt-8 lg:col-start-2 lg:row-start-2 lg:mt-0">
            {title}
          </h2>
        </div>

        <div className="w-full max-w-70 self-end sm:max-w-84">
          <FeaturedProductCard product={product} viewLabel="View Item" />
        </div>
      </div>
    </article>
  );
}

export default function CraftSection() {
  return (
    <section id="craft-section" aria-label="Outdoor living">
      {panels.map((panel) => (
        <CraftPanel key={panel.index} {...panel} />
      ))}
    </section>
  );
}
