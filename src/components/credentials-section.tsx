"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motionTransitions } from "@/lib/motion-tokens";

const LEGAL_SKILLS = [
  "Contract Drafting (NDAs, Commercial Leases, Notices, Deeds, Wills)",
  "Legal Research (IRAC)",
  "Statutory Analysis",
  "Legal Operations",
  "Workflow Thinking",
] as const;

const TECHNICAL_SKILLS = [
  "Python",
  "SQL",
  "TypeScript",
  "OOP",
  "Git / GitHub",
  "AI Coding Assistants",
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
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
                <Award className="h-4 w-4" strokeWidth={1.75} />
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
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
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

      {/* Two-Column Skills */}
      <div className="mt-14 grid gap-10 border-t border-border/70 pt-12 md:grid-cols-12 lg:mt-16 lg:pt-14">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            04 · Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Skills
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:col-span-8">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Corporate Law &amp; Legal Ops
            </h3>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Technical
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {TECHNICAL_SKILLS.map((skill) => (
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
          </div>
        </div>
      </div>
    </section>
  );
}
