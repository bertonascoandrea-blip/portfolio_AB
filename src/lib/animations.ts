import type { Variants, Transition } from "framer-motion";

/**
 * Motion language, v2 — modeled directly on how Apple's own product pages
 * actually move: quiet, fast, compositor-only (transform + opacity, never
 * `filter: blur()` on large surfaces — expensive, and not what Apple ships),
 * no elastic/bounce overshoot, tight stagger. Micro-interactions stay under
 * ~250ms; entrance reveals sit in the 350–550ms band instead of the slower,
 * more theatrical timings of the previous pass.
 */

/** Apple's expo-out deceleration curve, used for every entrance reveal. */
export const appleEase = [0.16, 1, 0.3, 1] as const;

/** Apple's standard curve for quick, symmetric UI transitions. */
export const appleEaseStandard = [0.4, 0, 0.2, 1] as const;

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 28,
  mass: 0.6,
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 30,
  mass: 0.7,
};

/* Hero orchestration — tight stagger, no blur, no delay theatrics */
export const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.15,
    },
  },
};

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: appleEase },
  },
};

/* Navbar */
export const navbarDrop: Variants = {
  hidden: { y: -56, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, delay: 0.5, ease: appleEase },
  },
};

/*
 * GPU-friendly mobile menu reveal. The header is `position: fixed`, so
 * nothing below it reflows — meaning the menu can be scaled open on the
 * transform axis instead of animating `height` (a layout property), which
 * removes a source of jank on lower-end phones.
 */
export const mobileMenu: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: appleEase },
  },
  exit: {
    scaleY: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: appleEaseStandard },
  },
};

export const mobileMenuStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.04 } },
};

export const mobileMenuItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: appleEase } },
};

/* Generic section fade-up */
export const sectionFadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: appleEase },
  },
};

export const sectionHeaderReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: appleEase },
  },
};

/* Word-by-word headline reveal — fade + rise only, no blur filter */
export const wordContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.035, delayChildren: 0.02 },
  },
};

export const wordItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: appleEase },
  },
};

/* Card grids */
export const cardGridStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: appleEase },
  },
};

/** Restrained hover lift — Apple's own cards barely move. */
export const cardHover = {
  y: -3,
  boxShadow: "0 12px 24px -8px rgba(0, 0, 0, 0.18)",
  transition: springSoft,
};

/* Timeline / education — clean scale-in, no elastic overshoot */
export const timelineDot: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: appleEase },
  },
};

/* Experience bullets */
export const bulletContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export const bulletSlideLeft: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: appleEase },
  },
};

/* Buttons — quick, subtle, no bounce */
export const buttonHover = {
  scale: 1.02,
  y: -1,
};

export const buttonTap = { scale: 0.97 };

export const buttonTransition: Transition = springSnappy;

/* Skill tags */
export const tagHover = {
  scale: 1.03,
};

/* Passion cards — scale only, no rotate (Apple hovers don't spin things) */
export const passionEmojiHover = {
  scale: 1.12,
};

/* Data visuals — minimal bar chart fill (grows from a left-anchored baseline) */
export const barFillGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.7, ease: appleEase },
  },
};

/* Data visuals — donut/radial arc draw-on (each arc is its own <path>, so the
   reveal always runs 0 → 1; custom = segment index, used to stagger the delay) */
export const donutArcDraw: Variants = {
  hidden: { pathLength: 0 },
  visible: (index: number) => ({
    pathLength: 1,
    transition: { duration: 0.8, ease: appleEase, delay: index * 0.1 },
  }),
};
