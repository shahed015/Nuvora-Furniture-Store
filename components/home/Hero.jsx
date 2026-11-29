// import Image from "next/image";
// import { FiArrowRight } from "react-icons/fi";
// import Button from "../ui/Button";
// import FeaturedProductCard from "@/components/layout/FeaturedProductCard";
// const featuredProduct = {
//   name: "Drift Modular Sofa",
//   category: "Sofas",
//   price: 1200,
//   tagline: "Rearrange it as your life shifts",
//   image: "/img/sofa.avif",
// };

// export default function Hero() {
//   return (
//     <section className="relative isolate m-2 flex min-h-[calc(100svh-1rem)] overflow-hidden rounded-3xl bg-primary-14 text-white-1 md:m-3 md:min-h-[calc(100svh-1.5rem)]">
//       <Image
//         src="/img/hero.webp"
//         alt="Warm dining room with a solid timber table and soft evening light"
//         fill
//         priority
//         sizes="100vw"
//         className="-z-20 object-cover object-[60%_center]"
//       />
//       <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/50 via-transparent to-black/35" />

//       <div className="flex flex-1 flex-col justify-end gap-8 px-5 pt-28 pb-5 md:px-10 md:pb-10 lg:flex-row lg:items-end lg:justify-between xl:px-14 xl:pb-14">
//         <div className="flex max-w-3xl flex-col items-start gap-6">
//           <h1 className="text-hero font-medium">
//             Made to be{" "}
//             <em className="font-serif font-normal tracking-[-0.03em] text-white-75-6 italic">
//               lived with,
//             </em>
//             <br />
//             not looked at.
//           </h1>

//           <p className="max-w-xl text-lead tracking-tight text-white-70-3">
//             We build furniture the slow way — solid timber, honest joinery, and
//             forms that settle into your home rather than shout across it.
//           </p>

//           <Button
//             href="#categories-section"
//             variant="glass"
//             size="md"
//             icon={<FiArrowRight size={20} />}
//           >
//             View All Furnitures
//           </Button>
//         </div>

//         <div className="w-full lg:w-auto lg:flex-none">
//           <FeaturedProductCard product={featuredProduct} />
//         </div>
//       </div>
//     </section>
//   );
// }
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import Button from "@/components/ui/Button";
import FeaturedProductCard from "@/components/layout/FeaturedProductCard";

const featuredProduct = {
  name: "Drift Modular Sofa",
  category: "Sofas",
  price: 1200,
  tagline: "Rearrange it as your life shifts",
  image: "/img/sofa.avif",
};

export default function Hero() {
  return (
    <section className="relative isolate m-2 flex min-h-[calc(100svh-1rem)] overflow-hidden rounded-2xl bg-primary-14 text-white-1 md:m-3 md:min-h-[calc(100svh-1.5rem)]">
      <Image
        src="/img/hero.webp"
        alt="Warm dining room with a solid timber table and soft evening light"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[60%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/35 via-transparent to-black/20" />

      {/* mobile + tablet: copy centered, card bottom-right
          desktop (lg+): copy bottom-left, card bottom-right */}
      <div className="flex flex-1 flex-col justify-end gap-8 px-5 pt-28 pb-5 md:px-10 md:pb-10 lg:flex-row lg:items-end lg:justify-between xl:px-14 xl:pb-14">
        <div className="my-auto flex max-w-3xl flex-col items-start gap-5 md:gap-6 lg:my-0">
          <h1 className="text-hero font-medium">
            Made to be
            <em className="font-serif font-normal tracking-[-0.03em] text-white-75-6 italic">
              &nbsp;lived with,
            </em>
            <br className="hidden md:block" />
            not looked at.
          </h1>

          <p className="max-w-xl text-lead tracking-tight text-white-70-3">
            We build furniture the slow way — solid timber, honest joinery, and
            forms that settle into your home rather than shout across it.
          </p>

          <Button
            href="/"
            variant="glass"
            size="md"
            icon={<FiArrowRight size={20} />}
          >
            View All Furnitures
          </Button>
        </div>

        <div className="w-full max-w-70 self-end sm:max-w-84 lg:flex-none lg:self-auto">
          <FeaturedProductCard product={featuredProduct} />
        </div>
      </div>
    </section>
  );
}
