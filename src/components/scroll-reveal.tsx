"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}

/**
 * Continuous scroll-linked movement: the element's translate is a direct,
 * monotonic function of its position travelling through the viewport.
 *
 * `scrollYProgress` runs 0 when the element's top reaches the bottom of
 * the viewport to 1 when its bottom leaves the top, and `y` maps that
 * whole journey linearly from +32px to -32px — the card drifts upward
 * for the entire time it is on screen, not just while entering/leaving.
 * Because y depends only on scroll position, scrolling back up retraces
 * the exact same movement in reverse, at any speed, with no timed
 * animation to finish, stick, or leave anything half-faded.
 *
 * Opacity stays at 1 throughout, so nothing ever disappears. Transform
 * only — no layout shift, no horizontal movement. Neighbouring cards use
 * the same direction and the grids' gaps absorb the small offset
 * difference between stacked cards, so they do not overlap.
 * `prefers-reduced-motion` renders static content.
 */
export function ScrollReveal({ children, className, as = "div" }: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [32, -32]);

  const MotionTag = as === "article" ? motion.article : motion.div;

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      style={{ y, willChange: "transform" }}
    >
      {children}
    </MotionTag>
  );
}
