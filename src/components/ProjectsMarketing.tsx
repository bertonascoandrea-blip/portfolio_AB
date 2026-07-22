"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import ProjectCard from "./ProjectCard";
import { cardGridStagger } from "@/lib/animations";
import { projectsMarketing, projectsMarketingNote } from "@/data/content";

export default function ProjectsMarketing() {
  return (
    <Section id="progetti-marketing" tone="light">
      <SectionHeader
        label="Progetti Marketing"
        title="Project work — Talent Garden"
        description={projectsMarketingNote}
      />

      <motion.div
        variants={cardGridStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto flex max-w-2xl flex-col gap-6"
      >
        {projectsMarketing.map((project) => (
          <ProjectCard key={project.brand} {...project} />
        ))}
      </motion.div>
    </Section>
  );
}
