"use client";

import Section, { SectionHeader } from "./Section";
import ProjectCard from "./ProjectCard";
import HorizontalScrollGallery from "./HorizontalScrollGallery";
import { projectsMarketing, projectsMarketingNote } from "@/data/content";

export default function ProjectsMarketing() {
  return (
    <Section id="progetti-marketing" tone="light">
      <SectionHeader
        label="Progetti Marketing"
        title="Project work — Talent Garden"
        description={projectsMarketingNote}
      />

      <HorizontalScrollGallery>
        {projectsMarketing.map((project) => (
          <ProjectCard key={project.brand} {...project} />
        ))}
      </HorizontalScrollGallery>
    </Section>
  );
}
