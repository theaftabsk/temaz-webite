/**
 * TEAMZ – Shared Framer Motion animation variants
 * All sections import from here for consistency.
 */

import type { Variants } from "framer-motion";

// ── Fade-up (default section entry) ────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Fade-in (no vertical shift) ────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// ── Scale-in (cards, badges) ───────────────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.93 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Slide-in from left ─────────────────────────────────────────
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Slide-in from right ────────────────────────────────────────
export const slideRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Stagger container ──────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

// ── Stagger item (used inside staggerContainer) ────────────────
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── List item (horizontal stagger) ────────────────────────────
export const listItem: Variants = {
  hidden: { opacity: 0, x: -18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 130, damping: 15 },
  },
};

// ── Section header (tag → title → subtitle) ───────────────────
export const headerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0 },
  },
};

export const headerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── Card hover (reusable whileHover) ──────────────────────────
export const cardHover = {
  y: -8,
  transition: { duration: 0.28, ease: "easeOut" as const },
};

// ── Subtle card hover (less dramatic lift) ────────────────────
export const cardHoverSubtle = {
  y: -4,
  transition: { duration: 0.28, ease: "easeOut" as const },
};

// ── Pop in (for badges, icons) ────────────────────────────────
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 250, damping: 18 },
  },
};

// ── Viewport defaults (once:true, 8% threshold) ───────────────
export const vpOnce = { once: true, margin: "0px 0px -60px 0px" };
