// import AnimatedGradientBg from "./AnimatedGradientBg";

// /**
//  * Reusable hero for inner pages (contact, faq, privacy-policy ...).
//  *
//  *   <PageHero title="Privacy" accent="Policy" description="..." align="left" />
//  *
//  * align:               "center" (contact) | "left" (privacy, faq)
//  * containerClassName:  max width of the content + divider
//  *                      contact: "max-w-310"  |  privacy / faq: "max-w-220" (default)
//  */
// export default function PageHero({
//   title,
//   accent,
//   description,
//   align = "center",
//   containerClassName = "max-w-220",
//   children,
// }) {
//   const centered = align === "center";

//   return (
//     <section className="relative isolate px-5 pt-32 pb-14 md:px-10 md:pt-36 md:pb-20 xl:px-14">
//       <AnimatedGradientBg />

//       <div className={`mx-auto ${containerClassName}`}>
//         <div className={centered ? "text-center" : "text-left"}>
//           <h1 className="text-[clamp(2.5rem,1rem+4.4vw,4.5rem)] leading-none font-medium tracking-[-0.03em] text-primary-14">
//             {title}{" "}
//             <em className="ml-[0.06em] font-serif font-normal tracking-[-0.03em] text-primary-17 italic">
//               {accent}
//             </em>
//           </h1>

//           {description && (
//             <p
//               className={`mt-4 max-w-120 text-base leading-[1.4] tracking-[-0.02em] text-secondary-10 ${
//                 centered ? "mx-auto" : ""
//               }`}
//             >
//               {description}
//             </p>
//           )}
//         </div>

//         {children}

//         {/* divider */}
//         <div className="mt-7 h-px w-full bg-taupe-9/60" />
//       </div>
//     </section>
//   );
// }

import AnimatedGradientBg from "./AnimatedGradientBg";

/**
 * Reusable hero for inner pages (contact, faq, privacy-policy, blogs ...).
 *
 *   <PageHero title="Privacy" accent="Policy" description="..." align="left" />
 *   <PageHero title="Long reads" accent="from the bench" size="large" divider={false} />
 *
 * align:               "center" (contact, blogs) | "left" (legal, faq)
 * size:                "default" (72px title, 16px text) | "large" (74px title, 18px text)
 * divider:             show the thin line under the hero (default true)
 * containerClassName:  max width of the content + divider
 *                      contact: "max-w-310"  |  legal / faq: "max-w-220" (default)
 *
 * The description is always left-aligned text. When align="center" the box is
 * centered but the lines still start on the same edge (like the reference).
 *
 * NOTE: do not add `isolate` (or z-index) to this section. The gradient sits
 * at -z-10 and extends below the hero, so it must stay behind the next sections.
 */

const SIZES = {
  default: {
    top: "md:pt-36",
    title: "text-[clamp(2.15rem,1rem+4.4vw,4.5rem)]",
    text: "mt-3 max-w-120 text-[15px] leading-[1.4] md:mt-4 md:text-base",
  },
  large: {
    top: "md:pt-38",
    title: "text-[clamp(2.15rem,1rem+4.7vw,4.625rem)]",
    text: "mt-3 max-w-160 text-[15px] leading-[1.25] md:mt-5 md:text-lg",
  },
};

export default function PageHero({
  title,
  accent,
  description,
  align = "center",
  size = "default",
  divider = true,
  bottomClassName,
  containerClassName = "max-w-220",
  children,
}) {
  const centered = align === "center";
  const s = SIZES[size] ?? SIZES.default;
  const bottom = bottomClassName ?? (divider ? "pb-10 md:pb-20" : "pb-12");

  return (
    <section
      className={`relative px-4 pt-30 ${bottom} md:px-10 ${s.top} xl:px-14`}
    >
      <AnimatedGradientBg />

      <div className={`mx-auto ${containerClassName}`}>
        <div className={centered ? "text-center" : "text-left"}>
          <h1
            className={`${s.title} leading-none font-medium tracking-[-0.03em] text-primary-14`}
          >
            {title}{" "}
            <em className="ml-[0.06em] font-serif font-normal tracking-[-0.03em] text-primary-17 italic">
              {accent}
            </em>
          </h1>

          {description && (
            <p
              className={`${s.text} tracking-[-0.02em] text-secondary-10 text-left ${
                centered ? "mx-auto" : ""
              }`}
            >
              {description}
            </p>
          )}
        </div>

        {children}

        {divider && <div className="mt-7 h-px w-full bg-taupe-9/60" />}
      </div>
    </section>
  );
}
