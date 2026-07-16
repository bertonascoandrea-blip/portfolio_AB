"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { appleEase } from "@/lib/animations";

interface UseCountUpOptions {
  decimals?: number;
  duration?: number;
}

/**
 * Animates a number from 0 to `target` once the element scrolls into view,
 * Apple-style. Respects prefers-reduced-motion by jumping straight to the
 * final value instead of counting up.
 */
export function useCountUp<T extends HTMLElement>(target: number, options: UseCountUpOptions = {}) {
  const { decimals = 0, duration = 1.6 } = options;
  const ref = useRef<T>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    // Reduced motion shows the final value directly (see `display` below) —
    // no animation to run, so nothing to synchronize here.
    if (shouldReduceMotion || !isInView) return;

    const controls = animate(0, target, {
      duration,
      ease: appleEase,
      onUpdate: (latest) => setValue(latest),
    });

    return () => controls.stop();
  }, [isInView, target, shouldReduceMotion, duration]);

  const display = shouldReduceMotion ? target.toFixed(decimals) : value.toFixed(decimals);
  return { ref, display };
}
