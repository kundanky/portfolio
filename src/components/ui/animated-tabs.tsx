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
        className="flex flex-wrap gap-1 rounded-full border border-border bg-surface p-1"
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
                'relative min-h-10 flex-1 rounded-full px-3 py-2 text-[13px] whitespace-nowrap transition-colors focus-ring sm:text-sm',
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
                  className="absolute inset-0 rounded-full border border-border bg-background shadow-xs"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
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
