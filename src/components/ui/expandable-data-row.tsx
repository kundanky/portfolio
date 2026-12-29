'use client';

/**
 * ExpandableDataRow — adapted from EasyUI's Expandable Data Row pattern
 * (https://easyui.site/components/expandable-data-row): a minimal row
 * (title + meta + chevron) that expands in place to reveal detail fields.
 * Adapted to this site's neutral tokens; no table/dashboard styling.
 */
import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motionTransitions } from '../../lib/motion-tokens';

export interface ExpandableDataRowItem {
  id: string;
  title: string;
  meta?: string;
  content: React.ReactNode;
}

export interface ExpandableDataRowProps {
  items: ExpandableDataRowItem[];
  allowMultiple?: boolean;
  defaultExpandedIds?: string[];
  className?: string;
}

export function ExpandableDataRow({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  className,
}: ExpandableDataRowProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(defaultExpandedIds);
  const baseId = useId();
  const prefersReducedMotion = useReducedMotion();

  const toggle = (id: string) => {
    setExpandedIds((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div
      className={cn(
        'w-full divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = expandedIds.includes(item.id);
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
                onClick={() => toggle(item.id)}
                className="flex min-h-11 w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-surface-raised focus-ring sm:p-5"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-foreground sm:text-[15px]">
                    {item.title}
                  </span>
                  {item.meta && (
                    <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
                      {item.meta}
                    </span>
                  )}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : motionTransitions.springSnappy
                  }
                  className="shrink-0 text-muted-foreground"
                >
                  <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                </motion.span>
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
                  <div className="px-4 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-5">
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
