"use client";

import { motion } from "framer-motion";
import Section, { SectionHeader } from "./Section";
import { cardGridStagger, cardReveal, cardHover, passionEmojiHover } from "@/lib/animations";
import { passions } from "@/data/content";

export default function Passions() {
  return (
    <Section id="passioni">
      <SectionHeader label="Passioni" title="Fuori dal lavoro" />

      <motion.div
        variants={cardGridStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 sm:grid-cols-3"
      >
        {passions.map((passion) => (
          <motion.div
            key={passion.title}
            variants={cardReveal}
            whileHover={cardHover}
            className="rounded-2xl glass p-6 text-center"
          >
            <motion.span
              whileHover={passionEmojiHover}
              className="inline-block text-4xl"
              aria-hidden="true"
            >
              {passion.emoji}
            </motion.span>
            <h3 className="mt-4 font-display text-lg font-semibold text-light">
              {passion.title}
            </h3>
            <p className="mt-2 text-sm text-slate">{passion.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
