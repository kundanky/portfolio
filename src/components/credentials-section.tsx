"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motionTransitions } from "@/lib/motion-tokens";

const CAPABILITY_GROUPS = [
  {
    title: "Contract Workflows",
    description:
      "Drafting and modelling how agreements move from draft to execution to closure.",
    items: [
      "Contract Drafting (NDAs, Commercial Leases, Notices, Deeds, Wills)",
      "Contract lifecycle / CLM workflow thinking",
      "Legal Operations",
    ],
    proof: { label: "See the CLM system", href: "/projects/legal-clm" },
    tools: ["Python", "OOP"],
  },
  {
    title: "Legal Research",
    description:
      "Structured statutory analysis that separates the issue, the rule, and the application.",
    items: ["Legal Research (IRAC)", "Statutory Analysis", "Workflow Thinking"],
    proof: { label: "Read IRAC Memo #001", href: "/writing/advocates-act-irac-memo" },
    tools: ["IRAC", "Advocates Act, 1961"],
  },
  {
    title: "Backend Modelling",
    description:
      "Turning legal records into strict data models with controlled access and validation.",
    items: [
      "Encapsulation & inheritance for case records",
      "State-transition rules for contract status",
      "Relational data thinking",
    ],
    proof: { label: "See the case system", href: "/projects/legal-case-system" },
    tools: ["Python", "SQL", "TypeScript", "Git / GitHub"],
  },
] as const;

const TIMELINE = [
  {
    period: "2025 – 2030",
    title: "B.A. LL.B. (5-Year Integrated)",
    detail: "A.B.M.S.P.'s Yashwantrao Chavan Law College, Pune · Year 2, Semester III",
  },
  {
    period: "Aug 2026",
    title: "IRAC Memo #001",
    detail: "Advocates Act, 1961 — statutory analysis of enrolment and practice eligibility",
  },
  {
    period: "Oct 2026",
    title: "Level 1 Legal Engineer — Harvey",
    detail: "Legal engineering fundamentals, workflow mapping, and legal-tech solution design",
  },
  {
    period: "Selected work",
    title: "2 Python Legal-Tech Systems",
    detail: "Contract lifecycle (CLM) and legal case management prototypes",
  },
] as const;

export function CredentialsSection() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      {/* Certification & Education */}
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            03 · Credentials
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Certification &amp; Education
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={motionTransitions.easeSoft}
          className="divide-y divide-border rounded-xl border border-border bg-surface md:col-span-8"
        >
          <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <span className="mt-0.5 flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border border-foreground/25 bg-background text-foreground">
                <Award className="h-5 w-5" strokeWidth={1.75} />
                <span className="font-mono text-[8px] font-semibold tracking-widest uppercase">
                  Harvey
                </span>
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    Level 1 Legal Engineer — Harvey
                  </h3>
                  <Badge variant="outline" tone="neutral" className="h-5 px-2 text-[11px] font-normal">
                    Digital Credential
                  </Badge>
                </div>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Legal engineering fundamentals, mapping legal workflows,
                  identifying friction points, and designing legal-tech
                  solutions.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Harvey Certified · Issued via Credly
                  </span>
                  <a
                    id="verify-harvey-credential"
                    href="https://www.credly.com/badges/cc99120f-c835-4bb9-ac69-c9635f82d2fd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
                  >
                    Verify Credential
                    <ArrowUpRight className="h-3 w-3 opacity-60" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs text-muted-foreground sm:pl-4 sm:pt-1">
              Issued Oct 2026
            </span>
          </div>

          <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
                <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  B.A. LL.B. (5-Year Integrated)
                </h3>
                <p className="mt-1 text-sm font-medium text-foreground/85">
                  A.B.M.S.P.&apos;s Yashwantrao Chavan Law College, Pune
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Year 2, Semester III (Expected Graduation: 2030)
                </p>
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs text-muted-foreground sm:pl-4 sm:pt-1">
              2025 – 2030
            </span>
          </div>
        </motion.div>
      </div>

      {/* Timeline */}
      <div className="mt-14 grid gap-10 border-t border-border/70 pt-12 md:grid-cols-12 lg:mt-16 lg:pt-14">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Timeline
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Path So Far
          </h2>
        </div>
        <ol className="relative space-y-6 border-l border-border pl-6 md:col-span-8">
          {TIMELINE.map((entry) => (
            <li key={entry.title} className="relative">
              <span
                className="absolute top-1.5 -left-[29px] h-2 w-2 rounded-full border border-border bg-background"
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {entry.period}
              </p>
              <h3 className="mt-1 text-sm font-semibold tracking-tight text-foreground">
                {entry.title}
              </h3>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                {entry.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Capability-grouped skills */}
      <div
        id="capabilities"
        className="mt-14 grid scroll-mt-16 gap-10 border-t border-border/70 pt-12 md:grid-cols-12 lg:mt-16 lg:pt-14"
      >
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            04 · Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Skills, With Proof
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Grouped by what each capability does, with the work that backs it
            up.
          </p>
        </div>

        <div className="grid gap-5 md:col-span-8 lg:grid-cols-3">
          {CAPABILITY_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col rounded-xl border border-border bg-surface p-5"
            >
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                {group.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {group.description}
              </p>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.tools.map((tool) => (
                  <Badge
                    key={tool}
                    variant="soft"
                    tone="neutral"
                    className="h-6 px-2.5 text-[11px] font-normal"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
              <Link
                href={group.proof.href}
                className="mt-4 inline-flex items-center gap-1.5 self-start rounded-md py-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
              >
                {group.proof.label}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
