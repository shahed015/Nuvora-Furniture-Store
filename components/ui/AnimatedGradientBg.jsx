// // "use client";

// // import { motion, useReducedMotion } from "motion/react";

// // /**
// //  * Animated "sunrise" gradient behind inner-page heroes
// //  * (contact, faq, privacy-policy ...).
// //  *
// //  * Every color below was sampled from the reference video, at 6 heights,
// //  * on the left and on the right side of the page.
// //  *
// //  * The background has two states and cross-fades between them (~12.5s cycle):
// //  *   State A: pale lemon-white (left)  / lemon (right)
// //  *   State B: soft peach (left)        / near-white (right)
// //  * Each state is held for ~4-5s, the change itself takes ~1.5s.
// //  *
// //  * The gradient ends exactly on the page cream (#F0EBE5), so no mask is needed.
// //  * Usage: put it inside any `relative isolate` section.
// //  */

// // const CREAM = "#F0EBE5";

// // /* stops are [color, % of the 28rem (448px) height] */
// // const vertical = (stops) =>
// //   `linear-gradient(to bottom, ${stops.map(([c, p]) => `${c} ${p}%`).join(", ")})`;

// // const STATE_A = {
// //   left: vertical([
// //     ["#FCFCEC", 0],
// //     ["#FCFCEC", 5],
// //     ["#FAFAEA", 20],
// //     ["#F8F5E8", 36],
// //     ["#F5F1E7", 54],
// //     ["#F1EDE7", 75],
// //     [CREAM, 100],
// //   ]),
// //   right: vertical([
// //     ["#FCF4D2", 0],
// //     ["#FCF4D2", 5],
// //     ["#F9F2D5", 20],
// //     ["#F6EED8", 36],
// //     ["#F4EDDD", 54],
// //     ["#F1EBE2", 75],
// //     [CREAM, 100],
// //   ]),
// // };

// // const STATE_B = {
// //   left: vertical([
// //     ["#FBE9CB", 0],
// //     ["#FBE9CB", 5],
// //     ["#F9E8CE", 20],
// //     ["#F7EAD5", 36],
// //     ["#F4E9DA", 54],
// //     ["#F0EAE1", 75],
// //     [CREAM, 100],
// //   ]),
// //   right: vertical([
// //     ["#FDFDEA", 0],
// //     ["#FDFDEA", 5],
// //     ["#FBF9F7", 20],
// //     ["#F7F5F3", 36],
// //     ["#F5F0EF", 54],
// //     ["#F1EDE7", 75],
// //     [CREAM, 100],
// //   ]),
// // };

// // /* the right column fades in over the left one, blending across the middle */
// // const RIGHT_MASK = "linear-gradient(to right, transparent 28%, #000 72%)";

// // /* soft white diagonal beam that slowly sweeps across (visible on the left in the video) */
// // const BEAM =
// //   "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%)";

// // /* hold, quick change, hold. Mirrored, so A->B takes as long as B->A */
// // const CROSSFADE = {
// //   duration: 6.25,
// //   repeat: Infinity,
// //   repeatType: "mirror",
// //   ease: [0.9, 0, 0.1, 1],
// // };

// // function State({ left, right }) {
// //   return (
// //     <>
// //       <div className="absolute inset-0" style={{ background: left }} />
// //       <div
// //         className="absolute inset-0"
// //         style={{
// //           background: right,
// //           maskImage: RIGHT_MASK,
// //           WebkitMaskImage: RIGHT_MASK,
// //         }}
// //       />
// //     </>
// //   );
// // }

// // export default function AnimatedGradientBg({ className = "" }) {
// //   const reduceMotion = useReducedMotion();

// //   return (
// //     <div
// //       aria-hidden="true"
// //       className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-112 overflow-hidden ${className}`}
// //     >
// //       {/* state A (always underneath) */}
// //       <div className="absolute inset-0">
// //         <State {...STATE_A} />
// //       </div>

// //       {/* state B fades in and out on top */}
// //       <motion.div
// //         className="absolute inset-0"
// //         style={{ opacity: reduceMotion ? 0.4 : 0 }}
// //         animate={reduceMotion ? undefined : { opacity: [0, 1] }}
// //         transition={CROSSFADE}
// //       >
// //         <State {...STATE_B} />
// //       </motion.div>

