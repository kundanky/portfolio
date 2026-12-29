"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}

/**
 * Scroll-linked reveal: opacity/translate are derived directly from the
 * element's position in the viewport, so scrolling back up retraces the
 * exact same movement in reverse — no one-way, run-once animation, and
 * fast scrolling can never leave an element stuck half-faded.
 *
 * The element fades/slides in over the first ~140px of travel into the
 * viewport, stays fully visible while it is being read, then fades/slides
 * out over the last ~140px as it leaves at the top. Entry and exit use
 * opposite translate directions, so neighbouring cards separate instead
 * of overlapping. Transform/opacity only — no layout shift, no
 * horizontal movement.
 */
export function ScrollReveal({ children, className, as = "div" }: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [ranges, setRanges] = useState<[number, number, number, number]>([
    0, 0.15, 0.85, 1,
  ]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const travel = window.innerHeight + el.offsetHeight;
      if (travel <= 0) return;
      const edgePx = Math.min(140, window.innerHeight * 0.2);
      const edge = Math.min(0.3, Math.max(0.04, edgePx / travel));
      setRanges([0, edge, 1 - edge, 1]);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const opacity = useTransform(scrollYProgress, ranges, [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, ranges, [20, 0, 0, -20]);

  const MotionTag = as === "article" ? motion.article : motion.div;

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      style={{ opacity, y, willChange: "transform, opacity" }}
    >
      {children}
    </MotionTag>
  );
}
