"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  GitBranch,
  Landmark,
  Workflow,
} from "lucide-react";
import {
  SmoothAccordion,
  type SmoothAccordionItem,
} from "@/components/ui/smooth-accordion";

const ACCORDION_ITEMS: SmoothAccordionItem[] = [
  {
    id: "ndas-leases",
    title: "Drafting & structuring NDAs and lease workflows",
    subtitle: "Contract drafting · Legal operations",
    icon: <Landmark className="h-4 w-4" strokeWidth={1.75} />,
    content: (
      <div className="space-y-3 border-t border-border/60 pt-3">
        <p>
          Support drafting for NDAs, commercial leases, notices, deeds, and
          wills, and organize agreement lifecycles into clear states, owners, and
          review checkpoints.
        </p>
        <Link
          href="#capabilities"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
        >
          See Contract &amp; Legal Ops skills
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    ),
  },
  {
    id: "irac-research",
    title: "IRAC statutory research memos",
    subtitle: "Legal research · Statutory interpretation",
    icon: <FileSearch className="h-4 w-4" strokeWidth={1.75} />,
    content: (
      <div className="space-y-3 border-t border-border/60 pt-3">
        <p>
          Structure legal questions into Issue, Rule, Application, and
          Conclusion memoranda grounded in the governing statute and regulator
          rules.
        </p>
        <Link
          href="/writing/advocates-act-irac-memo"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
        >
          Read IRAC Memo #001
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    ),
  },
  {
    id: "python-prototyping",
    title: "Python/OOP legal-ops prototyping",
    subtitle: "Data modelling · Validation rules",
    icon: <GitBranch className="h-4 w-4" strokeWidth={1.75} />,
    content: (
      <div className="space-y-3 border-t border-border/60 pt-3">
        <p>
          Model contracts and case records as strict Python classes with
          encapsulated attributes and enforced status transitions instead of
          informal spreadsheet tracking.
        </p>
        <Link
          href="#projects"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
        >
          Explore featured systems
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    ),
  },
  {
    id: "workflow-mapping",
    title: "Legal workflow mapping",
    subtitle: "Harvey Level 1 Legal Engineer fundamentals",
    icon: <Workflow className="h-4 w-4" strokeWidth={1.75} />,
    content: (
      <div className="space-y-3 border-t border-border/60 pt-3">
        <p>
          Break contract review and legal-operations processes into repeatable
          steps, surface friction points, and scope practical process-driven
          improvements.
        </p>
        <Link
          href="#education"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
        >
          See Harvey credential
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    ),
  },
];

const CURRENTLY = [
  {
    label: "Studying",
    detail:
      "Second-year B.A. LL.B. at Yashwantrao Chavan Law College, Pune, focused on corporate and commercial law.",
  },
  {
    label: "Building",
    detail:
      "Python/OOP legal-tech prototypes for contract lifecycle and legal case management workflows.",
  },
  {
    label: "Writing",
    detail:
      "Structured IRAC memoranda and statutory analysis on Indian regulatory frameworks.",
  },
  {
    label: "Looking for",
    detail: "Corporate law and legal-tech internship opportunities.",
  },
] as const;

export function FocusSection() {
  return (
    <section
      id="focus"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            05 · Focus
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What I Can Do
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Concrete ways a corporate-law or legal-tech team can put this
            combination of legal research and Python to work.
          </p>

          <div className="mt-8 rounded-xl border border-border bg-surface/70 p-5">
            <h3 className="font-mono text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
              Currently
            </h3>
            <dl className="mt-4 space-y-4">
              {CURRENTLY.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold tracking-tight text-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="md:col-span-8">
          <SmoothAccordion
            items={ACCORDION_ITEMS}
            defaultOpen={["ndas-leases"]}
          />
        </div>
      </div>
    </section>
  );
}
