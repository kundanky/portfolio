"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { UnfoldAccordion } from "@/components/ui/unfold-accordion";
import { Badge } from "@/components/ui/badge";
import { motionTransitions } from "@/lib/motion-tokens";

export function ResearchSection() {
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
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={motionTransitions.easeSoft}
          className="md:col-span-8"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="outline" tone="neutral" className="font-mono text-[11px] font-normal">
              <BookOpen className="h-3 w-3 text-muted-foreground" strokeWidth={1.75} />
              IRAC Memo #001
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              Aug 2026
            </span>
          </div>

          <UnfoldAccordion
            defaultOpen={["irac-001"]}
            items={[
              {
                id: "irac-001",
                title:
                  "Advocates Act, 1961: Can a self-taught person practise law in India?",
                subtitle: "IRAC Memo #001 · Statutory Analysis · Aug 2026",
                content: (
                  <div className="space-y-3 border-t border-border/60 pt-3">
                    <p>
                      <strong className="font-medium text-foreground">Takeaway:</strong>{" "}
                      Who may practise law in India is governed by statutory
                      enrolment and eligibility rules — this memo maps Sections
                      24, 29, 30, and 33 of the Advocates Act, 1961 alongside
                      Bar Council of India (BCI) / All India Bar Examination
                      (AIBE) requirements.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["Section 24", "Section 29", "Section 30", "Section 33", "BCI / AIBE"].map(
                        (item) => (
                          <Badge
                            key={item}
                            variant="soft"
                            tone="neutral"
                            className="h-5 px-2 text-[11px] font-normal"
                          >
                            {item}
                          </Badge>
                        )
                      )}
                    </div>
                    <Link
                      href="/writing/advocates-act-irac-memo"
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
                    >
                      Read memo summary
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                ),
              },
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}
