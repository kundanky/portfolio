'use client';

/**
 * AnimatedNumber — adapted from EasyUI's Animated Number pattern
 * (https://easyui.site/components/animated-number): independent column
 * digit-rolling for inline metrics. Rolls once when scrolled into view;
 * static under prefers-reduced-motion. Final value is exposed to AT.
 */
import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

export interface AnimatedNumberProps {
  value: number;
  className?: string;
}

function DigitColumn({
  digit,
  animate,
  delay,
}: {
  digit: number;
  animate: boolean;
  delay: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1em] w-[1ch] overflow-hidden align-baseline"
    >
      <motion.span
        className="absolute left-0 top-0 flex flex-col"
        initial={false}
        animate={{ y: animate ? `-${digit}em` : '0em' }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[1em] leading-[1em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function AnimatedNumber({ value, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();

  const digits = String(Math.abs(Math.trunc(value))).split('').map(Number);
  const animate = inView && !prefersReducedMotion;

  return (
    <span
      ref={ref}
      className={cn('inline-flex tabular-nums', className)}
      role="img"
      aria-label={String(value)}
    >
      {prefersReducedMotion ? (
        <span aria-hidden="true">{value}</span>
      ) : (
        digits.map((digit, i) => (
          <DigitColumn
            key={i}
            digit={digit}
            animate={animate}
            delay={i * 0.08}
          />
        ))
      )}
    </span>
  );
}
