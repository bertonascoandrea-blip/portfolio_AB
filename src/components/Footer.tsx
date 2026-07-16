"use client";

import { motion } from "framer-motion";
import { sectionFadeUp, buttonHover, buttonTap, buttonTransition } from "@/lib/animations";
import { contact } from "@/data/content";

export default function Footer() {
  return (
    <motion.footer
      id="contatti"
      variants={sectionFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="border-t border-navy-700 bg-navy-900/60"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 sm:py-20">
        <div className="flex flex-col gap-3">
          <span className="section-label text-sm">/ Contatti</span>
          <h2 className="text-section-title font-display font-bold text-light">
            Parliamone
          </h2>
          <p className="max-w-2xl text-slate">{contact.openTo}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <motion.a
            href={contact.cvHref}
            download
            whileHover={buttonHover}
            whileTap={buttonTap}
            transition={buttonTransition}
            className="inline-flex items-center rounded-full bg-copper px-6 py-3 font-display text-sm font-medium text-navy-950"
          >
            {contact.cvLabel}
          </motion.a>
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={buttonHover}
            whileTap={buttonTap}
            transition={buttonTransition}
            className="inline-flex items-center rounded-full border border-copper px-6 py-3 font-display text-sm font-medium text-copper-light"
          >
            {contact.email}
          </motion.a>
          <motion.a
            href={contact.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={buttonHover}
            whileTap={buttonTap}
            transition={buttonTransition}
            className="inline-flex items-center rounded-full border border-navy-600 px-6 py-3 font-display text-sm font-medium text-light"
          >
            LinkedIn — {contact.linkedin.label}
          </motion.a>
        </div>

        <div className="flex flex-col gap-4 border-t border-navy-700 pt-8 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="slash mr-1">/</span>
            {contact.city}
          </p>
          <p className="font-display text-light">
            AB<span className="slash">/</span>{" "}
            <span className="text-slate">
              © {new Date().getFullYear()} Andrea Bertonasco
            </span>
          </p>
        </div>

        <p className="max-w-3xl text-xs leading-relaxed text-slate/80">{contact.privacy}</p>
      </div>
    </motion.footer>
  );
}