// //       {/* sweeping beam */}
// //       {!reduceMotion && (
// //         <motion.div
// //           className="absolute -top-1/2 left-0 h-[200%] w-72"
// //           style={{ background: BEAM, rotate: -24 }}
// //           animate={{ x: ["-10vw", "28vw"] }}
// //           transition={{
// //             duration: 17,
// //             repeat: Infinity,
// //             repeatType: "mirror",
// //             ease: "easeInOut",
// //           }}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// "use client";

// import { motion, useReducedMotion } from "motion/react";

// /**
//  * Animated "sunrise" gradient behind inner-page heroes
//  * (contact, faq, privacy-policy ...).
//  *
//  * Every color below was sampled from the reference video, at 6 heights,
//  * on the left and on the right side of the page.
//  *
//  * The background has two states and cross-fades between them (~12.5s cycle):
//  *   State A: pale lemon-white (left)  / lemon (right)
//  *   State B: soft peach (left)        / near-white (right)
//  * Each state is held for ~4-5s, the change itself takes ~1.5s.
//  *
//  * The gradient ends exactly on the page cream (#F0EBE5), so no mask is needed.
//  * Usage: put it inside any `relative` section (no `isolate` / z-index on that section).
//  */

// const CREAM = "#F0EBE5";

// /* stops are [color, % of the 28rem (448px) height] */
// const vertical = (stops) =>
//   `linear-gradient(to bottom, ${stops.map(([c, p]) => `${c} ${p}%`).join(", ")})`;

// const STATE_A = {
//   left: vertical([
//     ["#FCFCEC", 0],
//     ["#FCFCEC", 5],
//     ["#FAFAEA", 20],
//     ["#F8F5E8", 36],
//     ["#F5F1E7", 54],
//     ["#F1EDE7", 75],
//     [CREAM, 100],
//   ]),
//   right: vertical([
//     ["#FCF4D2", 0],
//     ["#FCF4D2", 5],
//     ["#F9F2D5", 20],
//     ["#F6EED8", 36],
//     ["#F4EDDD", 54],
//     ["#F1EBE2", 75],
//     [CREAM, 100],
//   ]),
// };

// const STATE_B = {
//   left: vertical([
//     ["#FBE9CB", 0],
//     ["#FBE9CB", 5],
//     ["#F9E8CE", 20],
//     ["#F7EAD5", 36],
//     ["#F4E9DA", 54],
//     ["#F0EAE1", 75],
//     [CREAM, 100],
//   ]),
//   right: vertical([
//     ["#FDFDEA", 0],
//     ["#FDFDEA", 5],
//     ["#FBF9F7", 20],
//     ["#F7F5F3", 36],
//     ["#F5F0EF", 54],
//     ["#F1EDE7", 75],
//     [CREAM, 100],
//   ]),
// };

// /* the right column fades in over the left one, blending across the middle */
// const RIGHT_MASK = "linear-gradient(to right, transparent 28%, #000 72%)";

// /* soft white diagonal beam that slowly sweeps across (visible on the left in the video) */
// const BEAM =
//   "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%)";

// /* hold, quick change, hold. Mirrored, so A->B takes as long as B->A */
// const CROSSFADE = {
//   duration: 6.25,
//   repeat: Infinity,
//   repeatType: "mirror",
//   ease: [0.9, 0, 0.1, 1],
// };

// function State({ left, right }) {
//   return (
//     <>
//       <div className="absolute inset-0" style={{ background: left }} />
//       <div
//         className="absolute inset-0"
//         style={{
//           background: right,
//           maskImage: RIGHT_MASK,
//           WebkitMaskImage: RIGHT_MASK,
//         }}
//       />
//     </>
//   );
// }

// export default function AnimatedGradientBg({ className = "" }) {
//   const reduceMotion = useReducedMotion();

//   return (
//     <div
//       aria-hidden="true"
//       className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-112 overflow-hidden ${className}`}
//     >
//       {/* state A (always underneath) */}
//       <div className="absolute inset-0">
//         <State {...STATE_A} />
//       </div>

//       {/* state B fades in and out on top */}
//       <motion.div
//         className="absolute inset-0"
//         style={{ opacity: reduceMotion ? 0.4 : 0 }}
//         animate={reduceMotion ? undefined : { opacity: [0, 1] }}
//         transition={CROSSFADE}
//       >
//         <State {...STATE_B} />
//       </motion.div>

