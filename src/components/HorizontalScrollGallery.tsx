"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface HorizontalScrollGalleryProps {
  children: ReactNode[];
}

/**
 * On desktop (lg+), pins the section and scrubs the track horizontally as the
 * user scrolls vertically — Apple product-page style. Falls back to a normal
 * stacked/grid layout below lg and when reduced motion is requested.
 */
export default function HorizontalScrollGallery({ children }: HorizontalScrollGalleryProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const distance = () => track.scrollWidth - window.innerWidth + 96;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => "+=" + distance(),
            scrub: 0.4,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: pinRef, dependencies: [] }
  );

  return (
    <div
      ref={pinRef}
      className="relative lg:flex lg:min-h-[75vh] lg:items-center lg:overflow-hidden"
    >
      <div
        ref={trackRef}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:flex-nowrap lg:gap-8"
      >
        {children.map((child, i) => (
          <div key={i} className="lg:w-[30rem] lg:shrink-0">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
