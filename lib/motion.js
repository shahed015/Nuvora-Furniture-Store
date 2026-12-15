/**
 * Reusable motion presets for `motion/react`.
 *
 *   import { fadeUp, stagger, transitions, pick } from "@/lib/motion";
 *
 *   <motion.ul variants={stagger()} initial="hidden" animate="visible" exit="exit">
 *     <motion.li variants={fadeUp} />
 *   </motion.ul>
 */

export const ease = [0.22, 1, 0.36, 1];

export const transitions = {
  fast: { duration: 0.2, ease },
  base: { duration: 0.45, ease },
  slow: { duration: 0.8, ease },
  spring: { type: "spring", stiffness: 380, damping: 34 },
};

const noMotion = { duration: 0 };

/** Respect "prefers-reduced-motion": pick(useReducedMotion(), transitions.base) */
export const pick = (reduce, transition) => (reduce ? noMotion : transition);

export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.base },
  exit: { opacity: 0, transition: transitions.fast },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
  exit: { opacity: 0, y: 8, transition: transitions.fast },
};

/** Parent variant that staggers children using the same labels. */
export const stagger = ({ gap = 0.06, delay = 0.15 } = {}) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
});

/** Icon swap (menu <-> close). Spread on a keyed <motion.span>. */
export const iconSwap = {
  initial: { rotate: -90, opacity: 0, scale: 0.8 },
  animate: { rotate: 0, opacity: 1, scale: 1 },
  exit: { rotate: 90, opacity: 0, scale: 0.8 },
};

/** Height collapse (accordion, dropdowns). Use with initial/animate/exit:
 *    initial={{ height: 0, opacity: 0 }}
 *    animate={{ height: "auto", opacity: 1 }}
 *    exit={{ height: 0, opacity: 0 }}
 *    transition={pick(reduce, collapseTransition)}
 */
export const collapseTransition = {
  height: { duration: 0.45, ease },
  opacity: { duration: 0.3, ease },
};

/** Scroll reveal: spread on a <motion.*> element.
 *    <motion.section {...reveal}>...</motion.section>  */
export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -80px 0px" },
  transition: { duration: 0.6, ease },
};
