"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import { bulletContainer, bulletSlideLeft } from "@/lib/animations";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section id="esperienza">
      <SectionHeader label="Esperienza" title="Percorso professionale" />

      <div className="flex flex-col gap-6">
        {experience.map((item) => (
          <div key={item.company} className="rounded-2xl glass p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-xl font-semibold text-light">
                {item.role} <span className="text-copper-light">— {item.company}</span>
              </h3>
              <span className="font-display text-sm text-slate">{item.period}</span>
            </div>

            <motion.ul
              variants={bulletContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-4 flex flex-col gap-3"
            >
              {item.bullets.map((bullet) => (
                <motion.li
                  key={bullet}
                  variants={bulletSlideLeft}
                  className="flex gap-3 text-sm text-slate sm:text-base"
                >
                  <span className="slash font-display font-bold">/</span>
                  <span>{bullet}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
