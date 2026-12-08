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
 * Reusable hero for inner pages (contact, faq, privacy-policy ...).
 *
 *   <PageHero title="Privacy" accent="Policy" description="..." align="left" />
 *
 * align:               "center" (contact) | "left" (privacy, faq, terms ...)
 * containerClassName:  max width of the content + divider
 *                      contact: "max-w-310"  |  legal / faq: "max-w-220" (default)
 *
 * NOTE: do not add `isolate` (or z-index) to this section. The gradient sits
 * at -z-10 and extends below the hero, so it must stay behind the next sections.
 */
export default function PageHero({
  title,
  accent,
  description,
  align = "center",
  containerClassName = "max-w-220",
  children,
}) {
  const centered = align === "center";

  return (
    <section className="relative px-4 pt-30 pb-10 md:px-10 md:pt-36 md:pb-20 xl:px-14">
      <AnimatedGradientBg />

      <div className={`mx-auto ${containerClassName}`}>
        <div className={centered ? "text-center" : "text-left"}>
          <h1 className="text-[clamp(2.15rem,1rem+4.4vw,4.5rem)] leading-none font-medium tracking-[-0.03em] text-primary-14">
            {title}{" "}
            <em className="ml-[0.06em] font-serif font-normal tracking-[-0.03em] text-primary-17 italic">
              {accent}
            </em>
          </h1>

          {description && (
            <p
              className={`mt-3 max-w-120 text-[15px] leading-[1.4] tracking-[-0.02em] text-secondary-10 md:mt-4 md:text-base ${
                centered ? "mx-auto" : ""
              }`}
            >
              {description}
            </p>
          )}
        </div>

        {children}

        {/* divider */}
        <div className="mt-7 h-px w-full bg-taupe-9/60" />
      </div>
    </section>
  );
}
