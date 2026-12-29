"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ExpandableDataRow } from "@/components/ui/expandable-data-row";
import { motionTransitions } from "@/lib/motion-tokens";

const IRAC_FIELDS = [
  {
    label: "Issue",
    body: "Can a self-taught person practise law in India, and what statutory rules govern who may enrol as an advocate?",
  },
  {
    label: "Rule",
    body: "Sections 24, 29, 30, and 33 of the Advocates Act, 1961, together with Bar Council of India (BCI) and All India Bar Examination (AIBE) eligibility rules.",
  },
  {
    label: "Analysis",
    body: "How those provisions and eligibility rules work together to govern enrolment as an advocate and the right to practise law in India, rather than treating legal knowledge alone as the deciding factor.",
  },
  {
    label: "Takeaway",
    body: "Who may practise law in India is governed by statutory enrolment and eligibility rules — legal research writing, not legal advice.",
  },
] as const;

export function ResearchSection() {
  const prefersReducedMotion = useReducedMotion();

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
          transition={motionTransitions.easeSoft}
          className="md:col-span-8"
        >
          <ExpandableDataRow
            defaultExpandedIds={["irac-001"]}
            items={[
              {
                id: "irac-001",
                title:
                  "Advocates Act, 1961: Can a self-taught person practise law in India?",
                meta: "IRAC Memo #001 · Statutory Analysis · Aug 2026",
                content: (
                  <div className="space-y-4 border-t border-border/60 pt-4">
                    <dl className="grid gap-4 sm:grid-cols-2">
                      {IRAC_FIELDS.map((field) => (
                        <div key={field.label}>
                          <dt className="font-mono text-[11px] font-medium tracking-widest text-foreground uppercase">
                            {field.label}
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed">
                            {field.body}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Section 24 · Section 29 · Section 30 · Section 33 · BCI / AIBE
                    </p>
                    <Link
                      href="/writing/advocates-act-irac-memo"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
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
