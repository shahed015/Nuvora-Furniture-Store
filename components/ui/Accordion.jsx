"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiPlus } from "react-icons/fi";
import { collapseTransition, pick, transitions } from "@/lib/motion";

/**
 * Reusable single-open accordion.
 *
 *   <Accordion items={[{ question: "...", answer: "..." }]} defaultOpen={0} />
 *
 * defaultOpen: index that starts open, or null for all closed.
 */
export default function Accordion({ items, defaultOpen = 0, className = "" }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  return (
    <div className={className}>
      {items.map(({ question, answer }, i) => {
        const open = openIndex === i;
        const buttonId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;

        return (
          <div
            key={question + i}
            className={`border-b transition-colors duration-300 last:border-b-0 ${
              open ? "border-taupe-9" : "border-taupe-9/40"
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span className="text-lg leading-[1.4] tracking-[-0.02em] text-primary-14 md:text-xl">
                  {question}
                </span>

                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: open ? 45 : 0 }}
                  transition={pick(reduceMotion, transitions.base)}
                  className="flex-none text-primary-17"
                >
                  <FiPlus size={20} />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={pick(reduceMotion, collapseTransition)}
                  className="overflow-hidden"
                >
                  {/* padding lives on the inner element so the height animates cleanly */}
                  <p className="pr-10 pb-7 text-base leading-[1.55] tracking-[-0.01em] text-secondary-10">
                    {answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
