'use client';

/**
 * InteractiveTimeline — adapted from EasyUI's Interactive Timeline pattern
 * (https://easyui.site/components/interactive-timeline), stripped of its
 * developer/telemetry styling: date + title rows on a plain line, expanding
 * to a one-line detail in the site's typography.
 */
import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { motionTransitions } from '../../lib/motion-tokens';

export interface InteractiveTimelineItem {
  id: string;
  period: string;
  title: string;
  detail: string;
}

export interface InteractiveTimelineProps {
  items: readonly InteractiveTimelineItem[];
  defaultSelectedId?: string;
  className?: string;
}

export function InteractiveTimeline({
  items,
  defaultSelectedId,
  className,
}: InteractiveTimelineProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    defaultSelectedId ?? items[0]?.id ?? null
  );
  const baseId = useId();
  const prefersReducedMotion = useReducedMotion();

  return (
    <ol className={cn('relative space-y-2 border-l border-border pl-6', className)}>
      {items.map((item) => {
        const isOpen = selectedId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-4 -left-[29px] h-2 w-2 rounded-full border transition-colors',
                isOpen
                  ? 'border-foreground bg-foreground'
                  : 'border-border bg-background'
              )}
            />
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setSelectedId(isOpen ? null : item.id)}
                className={cn(
                  'flex min-h-11 w-full flex-col items-start gap-0.5 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface focus-ring sm:flex-row sm:items-baseline sm:gap-4',
                  isOpen && 'bg-surface'
                )}
              >
                <span className="shrink-0 font-mono text-[11px] tracking-wider text-muted-foreground uppercase sm:w-28">
                  {item.period}
                </span>
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  {item.title}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    prefersReducedMotion
                      ? { height: 'auto', opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { height: 'auto', opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={motionTransitions.springGentle}
                  className="overflow-hidden"
                >
                  <p className="px-3 pt-1 pb-3 text-sm leading-relaxed text-muted-foreground sm:pl-[8.75rem]">
                    {item.detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
