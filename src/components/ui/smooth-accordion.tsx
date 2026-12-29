'use client';

/**
 * SmoothAccordion — adapted from EasyUI's Smooth Accordion pattern
 * (https://easyui.site/components/smooth-accordion): clean single-column
 * accordion, one item open, plus/minus affordance.
 */
import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motionTransitions } from '../../lib/motion-tokens';

export interface SmoothAccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface SmoothAccordionProps {
  items: SmoothAccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export function SmoothAccordion({
  items,
  defaultOpenId,
  className,
}: SmoothAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);
  const baseId = useId();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'w-full divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-11 w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-surface-raised focus-ring sm:px-5"
              >
                <span className="min-w-0 text-sm font-medium text-foreground">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground"
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  ) : (
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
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
                  <div className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground sm:px-5">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
