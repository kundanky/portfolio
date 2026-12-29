"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileSearch,
  GitBranch,
  Landmark,
  Workflow,
} from "lucide-react";
import { motionTransitions } from "@/lib/motion-tokens";

const CONTRIBUTIONS = [
  {
    icon: Workflow,
    title: "Map a legal workflow",
    description:
      "Break a contract or legal-operations process into states, owners, and review points — the same thinking behind the Harvey Level 1 Legal Engineer credential.",
    href: "#education",
    linkLabel: "See credential",
  },
  {
    icon: FileSearch,
    title: "Research a statutory question",
    description:
      "Structure the issue, rule, and application in IRAC form, grounded in the statute and regulator rules that govern it.",
    href: "/writing/advocates-act-irac-memo",
    linkLabel: "Read IRAC Memo #001",
  },
  {
    icon: GitBranch,
    title: "Prototype the system in Python",
    description:
      "Model contracts and case records as strict OOP classes with controlled status transitions instead of informal tracking.",
    href: "#projects",
    linkLabel: "See the systems",
  },
  {
    icon: Landmark,
    title: "Support corporate-law work",
    description:
      "Assist with contract drafting for NDAs, commercial leases, notices, deeds, and wills, with legal-operations discipline.",
    href: "#capabilities",
    linkLabel: "See capabilities",
  },
] as const;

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
  const prefersReducedMotion = useReducedMotion();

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
            Concrete ways a corporate-law or legal-tech team could put this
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

        <div className="grid gap-5 sm:grid-cols-2 md:col-span-8">
          {CONTRIBUTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  ...motionTransitions.easeSoft,
                  delay: idx * 0.05,
                }}
                className="flex flex-col rounded-xl border border-border bg-surface p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-md py-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
                >
                  {item.linkLabel}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
