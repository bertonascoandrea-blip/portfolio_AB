"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { sectionFadeUp, sectionHeaderReveal } from "@/lib/animations";
import WordReveal from "./WordReveal";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      variants={sectionHeaderReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="mb-14 flex flex-col gap-4 sm:mb-20"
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
      className={toneClass}
    >
      <div className={`mx-auto max-w-6xl px-6 py-28 sm:py-36 ${className}`}>{children}</div>
    </motion.section>
  );
}
