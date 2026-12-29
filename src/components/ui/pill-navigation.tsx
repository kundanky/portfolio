'use client';

/**
 * PillNavigation — adapted from EasyUI's Pill Navigation pattern
 * (https://easyui.site/components/pill-navigation): restrained segmented
 * pill nav with a sliding active indicator.
 */
import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

export interface PillNavLink {
  label: string;
  href: string;
  id: string;
}

export interface PillNavigationProps {
  links: readonly PillNavLink[];
  activeId: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export function PillNavigation({
  links,
  activeId,
  onSelect,
  className,
}: PillNavigationProps) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <ul
      className={cn('items-center gap-1', className)}
      onMouseLeave={() => setHoveredId(null)}
    >
      {links.map((link) => {
        const isActive = activeId === link.id;
        const isHighlighted = hoveredId ? hoveredId === link.id : isActive;
        return (
          <li key={link.href}>
            <Link
              id={`nav-link-${link.id}`}
              href={link.href}
              aria-current={isActive ? 'true' : undefined}
              onMouseEnter={() => setHoveredId(link.id)}
              onFocus={() => setHoveredId(link.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => onSelect?.(link.id)}
              className={cn(
                'relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-sm transition-colors focus-ring',
                isActive
                  ? 'font-medium text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {isHighlighted && (
                <motion.span
                  layoutId="nav-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-surface-raised/80"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
