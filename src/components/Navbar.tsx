"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-display text-sm text-slate transition-colors hover:text-light"
              >
                {link.label}
              </a>
            </li>
          ))}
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
