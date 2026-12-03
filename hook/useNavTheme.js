import { useEffect, useState } from "react";

/* Y position (px) where the floating navbar sits: top-4 (16) + half of 66 */
const SAMPLE_Y = 49;

function parseColor(value) {
  if (!value) return null;
  const nums = value.match(/-?\d*\.?\d+/g)?.map(Number);
  if (!nums) return null;

  if (value.startsWith("color(srgb")) {
    const [r, g, b, a = 1] = nums;
    return { r: r * 255, g: g * 255, b: b * 255, a };
  }
  if (value.startsWith("rgb")) {
    const [r, g, b, a = 1] = nums;
    return { r, g, b, a };
  }
  return null; // unknown format: keep walking up
}

const luminance = ({ r, g, b }) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

/** Finds the first opaque background behind the navbar and checks if it is dark. */
function isDarkBehind(headerEl) {
  const stack = document.elementsFromPoint(window.innerWidth / 2, SAMPLE_Y);

  for (const el of stack) {
    if (headerEl?.contains(el)) continue;

    for (let node = el; node; node = node.parentElement) {
      const color = parseColor(getComputedStyle(node).backgroundColor);
      if (color && color.a > 0.5) return luminance(color) < 0.5;
    }
  }
  return false;
}

/**
 * Returns "dark" | "light" depending on the section currently under the navbar.
 * No markup needed on sections: it reads their background color.
 */
export default function useNavTheme(headerRef) {
  const [theme, setTheme] = useState("dark"); // page starts on the dark hero

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setTheme(isDarkBehind(headerRef.current) ? "dark" : "light");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [headerRef]);

  return theme;
}
