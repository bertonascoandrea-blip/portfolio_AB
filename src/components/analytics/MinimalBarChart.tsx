"use client";

import { motion } from "framer-motion";
import { cardGridStagger, barFillGrow } from "@/lib/animations";

export interface BarDatum {
  label: string;
  value: number;
  /** Optional formatted value shown next to the label (e.g. "29 mesi"). */
  displayValue?: string;
}

interface MinimalBarChartProps {
  data: BarDatum[];
  maxValue?: number;
}

/**
 * Minimal horizontal bar chart, markup + CSS only. Single accent hue (copper)
 * since bars are a nominal, single-series comparison — identity comes from
 * the direct label, not from color. Each bar grows in from a left-anchored
 * baseline on scroll, staggered across the list.
 */
export default function MinimalBarChart({ data, maxValue }: MinimalBarChartProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value), 1);

  return (
    <motion.ul
      variants={cardGridStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="flex flex-col gap-4"
    >
      {data.map((d) => {
        const pct = Math.min(Math.max((d.value / max) * 100, 4), 100);
        return (
          <li key={d.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="text-light">{d.label}</span>
              <span className="font-display tabular-nums text-copper-ink">
                {d.displayValue ?? d.value}
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-navy-700/50"
              aria-hidden="true"
            >
              <motion.div
                variants={barFillGrow}
                style={{ width: `${pct}%`, transformOrigin: "left" }}
                className="h-full rounded-full bg-copper"
              />
            </div>
          </li>
        );
      })}
    </motion.ul>
  );
}
