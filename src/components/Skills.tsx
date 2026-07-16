"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import { cardGridStagger, cardReveal, tagHover } from "@/lib/animations";
import { skillGroups, softSkills } from "@/data/content";

export default function Skills() {
  return (
    <Section id="competenze" tone="fog">
      <SectionHeader label="Competenze" title="Skills & tools" />

      <motion.div
        variants={cardGridStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group) => (
          <motion.div
            key={group.label}
            variants={cardReveal}
            className="rounded-2xl glass p-6"
          >
            <h3 className="font-display text-sm uppercase tracking-[0.15em] text-copper-ink">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <motion.li
                  key={skill}
                  whileHover={tagHover}
                  className="tag-chip rounded-full px-3 py-1.5 text-sm"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10">
        <h3 className="font-display text-sm uppercase tracking-[0.15em] text-copper-ink">
          Soft Skills
        </h3>
        <motion.ul
          variants={cardGridStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-4 flex flex-wrap gap-3"
        >
          {softSkills.map((skill) => (
            <motion.li
              key={skill}
              variants={cardReveal}
              whileHover={tagHover}
              className="tag-chip rounded-full px-4 py-2 text-sm text-light"
            >
              <span className="slash mr-2">/</span>
              {skill}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}
