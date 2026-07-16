"use client";

import { motion } from "framer-motion";
import { cardReveal, cardHover, tagHover } from "@/lib/animations";
import type { Project } from "@/data/content";

export default function ProjectCard({ brand, title, type, description, tags, stack }: Project) {
  return (
    <motion.article
      variants={cardReveal}
      whileHover={cardHover}
      className="group relative overflow-hidden rounded-2xl glass p-6 sm:p-8"
    >
      <span
        aria-hidden="true"
        className="absolute right-5 top-5 font-display text-2xl text-navy-600 transition-colors duration-300 group-hover:text-copper"
      >
        /
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(194,123,74,0.08) 0%, rgba(194,123,74,0) 55%)",
        }}
      />

      <div className="relative flex flex-col gap-4">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.2em] text-copper-ink">
            {brand}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold text-light sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate">{type}</p>
        </div>

        <p className="text-sm leading-relaxed text-slate sm:text-base">{description}</p>

        {stack && stack.length > 0 && (
          <p className="text-xs text-slate">
            <span className="text-copper-ink">Stack:</span> {stack.join(" · ")}
          </p>
        )}

        <ul className="mt-2 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <motion.li
              key={tag}
              whileHover={tagHover}
              className="tag-chip rounded-full px-3 py-1 text-xs"
            >
              {tag}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
