"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motionTransitions } from "@/lib/motion-tokens";

const TAGS = [
  "Section 24",
  "Section 29",
  "Section 30",
  "Section 33",
  "BCI / AIBE",
] as const;

export function ResearchSection() {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = React.useState(true);

  return (
    <section
      id="research"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            02 · Writing
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Legal Research &amp; Writing
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Structured IRAC memoranda and statutory analysis focused on Indian
            regulatory frameworks.
          </p>
          <p className="mt-4 max-w-xs rounded-xl border border-dashed border-border bg-surface/50 px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
            Currently researching and writing structured IRAC memoranda on
            Indian regulatory frameworks. New memos are added here as they are
            completed.
          </p>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReducedMotion ? { duration: 0 } : motionTransitions.easeSoft
          }
          className="md:col-span-8"
        >
          {/* Expandable Data Row Table */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            {/* Header Row */}
            <div className="hidden grid-cols-12 gap-3 border-b border-border/80 bg-surface-raised/50 px-5 py-2.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase sm:grid">
              <span className="col-span-2">Date</span>
              <span className="col-span-3">Memo</span>
              <span className="col-span-6">Title</span>
              <span className="col-span-1 text-right">View</span>
            </div>

            {/* Data Row */}
            <div>
              <button
                id="irac-row-trigger"
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-controls="irac-row-panel"
                className={cn(
                  "grid w-full grid-cols-1 items-center gap-2 px-5 py-4 text-left transition-colors hover:bg-surface-raised/60 focus-ring sm:grid-cols-12 sm:gap-3",
                  expanded && "bg-surface-raised/40"
                )}
              >
                <span className="font-mono text-xs text-muted-foreground sm:col-span-2">
                  Aug 2026
                </span>

                <span className="sm:col-span-3">
                  <Badge
                    variant="outline"
                    tone="neutral"
                    className="font-mono text-[11px] font-normal"
                  >
                    <BookOpen
                      className="h-3 w-3 text-muted-foreground"
                      strokeWidth={1.75}
                    />
                    IRAC Memo #001
                  </Badge>
                </span>

                <span className="text-sm font-medium tracking-tight text-foreground sm:col-span-6">
                  Advocates Act, 1961: Can a self-taught person practise law in
                  India?
                </span>

                <span className="flex justify-end sm:col-span-1">
                  <motion.span
                    animate={{ rotate: expanded ? 180 : 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : motionTransitions.springSnappy
                    }
                    className="text-muted-foreground"
                  >
                    <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                  </motion.span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    id="irac-row-panel"
                    role="region"
                    aria-labelledby="irac-row-trigger"
                    initial={
                      prefersReducedMotion ? false : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { height: 0, opacity: 0 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : motionTransitions.springGentle
                    }
                    className="overflow-hidden border-t border-border/60 bg-background/50"
                  >
                    <div className="space-y-4 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                      <p>
                        <strong className="font-medium text-foreground">
                          Takeaway:
                        </strong>{" "}
                        Who may practise law in India is governed by statutory
                        enrolment and eligibility rules — this memo maps
                        Sections 24, 29, 30, and 33 of the Advocates Act, 1961
                        alongside Bar Council of India (BCI) / All India Bar
                        Examination (AIBE) requirements.
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {TAGS.map((item) => (
                          <Badge
                            key={item}
                            variant="soft"
                            tone="neutral"
                            className="h-5 px-2 text-[11px] font-normal"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>

                      <div className="pt-1">
                        <Link
                          href="/writing/advocates-act-irac-memo"
                          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
                        >
                          Read memo summary
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
