"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import Section, { SectionHeader } from "./Section";
import MinimalBarChart from "./analytics/MinimalBarChart";
import { timelineDot, bulletContainer, bulletSlideLeft, cardReveal } from "@/lib/animations";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { education, analyticsDurations } from "@/data/content";

export default function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const { gsap } = getGsap();

      const tween = gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: timelineRef, dependencies: [] }
  );

  return (
    <Section id="formazione" tone="light">
      <SectionHeader label="Formazione" title="Timeline formativa" />

      <div ref={timelineRef} className="relative flex flex-col gap-10 pl-8 sm:pl-10">
        <span
          aria-hidden="true"
          className="absolute left-[5px] top-2 bottom-2 w-px bg-navy-600 sm:left-[7px]"
        />
        <span
          ref={progressRef}
          aria-hidden="true"
          style={{ transformOrigin: "top" }}
          className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-copper sm:left-[7px]"
        />

        {education.map((item) => (
          <div key={item.school} className="relative">
            <motion.span
              variants={timelineDot}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
              aria-hidden="true"
              className="absolute -left-8 top-1.5 h-3 w-3 rounded-full bg-copper sm:-left-10"
            />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-lg font-semibold text-light sm:text-xl">
                {item.school}
              </h3>
              <span className="font-display text-sm text-slate">{item.period}</span>
            </div>
            <p className="mt-1 text-copper-ink">
              {item.title}
              {item.detail && <span className="text-slate"> — {item.detail}</span>}
            </p>

            {item.bullets && (
              <motion.ul
                variants={bulletContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="mt-3 flex flex-col gap-2"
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
            )}
          </div>
        ))}
      </div>

      <motion.div
        variants={cardReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-10 rounded-2xl glass p-6 sm:p-8"
      >
        <p className="mb-5 font-display text-xs uppercase tracking-[0.15em] text-copper-ink">
          Durata del percorso
        </p>
        <MinimalBarChart
          data={analyticsDurations.map((d) => ({
            label: d.label,
            value: d.months,
            displayValue: `${d.months} mesi`,
          }))}
        />
      </motion.div>
    </Section>
  );
}
