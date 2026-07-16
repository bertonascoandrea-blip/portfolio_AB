import type { Variants, Transition } from "framer-motion";

/** Apple-style expo-out deceleration curve used for reveals */
export const appleEase = [0.16, 1, 0.3, 1] as const;

/** Apple-style standard easing used for quick UI transitions */
export const appleEaseStandard = [0.4, 0, 0.2, 1] as const;

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 17,
};

export const springSoft: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 20,
};

/* Hero orchestration */
export const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: appleEase },
  },
};

/* Navbar */
export const navbarDrop: Variants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 1.2, ease: appleEase },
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
    transition: { duration: 0.35, ease: appleEase },
  },
  exit: {
    scaleY: 0,
    opacity: 0,
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] },
  },
};

export const mobileMenuStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const mobileMenuItem: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

/* Generic section fade-up */
export const sectionFadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: appleEase },
  },
};

export const sectionHeaderReveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: appleEase },
  },
};

/* Word-by-word headline reveal (Apple-style blur + rise, staggered) */
export const wordContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const wordItem: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: appleEase },
  },
};

/* Card grids */
export const cardGridStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: appleEase },
  },
};

export const cardHover = {
  y: -4,
  transition: springSoft,
};

/* Timeline / education */
export const timelineDot: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: [0, 1.3, 1],
    opacity: 1,
    transition: { duration: 0.6, ease: appleEase },
  },
};

/* Experience bullets */
export const bulletContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export const bulletSlideLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: appleEase },
  },
};

/* Buttons */
export const buttonHover = {
  scale: 1.04,
  y: -2,
};

export const buttonTap = { scale: 0.96 };

export const buttonTransition: Transition = springSnappy;

/* Skill tags */
export const tagHover = {
  scale: 1.05,
};

/* Passion cards */
export const passionEmojiHover = {
  rotate: 12,
  scale: 1.2,
};

/* Analytics — minimal bar chart fill (grows from a left-anchored baseline) */
export const barFillGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.9, ease: appleEase },
  },
};

/* Analytics — donut/radial arc draw-on (each arc is its own <path>, so the
   reveal always runs 0 → 1; custom = segment index, used to stagger the delay) */
export const donutArcDraw: Variants = {
  hidden: { pathLength: 0 },
  visible: (index: number) => ({
    pathLength: 1,
    transition: { duration: 1, ease: appleEase, delay: index * 0.15 },
  }),
};
