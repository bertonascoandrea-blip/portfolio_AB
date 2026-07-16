"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { sectionFadeUp, sectionHeaderReveal } from "@/lib/animations";
import WordReveal from "./WordReveal";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  /** Set when the header sits inside a custom flex/grid layout that owns its own spacing. */
  noMargin?: boolean;
}

export function SectionHeader({ label, title, description, noMargin = false }: SectionHeaderProps) {
  return (
    <motion.div
      variants={sectionHeaderReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className={`flex flex-col gap-4 ${noMargin ? "" : "mb-14 sm:mb-20"}`}
    >
      <span className="section-label text-sm">/ {label}</span>
      <h2 className="text-section-title font-display font-bold text-light text-balance">
        <WordReveal text={title} />
      </h2>
      {description && <p className="max-w-2xl text-slate">{description}</p>}
    </motion.div>
  );
}

interface SectionProps {
  id: string;
  className?: string;
  /** dark = near-black surface (default), light = white, fog = off-white gray */
  tone?: "dark" | "light" | "fog";
  children: ReactNode;
}

export default function Section({ id, className = "", tone = "dark", children }: SectionProps) {
  const toneClass =
    tone === "light" ? "tone-light bg-navy-950" : tone === "fog" ? "tone-light bg-navy-900" : "bg-navy-950";

  return (
    <motion.section
      id={id}
      variants={sectionFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative ${toneClass}`}
    >
      {/*
        Subtle tone bleed: softens the hard color cut where this section
        meets the one above it by washing a sliver of its own background
        upward across the seam. Intentionally understated — Apple itself
        often keeps section cuts crisp, so this is a light touch, not a
        crossfade.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 -translate-y-full opacity-70"
        style={{ background: "linear-gradient(to bottom, transparent, var(--navy-950))" }}
      />
      <div className={`mx-auto max-w-6xl px-6 py-28 sm:py-36 ${className}`}>{children}</div>
    </motion.section>
  );
}
