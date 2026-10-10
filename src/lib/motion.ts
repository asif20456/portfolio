import type { Transition, Variants } from "framer-motion";

/** Shared "premium ease" — a soft, fast-out / slow-in curve. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const baseTransition: Transition = {
  duration: 0.6,
  ease: EASE_OUT,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE_OUT } },
};

/** Heading reveal: each word rises into place without clipping descenders. */
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "0.42em" },
  show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: EASE_OUT } },
};

/**
 * Cinematic text entrance: fades from blur to sharp while rising into place.
 * Used for dramatic headings where a plain rise feels flat.
 */
export const fadeBlur: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: EASE_OUT },
  },
};

export function staggerChildren(stagger = 0.07, delayChildren = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren } },
  };
}

/** Consistent in-view configuration across the site. */
export const viewportOnce = { once: true, amount: 0.2 } as const;

/**
 * Media query matching the site's mobile breakpoint. Components read this via
 * `useIsMobile` so a design-system breakpoint change stays a single edit.
 */
export const MOBILE_QUERY = "(max-width: 768px)";