//       {/* sweeping beam */}
//       {!reduceMotion && (
//         <motion.div
//           className="absolute -top-1/2 left-0 h-[200%] w-72"
//           style={{ background: BEAM, rotate: -24 }}
//           animate={{ x: ["-10vw", "28vw"] }}
//           transition={{
//             duration: 17,
//             repeat: Infinity,
//             repeatType: "mirror",
//             ease: "easeInOut",
//           }}
//         />
//       )}
//     </div>
//   );
// }

"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Animated "sunrise" gradient behind inner-page heroes
 * (contact, faq, privacy-policy ...).
 *
 * Every color below was sampled from the reference video, at 6 heights,
 * on the left and on the right side of the page.
 *
 * The background has two states and cross-fades between them (~12.5s cycle):
 *   State A: pale lemon-white (left)  / lemon (right)
 *   State B: soft peach (left)        / near-white (right)
 * Each state is held for ~4-5s, the change itself takes ~1.5s.
 *
 * The gradient ends exactly on the page cream (#F0EBE5), so no mask is needed.
 * Usage: put it inside any `relative` section (no `isolate` / z-index on that section).
 */

const CREAM = "#F0EBE5";

/* stops are [color, % of the 28rem (448px) height] */
const vertical = (stops) =>
  `linear-gradient(to bottom, ${stops.map(([c, p]) => `${c} ${p}%`).join(", ")})`;

const STATE_A = {
  left: vertical([
    ["#FCFCEC", 0],
    ["#FCFCEC", 5],
    ["#FAFAEA", 20],
    ["#F8F5E8", 36],
    ["#F5F1E7", 54],
    ["#F1EDE7", 75],
    [CREAM, 100],
  ]),
  right: vertical([
    ["#FCF4D2", 0],
    ["#FCF4D2", 5],
    ["#F9F2D5", 20],
    ["#F6EED8", 36],
    ["#F4EDDD", 54],
    ["#F1EBE2", 75],
    [CREAM, 100],
  ]),
};

const STATE_B = {
  left: vertical([
    ["#FBE9CB", 0],
    ["#FBE9CB", 5],
    ["#F9E8CE", 20],
    ["#F7EAD5", 36],
    ["#F4E9DA", 54],
    ["#F0EAE1", 75],
    [CREAM, 100],
  ]),
  right: vertical([
    ["#FDFDEA", 0],
    ["#FDFDEA", 5],
    ["#FBF9F7", 20],
    ["#F7F5F3", 36],
    ["#F5F0EF", 54],
    ["#F1EDE7", 75],
    [CREAM, 100],
  ]),
};

/* the right column fades in over the left one, blending across the middle */
const RIGHT_MASK = "linear-gradient(to right, transparent 28%, #000 72%)";

/* The white beam is clipped by the container's bottom edge, which would leave a
   visible step. Fading everything out over the last 40% hides that edge. */
const FADE_OUT = "linear-gradient(to bottom, #000 60%, transparent 100%)";

/* soft white diagonal beam that slowly sweeps across (visible on the left in the video) */
const BEAM =
  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%)";

/* hold, quick change, hold. Mirrored, so A->B takes as long as B->A */
const CROSSFADE = {
  duration: 6.25,
  repeat: Infinity,
  repeatType: "mirror",
  ease: [0.9, 0, 0.1, 1],
};

function State({ left, right }) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: left }} />
      <div
        className="absolute inset-0"
        style={{
          background: right,
          maskImage: RIGHT_MASK,
          WebkitMaskImage: RIGHT_MASK,
        }}
      />
    </>
  );
}

export default function AnimatedGradientBg({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-112 overflow-hidden ${className}`}
      style={{ maskImage: FADE_OUT, WebkitMaskImage: FADE_OUT }}
    >
      {/* state A (always underneath) */}
      <div className="absolute inset-0">
        <State {...STATE_A} />
      </div>

      {/* state B fades in and out on top */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: reduceMotion ? 0.4 : 0 }}
        animate={reduceMotion ? undefined : { opacity: [0, 1] }}
        transition={CROSSFADE}
      >
        <State {...STATE_B} />
      </motion.div>

      {/* sweeping beam */}
      {!reduceMotion && (
        <motion.div
          className="absolute -top-1/2 left-0 h-[200%] w-72"
          style={{ background: BEAM, rotate: -24 }}
          animate={{ x: ["-10vw", "28vw"] }}
          transition={{
            duration: 17,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}
