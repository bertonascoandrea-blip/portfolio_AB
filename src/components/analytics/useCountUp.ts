"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { appleEase } from "@/lib/animations";

interface UseCountUpOptions {
  decimals?: number;
  duration?: number;
}

const noopSubscribe = () => () => {};

/**
 * True once mounted on the client, false during SSR and the client's own
 * hydration pass — the standard `useSyncExternalStore` idiom for reading
 * client-only state without a setState-in-effect mismatch risk.
 */
function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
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
  // `useReducedMotion` reads matchMedia synchronously on mount, so it can
  // differ from the server-rendered pass (which always assumes no
  // preference) and trip a hydration mismatch. Gating on `mounted` keeps the
  // first client render identical to the server's until it's safe to diverge.
  const mounted = useMounted();

  useEffect(() => {
    if (!mounted || shouldReduceMotion || !isInView) return;

    const controls = animate(0, target, {
      duration,
      ease: appleEase,
      onUpdate: (latest) => setValue(latest),
    });

    return () => controls.stop();
  }, [mounted, isInView, target, shouldReduceMotion, duration]);

  const display =
    mounted && shouldReduceMotion ? target.toFixed(decimals) : value.toFixed(decimals);
  return { ref, display };
}
