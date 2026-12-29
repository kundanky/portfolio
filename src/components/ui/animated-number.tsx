"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedNumberProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  padStart?: number;
  className?: string;
}

export function AnimatedNumber({
  value,
  duration = 700,
  prefix = "",
  suffix = "",
  padStart = 0,
  className,
}: AnimatedNumberProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = React.useState<number>(value);

  React.useEffect(() => {
    if (!inView || prefersReducedMotion) {
      return;
    }

    const startValue = value >= 100 ? Math.max(0, value - 24) : 0;
    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startValue + (value - startValue) * eased);
      setDisplay(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReducedMotion, value, duration]);

  const shown = !inView || prefersReducedMotion ? value : display;
  const formatted =
    padStart > 0 ? String(shown).padStart(padStart, "0") : String(shown);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
