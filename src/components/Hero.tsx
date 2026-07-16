"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import {
  heroStagger,
  heroItem,
  buttonHover,
  buttonTap,
  buttonTransition,
} from "@/lib/animations";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { hero } from "@/data/content";
import Magnetic from "./Magnetic";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContentRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const slashRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const { gsap } = getGsap();

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=90%",
            scrub: 0.6,
            pin: true,
            pinSpacing: true,
          },
        });

        tl.to(
          pinContentRef.current,
          { scale: 0.86, y: -70, filter: "blur(3px)", opacity: 0.45, ease: "none" },
          0
        )
          .to(orbRef.current, { scale: 1.5, opacity: 0.6, ease: "none" }, 0)
          .to(slashRef.current, { scale: 1.12, opacity: 0.02, ease: "none" }, 0);

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden mesh-gradient pt-24"
    >
      {/* Floating copper orb */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(194,123,74,0.55) 0%, rgba(194,123,74,0) 70%)",
        }}
      />

      {/* Giant decorative slash */}
      <span
        ref={slashRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 select-none font-display text-[28rem] leading-none text-copper opacity-[0.06] md:text-[36rem]"
      >
        /
      </span>

      <div ref={pinContentRef} className="relative z-10 w-full">
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-4xl flex-col gap-6 px-6"
        >
          <motion.span
            variants={heroItem}
            className="font-display text-sm uppercase tracking-[0.2em] text-copper"
          >
            / Portfolio
          </motion.span>

          <motion.h1
            variants={heroItem}
            className="text-hero font-display font-bold text-light text-balance"
          >
            {hero.name}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="font-display text-lg text-copper-light sm:text-xl"
          >
            {hero.title}
          </motion.p>

          <motion.p variants={heroItem} className="max-w-2xl text-base text-slate sm:text-lg">
            {hero.bio}
          </motion.p>

          <motion.div variants={heroItem} className="mt-2 flex flex-wrap gap-4">
            <Magnetic>
              <motion.a
                href={hero.ctaPrimary.href}
                whileHover={buttonHover}
                whileTap={buttonTap}
                transition={buttonTransition}
                className="inline-flex items-center rounded-full bg-copper px-6 py-3 font-display text-sm font-medium text-navy-950"
              >
                {hero.ctaPrimary.label}
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                href={hero.ctaSecondary.href}
                download
                whileHover={buttonHover}
                whileTap={buttonTap}
                transition={buttonTransition}
                className="inline-flex items-center rounded-full border border-copper px-6 py-3 font-display text-sm font-medium text-copper-light"
              >
                {hero.ctaSecondary.label}
              </motion.a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-display text-xs uppercase tracking-[0.3em] text-slate">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-navy-600">
          <span className="animate-pulse-slow absolute inset-0 bg-copper" />
        </span>
      </motion.div>
    </section>
  );
}
