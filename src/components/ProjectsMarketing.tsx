"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import ProjectCard from "./ProjectCard";
import HorizontalScrollGallery from "./HorizontalScrollGallery";
import DonutChart from "./analytics/DonutChart";
import { useCountUp } from "./analytics/useCountUp";
import { cardReveal } from "@/lib/animations";
import {
  projectsMarketing,
  projectsPersonal,
  projectsMarketingNote,
  analyticsProjectSplit,
} from "@/data/content";

function ProjectsTotalStat() {
  const total = projectsMarketing.length + projectsPersonal.length;
  const { ref, display } = useCountUp<HTMLSpanElement>(total, { duration: 1.2 });

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-light sm:text-5xl">
      {display}
    </span>
  );
}

export default function ProjectsMarketing() {
  return (
    <Section id="progetti-marketing" tone="light">
      <div className="mb-14 flex flex-col gap-10 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          noMargin
          label="Progetti Marketing"
          title="Project work — Talent Garden"
          description={projectsMarketingNote}
        />

        <motion.div
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="flex shrink-0 items-center gap-6 rounded-2xl glass p-6"
        >
          <div>
            <ProjectsTotalStat />
            <p className="mt-1 text-xs text-slate">Progetti realizzati in totale</p>
          </div>
          <DonutChart data={analyticsProjectSplit} compact />
        </motion.div>
      </div>

      <HorizontalScrollGallery>
        {projectsMarketing.map((project) => (
          <ProjectCard key={project.brand} {...project} />
        ))}
      </HorizontalScrollGallery>
    </Section>
  );
}
