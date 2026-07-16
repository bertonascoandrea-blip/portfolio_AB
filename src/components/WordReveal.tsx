"use client";

import { motion } from "framer-motion";
import { wordContainer, wordItem } from "@/lib/animations";

interface WordRevealProps {
  text: string;
  as?: "span";
  className?: string;
  viewport?: boolean;
}

/** Splits text into words and reveals them with a blur + rise stagger, Apple-style. */
export default function WordReveal({ text, className = "", viewport = true }: WordRevealProps) {
  const words = text.split(" ");

  return (
    <motion.span
      variants={wordContainer}
      initial="hidden"
      {...(viewport
        ? { whileInView: "visible", viewport: { once: true, amount: 0.6 } }
        : { animate: "visible" })}
      className={`inline ${className}`}
    >
      {words.map((word, i) => (
        <motion.span key={`${word}-${i}`} variants={wordItem} className="inline-block">
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
