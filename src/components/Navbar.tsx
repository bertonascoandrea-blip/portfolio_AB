"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  navbarDrop,
  mobileMenu,
  mobileMenuStagger,
  mobileMenuItem,
  buttonHover,
  buttonTap,
  buttonTransition,
} from "@/lib/animations";
import { navLinks, contact } from "@/data/content";
import Magnetic from "./Magnetic";

/** All section ids present on the page, in document order, for scroll-spy. */
const sectionIds = [
  "top",
  "progetti-marketing",
  "progetti-personali",
  "esperienza",
  "formazione",
  "competenze",
  "numeri",
  "passioni",
  "contatti",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        // Pick the entry closest to the top of the "active band" so the
        // indicator only ever tracks a single section at a time.
        const topMost = visible.reduce((closest, entry) =>
          entry.boundingClientRect.top < closest.boundingClientRect.top ? entry : closest
        );
        setActiveId(topMost.target.id);
      },
      {
        // Treat the section crossing the middle band of the viewport as
        // "active" — a standard scroll-spy trick.
        rootMargin: "-45% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <motion.header
      variants={navbarDrop}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 inset-x-0 z-50 glass-nav ${
        scrolled ? "" : "glass-nav--transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-light"
        >
          AB<span className="slash">/</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = link.href === `#${activeId}`;
            return (
              <li key={link.href} className="relative py-1">
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`font-display text-sm transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    isActive ? "text-light" : "text-slate hover:text-light"
                  }`}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute inset-x-0 -bottom-1 h-px bg-copper"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                )}
              </li>
            );
          })}
        </ul>

        <Magnetic className="hidden md:inline-block">
          <motion.a
            href={contact.cvHref}
            download
            whileHover={buttonHover}
            whileTap={buttonTap}
            transition={buttonTransition}
            className="inline-flex items-center rounded-full border border-copper px-5 py-2 font-display text-sm text-copper-light"
          >
            Scarica CV
          </motion.a>
        </Magnetic>

        <button
          type="button"
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`block h-0.5 w-6 bg-light transition-transform duration-300 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-light transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-light transition-transform duration-300 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ transformOrigin: "top" }}
            className="md:hidden glass overflow-hidden"
          >
            <motion.ul
              variants={mobileMenuStagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-1 px-6 py-4"
            >
              {navLinks.map((link) => (
                <motion.li key={link.href} variants={mobileMenuItem}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-2 font-display text-base text-light"
                  >
                    <span className="slash mr-2">/</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={mobileMenuItem} className="pt-2">
                <a
                  href={contact.cvHref}
                  download
                  onClick={handleLinkClick}
                  className="inline-flex items-center rounded-full border border-copper px-5 py-2 font-display text-sm text-copper-light"
                >
                  Scarica CV
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
