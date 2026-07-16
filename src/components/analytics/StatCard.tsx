"use client";

import { motion } from "framer-motion";
import { cardReveal, cardHover } from "@/lib/animations";
import { useCountUp } from "./useCountUp";
import type { AnalyticsStat } from "@/data/content";

/**
 * Apple-style "hero number" stat tile: a large count-up value, a short label
 * and a detail line pointing back to the source (so every figure stays
 * verifiable against the content it comes from).
 */
export default function StatCard({ value, decimals = 0, prefix = "", suffix = "", label, detail }: AnalyticsStat) {
  const { ref, display } = useCountUp<HTMLParagraphElement>(value, { decimals });

  return (
    <motion.div
      variants={cardReveal}
      whileHover={cardHover}
      className="rounded-2xl glass p-6 sm:p-8"
    >
      <p ref={ref} className="font-display text-4xl font-bold text-light sm:text-5xl">
        {prefix && <span className="text-copper-ink">{prefix}</span>}
        {display}
        {suffix && <span className="text-copper-ink">{suffix}</span>}
      </p>
      <p className="mt-3 text-sm font-medium text-light">{label}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate">{detail}</p>
    </motion.div>
  );
}
