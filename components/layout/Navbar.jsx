"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiMenu, FiX, FiShoppingBag } from "react-icons/fi";
import Button from "@/components/ui/Button";
import useNavTheme from "@/hook/useNavTheme";
import { fadeUp, iconSwap, pick, stagger, transitions } from "@/lib/motion";

const links = [
  { label: "Shop", href: "/#collection-section" },
  { label: "Furnitures", href: "/#categories-section" },
  { label: "Craft", href: "/#craft-section" },
  { label: "Blogs", href: "/#blogs-section" },
  { label: "Contact", href: "/contact" },
];

/* 44px row + 2 x 10px padding + 2px border */
const BAR_HEIGHT = 66;

function ShowNowLabel() {
  return (
    <span className="inline-flex items-center gap-2">
      Show Now
      <FiShoppingBag aria-hidden="true" size={15} />
    </span>
  );
}

export default function Navbar() {
  const headerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const theme = useNavTheme(headerRef);

  const [open, setOpen] = useState(false);
  const [panelHeight, setPanelHeight] = useState(560);

  /* mobile menu: lock scroll, size the panel, close on Escape / desktop resize */
  useEffect(() => {
    if (!open) return;

    const sizePanel = () => setPanelHeight(window.innerHeight - 32);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = (e) => e.matches && setOpen(false);

    sizePanel();
    document.body.style.overflow = "hidden";
    window.addEventListener("resize", sizePanel);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", sizePanel);
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  /* open menu is always dark glass; otherwise follow the section behind */
  const isDark = open || theme === "dark";

  const surface = open
    ? "border-white-20-15 bg-dark-7/70 backdrop-blur-2xl"
    : isDark
      ? "border-white-10-4 bg-white-10-4 backdrop-blur-xl"
      : "border-primary-14/10 bg-white-30-13 backdrop-blur-xl";

  const textTone = isDark ? "text-white-1" : "text-primary-14";
  const linkHover = isDark
    ? "hover:text-white-70-3"
    : "hover:text-secondary-10";

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-2.5 z-50 px-3 md:px-4"
    >
      <motion.div
        initial={false}
        animate={{ height: open ? panelHeight : BAR_HEIGHT }}
        transition={pick(reduceMotion, transitions.base)}
        className={`mx-auto flex max-w-240 flex-col overflow-hidden rounded-4xl border transition-colors duration-300 md:rounded-full ${textTone} ${surface}`}
      >
        {/* top row */}
        <div className="flex flex-none items-center justify-between p-2.5 md:grid md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Nuvora home"
            onClick={() => setOpen(false)}
            className="flex-none"
          >
            <Image
              src="/img/logo.png"
              alt="Nuvora"
              width={132}
              height={44}
              priority
              className={`h-11 w-auto transition-[filter] duration-300 ${
                isDark ? "" : "brightness-0"
              }`}
            />
          </Link>

          {/* tablet + desktop links */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-6 md:flex lg:gap-9"
          >
            {links.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`text-sm font-medium tracking-[-0.02em] transition-colors ${linkHover}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-self-end">
            {/* wrapper hides it on mobile (Button already sets display itself) */}
            <div className="hidden md:block">
              <Button
                href="/#collection-section"
                variant="dark"
                size="xs"
                className="h-11! px-7! text-[13px]!"
              >
                <ShowNowLabel />
              </Button>
            </div>

            {/* mobile: only the toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-full md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "menu"}
                  {...iconSwap}
                  transition={pick(reduceMotion, transitions.fast)}
                  className="grid place-items-center"
                >
                  {open ? <FiX size={22} /> : <FiMenu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-menu"
              variants={stagger()}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-1 flex-col px-2.5 pb-2.5 md:hidden"
            >
              <nav
                aria-label="Mobile"
                className="flex flex-1 flex-col items-center justify-center gap-6"
              >
                {links.map(({ label, href }) => (
                  <motion.div key={label} variants={fadeUp}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className="text-[15px] font-medium tracking-[-0.02em]"
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* delete this block if you don't want the CTA inside the menu */}
              <motion.div variants={fadeUp}>
                <Button
                  href="/#collection-section"
                  variant="dark"
                  size="xs"
                  onClick={() => setOpen(false)}
                  className="h-12! w-full text-sm!"
                >
                  <ShowNowLabel />
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
