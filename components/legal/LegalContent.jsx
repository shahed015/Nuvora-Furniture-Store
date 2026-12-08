// /**
//  * Renders legal sections: serif heading + one or more paragraphs.
//  *
//  *   <LegalContent sections={[{ title: "Who we are", body: "..." }]} />
//  *
//  * body: a string, or an array of strings (one <p> each)
//  */

// const slugify = (text) =>
//   text
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");

// export default function LegalContent({ sections }) {
//   return (
//     <section className="px-5 pt-4 pb-24 md:px-10 md:pb-28 xl:px-14">
//       <div className="mx-auto max-w-220 space-y-12">
//         {sections.map(({ title, body }) => {
//           const paragraphs = Array.isArray(body) ? body : [body];

//           return (
//             <article key={title} id={slugify(title)} className="scroll-mt-28">
//               <h2 className="font-serif text-[1.875rem] leading-[1.1] tracking-[-0.01em] text-primary-14 md:text-[2.5rem]">
//                 {title}
//               </h2>

//               <div className="mt-5 space-y-4 text-base leading-[1.4] tracking-[-0.02em] text-[#57473A] md:mt-7 md:text-[17px]">
//                 {paragraphs.map((text, i) => (
//                   <p key={i}>{text}</p>
//                 ))}
//               </div>
//             </article>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

/**
 * Renders legal sections: serif heading + one or more paragraphs.
 *
 *   <LegalContent sections={[{ title: "Who we are", body: "..." }]} />
 *
 * body: a string, or an array of strings (one <p> each)
 */

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function LegalContent({ sections }) {
  return (
    <section className="px-4 pt-1 pb-20 md:px-10 md:pt-4 md:pb-28 xl:px-14">
      <div className="mx-auto max-w-220 space-y-10 md:space-y-12">
        {sections.map(({ title, body }) => {
          const paragraphs = Array.isArray(body) ? body : [body];

          return (
            <article key={title} id={slugify(title)} className="scroll-mt-28">
              <h2 className="font-serif text-[1.875rem] leading-[1.1] tracking-[-0.01em] text-primary-14 md:text-[2.5rem]">
                {title}
              </h2>

              <div className="mt-7 space-y-3 text-[15px] leading-[1.15] tracking-[-0.02em] text-[#57473A] md:text-[17px]">
                {paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
