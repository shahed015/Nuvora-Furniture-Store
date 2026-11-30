import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { HiArrowLongRight } from "react-icons/hi2";
import Button from "@/components/ui/Button";

const categories = [
  { name: "Chairs", image: "/img/categories/chairs.avif" },
  { name: "Sofas", image: "/img/categories/sofas.avif" },
  { name: "Tables", image: "/img/categories/tables.avif" },
  { name: "Shelf", image: "/img/categories/shelf.avif" },
  { name: "Storage", image: "/img/categories/storage.avif" },
  { name: "Beds", image: "/img/categories/beds.avif" },
  { name: "Desks", image: "/img/categories/desks.avif" },
  { name: "Objects", image: "/img/categories/objects.avif" },
];

/* md+: stair-step offset per column, repeated on the 2nd row
   (row 2 uses negative margins so the stagger stays aligned per column) */
const offsets = [
  "md:mt-0 lg:mt-0",
  "md:mt-8 lg:mt-5",
  "md:-mt-8 lg:mt-10",
  "md:mt-0 lg:mt-15",
  "md:-mt-8 lg:-mt-15",
  "md:mt-0 lg:-mt-10",
  "md:-mt-8 lg:-mt-5",
  "md:mt-0 lg:mt-0",
];

function CategoryCard({ name, image, className = "" }) {
  return (
    <article
      className={`relative aspect-5/6 self-start overflow-hidden rounded-3xl bg-taupe-9 md:aspect-3/4 md:rounded-3xl lg:rounded-4xl ${className}`}
    >
      <Image
        src={image}
        alt={`${name} collection`}
        fill
        sizes="(min-width: 768px) 25vw, 100vw"
        className="object-cover"
      />
      <div className="absolute right-0 bottom-0 flex w-fit max-w-full min-w-[54%] items-center rounded-tl-2xl bg-cream-11 py-2.5 pr-3 pl-3.5 lg:rounded-tl-3xl lg:py-3.5 lg:pr-5 lg:pl-5">
        <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-tight whitespace-nowrap text-primary-17 uppercase sm:text-xs lg:text-[13px] xl:text-sm">
          View {name}
          <HiArrowLongRight
            aria-hidden="true"
            className="text-sm lg:text-base"
          />
        </span>
      </div>
    </article>
  );
}

export default function CategoriesSection() {
  return (
    <section
      id="categories-section"
      className="px-5 py-16 md:px-10 md:py-24 xl:px-14"
    >
      {/* eyebrow + divider */}
      <p className="text-xs font-medium tracking-wide text-primary-17 uppercase">
        / Categories
      </p>
      <div className="mt-3 h-px w-full bg-taupe-9" />

      {/* heading + aside */}
      <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="max-w-md text-section font-medium text-primary-14 md:max-w-xl">
          Explore our crafted pieces
        </h2>

        <div className="flex flex-col-reverse items-start gap-4 md:max-w-sm md:flex-col md:items-end md:text-right">
          <p className="text-sm tracking-tight text-secondary-10">
            We build furniture the slow way — solid timber, honest joinery, and
            forms that settle into your home rather than shout across it.
          </p>
          <Button href="#collection-section" variant="dark" size="xs">
            <span className="inline-flex items-center gap-2">
              View Products
              <FiArrowRight aria-hidden="true" size={16} />
            </span>
          </Button>
        </div>
      </div>

      {/* grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-x-5 md:gap-y-12 lg:grid-cols-4">
        {categories.map((item, i) => (
          <CategoryCard key={item.name} {...item} className={offsets[i]} />
        ))}
      </div>
    </section>
  );
}
