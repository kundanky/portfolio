'use client';

/**
 * AnimatedTabs — adapted from EasyUI's Animated Tabs pattern
 * (https://easyui.site/components/animated-tabs): segmented tabs with a
 * sliding pill indicator and content cross-fade. Keyboard: arrows/Home/End.
 */
import React, { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { motionTransitions } from '../../lib/motion-tokens';

export interface AnimatedTabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface AnimatedTabsProps {
  tabs: AnimatedTabItem[];
  defaultTab?: string;
  onChange?: (id: string) => void;
  className?: string;
  ariaLabel?: string;
}

export function AnimatedTabs({
  tabs,
  defaultTab,
  onChange,
  className,
  ariaLabel = 'Tabs',
}: AnimatedTabsProps) {
  const [activeId, setActiveId] = useState(defaultTab ?? tabs[0]?.id);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId)
  );
  const activeTab = tabs[activeIndex];

  const select = (id: string, focus = false) => {
    setActiveId(id);
    onChange?.(id);
    if (focus) {
      const idx = tabs.findIndex((t) => t.id === id);
      tabRefs.current[idx]?.focus();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % tabs.length;
    else if (e.key === 'ArrowLeft')
      next = (activeIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      select(tabs[next].id, true);
    }
  };

  if (!activeTab) return null;

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        style={{
          gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
        }}
        className="grid gap-1 overflow-clip rounded-2xl border border-border bg-surface p-1.5 sm:rounded-full"
      >
        {tabs.map((tab, idx) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(tab.id)}
              className={cn(
                'relative flex min-h-11 min-w-0 items-center justify-center rounded-xl px-2 py-2 text-center text-[13px] leading-tight text-balance transition-colors focus-ring sm:rounded-full sm:px-3 sm:text-sm sm:whitespace-nowrap',
                isActive
                  ? 'font-medium text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={`${baseId}-pill`}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : motionTransitions.springMorph
                  }
                  className="absolute inset-0 rounded-xl border border-border bg-background shadow-xs sm:rounded-full"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 min-w-0">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab.id}
          role="tabpanel"
          id={`${baseId}-panel-${activeTab.id}`}
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={motionTransitions.easeSoft}
          className="mt-5 rounded-xl border border-border bg-surface p-5 sm:p-6"
        >
          {activeTab.content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
