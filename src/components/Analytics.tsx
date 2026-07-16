"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import StatCard from "./analytics/StatCard";
import DonutChart from "./analytics/DonutChart";
import MinimalBarChart from "./analytics/MinimalBarChart";
import { cardGridStagger, cardReveal } from "@/lib/animations";
import {
  analyticsStats,
  analyticsProjectSplit,
  analyticsSkillDistribution,
  analyticsDurations,
} from "@/data/content";

/**
 * "In numeri" — a data-driven recap of the portfolio built entirely from
 * figures that already exist in src/data/content.ts (project counts, skill
 * group sizes, and dates/budgets quoted in the project descriptions). No
 * invented metrics, percentages, or KPIs.
 */
export default function Analytics() {
  const durationsData = analyticsDurations.map((d) => ({
    label: d.label,
    value: d.months,
    displayValue: `${d.months} mesi`,
  }));

  const skillsData = analyticsSkillDistribution.map((d) => ({
    label: d.label,
    value: d.count,
  }));

  return (
    <Section id="numeri" tone="light">
      <SectionHeader
        label="In numeri"
        title="Il percorso, in cifre"
        description="Una lettura sintetica dei numeri dietro ai progetti, alle competenze e all'esperienza — tutti verificabili nelle sezioni precedenti."
      />

      <motion.div
        variants={cardGridStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {analyticsStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </motion.div>

      <motion.div
        variants={cardGridStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-6 grid gap-6 lg:grid-cols-3"
      >
        <motion.div variants={cardReveal} className="rounded-2xl glass p-6 sm:p-8">
          <h3 className="font-display text-sm uppercase tracking-[0.15em] text-copper-ink">
            Progetti realizzati
          </h3>
          <p className="mt-1 text-xs text-slate">Marketing vs personali</p>
          <DonutChart data={analyticsProjectSplit} />
        </motion.div>

        <motion.div variants={cardReveal} className="rounded-2xl glass p-6 sm:p-8">
          <h3 className="font-display text-sm uppercase tracking-[0.15em] text-copper-ink">
            Competenze per area
          </h3>
          <p className="mt-1 text-xs text-slate">
            Numero di strumenti/competenze per categoria
          </p>
          <div className="mt-6">
            <MinimalBarChart data={skillsData} />
          </div>
        </motion.div>

        <motion.div variants={cardReveal} className="rounded-2xl glass p-6 sm:p-8">
          <h3 className="font-display text-sm uppercase tracking-[0.15em] text-copper-ink">
            Durata del percorso
          </h3>
          <p className="mt-1 text-xs text-slate">Mesi di esperienza e formazione</p>
          <div className="mt-6">
            <MinimalBarChart data={durationsData} />
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
