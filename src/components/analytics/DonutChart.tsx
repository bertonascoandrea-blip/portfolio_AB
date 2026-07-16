"use client";

import { motion } from "framer-motion";
import { donutArcDraw } from "@/lib/animations";

export interface DonutDatum {
  label: string;
  count: number;
}

interface DonutChartProps {
  data: DonutDatum[];
  /** Center caption under the total, e.g. "progetti". */
  unitLabel?: string;
  /** Drop the outer top margin and the legend list for tight, inline placements. */
  compact?: boolean;
}

/** Fixed two-slot palette reused from existing tokens — accent + neutral,
 * an "emphasis" pattern rather than a generated categorical hue. */
const STROKE_VARS = ["var(--copper)", "var(--slate)"];
const SWATCH_CLASSES = ["bg-copper", "bg-slate"];

const CX = 60;
const CY = 60;
const R = 50;

function polarPoint(angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CX + R * Math.cos(rad), y: CY + R * Math.sin(rad) };
}

/** Builds an SVG arc `d` path between two fractions (0–1) of the circle. */
function arcPath(startFrac: number, endFrac: number) {
  const startAngle = startFrac * 360;
  const endAngle = endFrac * 360;
  const start = polarPoint(startAngle);
  const end = polarPoint(endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${R} ${R} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

/**
 * Simple part-to-whole donut, hand-drawn SVG (no charting library). Each
 * slice is its own arc `<path>` so Framer Motion's native `pathLength` (0→1)
 * draws it on scroll; a small gap between slice fractions stands in for the
 * usual surface-color separator between touching marks.
 */
export default function DonutChart({ data, unitLabel = "progetti", compact = false }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  const gap = 0.015;

  const fractions = data.map((d) => (total > 0 ? d.count / total : 0));
  const cumulative = fractions.reduce<number[]>(
    (acc, f) => [...acc, (acc[acc.length - 1] ?? 0) + f],
    []
  );

  const segments = data.map((d, i) => {
    const fraction = fractions[i];
    const startFrac = (i === 0 ? 0 : cumulative[i - 1]) + gap / 2;
    const endFrac = Math.max(cumulative[i] - gap / 2, startFrac);
    return { ...d, fraction, d: arcPath(startFrac, endFrac) };
  });

  return (
    <div className={`flex flex-col items-center gap-6 ${compact ? "" : "mt-6"}`}>
      <div className={`relative ${compact ? "h-24 w-24" : "h-40 w-40"}`}>
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          role="img"
          aria-label={segments
            .map((s) => `${s.label}: ${s.count} (${Math.round(s.fraction * 100)}%)`)
            .join(", ")}
        >
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--navy-700)" strokeWidth="14" />
          {segments.map((s, i) => (
            <motion.path
              key={s.label}
              d={s.d}
              fill="none"
              stroke={STROKE_VARS[i % STROKE_VARS.length]}
              strokeWidth="14"
              strokeLinecap="round"
              custom={i}
              variants={donutArcDraw}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-display font-bold text-light ${compact ? "text-xl" : "text-3xl"}`}>
            {total}
          </span>
          {!compact && <span className="text-xs text-slate">{unitLabel}</span>}
        </div>
      </div>

      {!compact && (
        <ul className="flex w-full flex-col gap-2">
          {segments.map((s, i) => (
            <li key={s.label} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-light">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${SWATCH_CLASSES[i % SWATCH_CLASSES.length]}`}
                />
                {s.label}
              </span>
              <span className="font-display tabular-nums text-copper-ink">{s.count}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
