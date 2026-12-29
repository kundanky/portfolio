"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { AnimatedTabs } from "@/components/ui/animated-tabs";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motionTransitions } from "@/lib/motion-tokens";

const CREDLY_URL =
  "https://www.credly.com/badges/cc99120f-c835-4bb9-ac69-c9635f82d2fd";

const TIMELINE_ITEMS = [
  {
    id: "harvey",
    period: "Oct 2026",
    title: "Level 1 Legal Engineer — Harvey",
    organization: "Harvey Certified · Issued via Credly",
    badge: "Digital Credential",
    summary:
      "Legal engineering fundamentals, mapping legal workflows, identifying friction points, and designing legal-tech solutions.",
    verifyUrl: CREDLY_URL,
    icon: Award,
  },
  {
    id: "yclc",
    period: "2025 – 2030",
    title: "B.A. LL.B. (5-Year Integrated)",
    organization: "A.B.M.S.P.'s Yashwantrao Chavan Law College, Pune",
    badge: "Year 2, Semester III",
    summary:
      "Focused on corporate and commercial law, contract drafting, statutory interpretation, and technology transactions.",
    expectedYear: 2030,
    icon: GraduationCap,
  },
] as const;

const SKILL_TABS = [
  {
    id: "contract-legal-ops",
    label: "Contract & Legal Ops",
    content: (
      <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Drafting and structuring commercial agreements and modelling how
          contracts move cleanly from draft to execution to closure.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "NDAs",
            "Commercial Leases",
            "Notices",
            "Deeds",
            "Wills",
            "Workflow Mapping",
          ].map((skill) => (
            <Badge
              key={skill}
              variant="soft"
              tone="neutral"
              className="h-7 px-3 text-xs font-normal"
            >
              {skill}
            </Badge>
          ))}
        </div>
        <div className="mt-5 border-t border-border/60 pt-4">
          <Link
            href="/projects/legal-clm"
            className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
          >
            See the CLM system
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    ),
  },
  {
    id: "legal-research",
    label: "Legal Research",
    content: (
      <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Structured statutory analysis that separates the legal issue, the
          governing rule, and disciplined application.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["IRAC Method", "Statutory Analysis", "Case Record Modelling"].map(
            (skill) => (
              <Badge
                key={skill}
                variant="soft"
                tone="neutral"
                className="h-7 px-3 text-xs font-normal"
              >
                {skill}
              </Badge>
            )
          )}
        </div>
        <div className="mt-5 border-t border-border/60 pt-4">
          <Link
            href="/writing/advocates-act-irac-memo"
            className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
          >
            Read IRAC Memo #001
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    ),
  },
  {
    id: "backend-data",
    label: "Backend & Data",
    content: (
      <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Turning legal records and lifecycle rules into strict, typed data
          models with controlled validation and access.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Python", "OOP", "SQL", "TypeScript", "Git/GitHub"].map((skill) => (
            <Badge
              key={skill}
              variant="soft"
              tone="neutral"
              className="h-7 px-3 text-xs font-normal"
            >
              {skill}
            </Badge>
          ))}
        </div>
        <div className="mt-5 border-t border-border/60 pt-4">
          <Link
            href="/projects/legal-case-system"
            className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
          >
            See the case system
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    ),
  },
];

export function CredentialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = React.useState<string>("harvey");

  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      {/* Interactive Timeline: Credentials & Education */}
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            03 · Credentials
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Credentials &amp; Education
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Click either milestone to highlight its details and verification.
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
          <ol className="relative space-y-5 border-l border-border pl-6 sm:pl-8">
            {TIMELINE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedId === item.id;

              return (
                <li key={item.id} className="relative">
                  {/* Interactive Timeline Node */}
                  <button
                    type="button"
                    aria-label={`Select ${item.title}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      "absolute top-6 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-colors focus-ring sm:-left-[39px]",
                      isSelected
                        ? "border-foreground bg-foreground"
                        : "border-border-hover bg-background hover:border-foreground/60"
                    )}
                  />

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(item.id);
                      }
                    }}
                    className={cn(
                      "rounded-xl border p-5 transition-colors focus-ring sm:p-6",
                      isSelected
                        ? "border-foreground/30 bg-surface"
                        : "border-border bg-surface/50 hover:border-border-hover hover:bg-surface/80"
                    )}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <span
                          className={cn(
                            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-background transition-colors",
                            isSelected
                              ? "border-foreground/30 text-foreground"
                              : "border-border text-muted-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold tracking-tight text-foreground">
                              {item.title}
                            </h3>
                            <Badge
                              variant="outline"
                              tone="neutral"
                              className="h-5 px-2 text-[11px] font-normal"
                            >
                              {item.badge}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm font-medium text-foreground/85">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 font-mono text-xs text-muted-foreground sm:pt-1">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>

                    {"verifyUrl" in item && (
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          id="verify-harvey-credential"
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
                        >
                          Verify Credential on Credly
                          <ArrowUpRight
                            className="h-3.5 w-3.5 opacity-70"
                            strokeWidth={1.75}
                          />
                        </a>
                      </div>
                    )}

                    {"expectedYear" in item && (
                      <p className="mt-3 font-mono text-xs text-muted-foreground">
                        Expected Graduation:{" "}
                        <span className="text-foreground">
                          <AnimatedNumber
                            value={item.expectedYear}
                            duration={700}
                          />
                        </span>
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>

      {/* Animated Tabs: Skills */}
      <div
        id="capabilities"
        className="mt-14 grid scroll-mt-16 gap-10 border-t border-border/70 pt-12 md:grid-cols-12 lg:mt-16 lg:pt-14"
      >
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            04 · Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Skills
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Switch between legal operations, statutory research, and backend
            modelling.
          </p>
        </div>

        <div className="md:col-span-8">
          <AnimatedTabs
            items={SKILL_TABS}
            layoutId="skills-tab-indicator"
            ariaLabel="Skills categories"
          />
        </div>
      </div>
    </section>
  );
}
