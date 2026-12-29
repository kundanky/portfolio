"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionTransitions } from "@/lib/motion-tokens";

export interface AnimatedTabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface AnimatedTabsProps {
  items: AnimatedTabItem[];
  layoutId?: string;
  className?: string;
  ariaLabel?: string;
}

export function AnimatedTabs({
  items,
  layoutId = "animated-tab-pill",
  className,
  ariaLabel = "Skills categories",
}: AnimatedTabsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = React.useState(items[0]?.id ?? "");
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % items.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = items.length - 1;
    }
    if (nextIndex !== -1) {
      e.preventDefault();
      setActiveId(items[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface p-1.5"
      >
        {items.map((item, idx) => {
          const isActive = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                "relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-ring sm:text-[13px]",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : motionTransitions.springSnappy
                  }
                  className="absolute inset-0 rounded-lg border border-border bg-background shadow-xs"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <AnimatePresence mode="wait" initial={false}>
          {activeItem && (
            <motion.div
              key={activeItem.id}
              id={`tabpanel-${activeItem.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeItem.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {activeItem.content}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
