"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motionTransitions } from "@/lib/motion-tokens";

const NAV_LINKS = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Research", href: "/#research", id: "research" },
  { label: "Credentials", href: "/#education", id: "education" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = React.useState<string>("about");
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background/70 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-6 md:px-10"
      >
        <Link
          href="/#about"
          id="nav-brand"
          className="shrink-0 rounded-sm text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-75 focus-ring"
        >
          Kundan Yadav
        </Link>

        {/* Pill Navigation (Desktop) */}
        <ul
          className="hidden items-center gap-0.5 rounded-full border border-border bg-surface/70 p-1 md:flex"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const isHighlighted = hoveredLink ? hoveredLink === link.id : isActive;

            return (
              <li key={link.href}>
                <Link
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onClick={() => setActiveSection(link.id)}
                  className={cn(
                    "relative block rounded-full px-3.5 py-1.5 text-sm transition-colors focus-ring",
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : motionTransitions.springSnappy
                      }
                      className="absolute inset-0 rounded-full border border-border/80 bg-background shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-3 sm:gap-2">
          <button
            id="command-palette-trigger"
            type="button"
            onClick={openCommandPalette}
            aria-label="Open quick navigation command palette"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface/60 px-2.5 text-xs text-muted-foreground transition-colors hover:border-border-hover hover:bg-surface-raised hover:text-foreground focus-ring sm:px-3"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
            <kbd className="hidden font-mono text-[10px] sm:inline">⌘K</kbd>
          </button>

          <ThemeToggle />

          <Button
            id="mobile-menu-toggle"
            type="button"
            variant="ghost"
            size="icon"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="h-9 w-9 rounded-full border border-border bg-surface/60 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="overflow-hidden border-b border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4 md:px-10">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;

                return (
                  <li key={link.href}>
                    <Link
                      id={`mobile-nav-link-${link.id}`}
                      href={link.href}
                      onClick={() => {
                        setActiveSection(link.id);
                        setMobileOpen(false);
                      }}
                      className={cn(
                        "block rounded-full px-3.5 py-2 text-sm transition-colors",
                        isActive
                          ? "border border-border bg-surface font-medium text-foreground"
                          : "text-muted-foreground hover:bg-surface/60 hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
