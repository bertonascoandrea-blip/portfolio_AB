"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import ProjectCard from "./ProjectCard";
import { cardGridStagger } from "@/lib/animations";
import { projectsPersonal, projectsPersonalNote } from "@/data/content";

export default function ProjectsPersonal() {
  return (
    <Section id="progetti-personali" tone="fog">
      <SectionHeader
        label="Progetti Personali"
        title="Costruiti fuori dall'aula"
        description={projectsPersonalNote}
      />

      <motion.div
        variants={cardGridStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 sm:grid-cols-2"
      >
        {projectsPersonal.map((project) => (
          <ProjectCard key={project.brand} {...project} />
        ))}
      </motion.div>
    </Section>
  );
}
