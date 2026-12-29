"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothAccordion } from "@/components/ui/smooth-accordion";

const CONTRIBUTIONS = [
  {
    title: "Map a legal workflow",
    description:
      "Break a contract or legal-operations process into states, owners, and review points — the same thinking behind the Harvey Level 1 Legal Engineer credential.",
    href: "#education",
    linkLabel: "See credential",
  },
  {
    title: "Research a statutory question",
    description:
      "Structure the issue, rule, and application in IRAC form, grounded in the statute and regulator rules that govern it.",
    href: "/writing/advocates-act-irac-memo",
    linkLabel: "Read IRAC Memo #001",
  },
  {
    title: "Prototype the system in Python",
    description:
      "Model contracts and case records as strict OOP classes with controlled status transitions instead of informal tracking.",
    href: "#projects",
    linkLabel: "See the systems",
  },
  {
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
  return (
    <section
      id="focus"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      {/* Mobile/DOM order: heading → What I Can Do list → Currently.
          Desktop places Currently under the heading in the left column. */}
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4 md:col-start-1 md:row-start-1">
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
        </div>

        <div className="md:col-span-8 md:col-start-5 md:row-span-2 md:row-start-1">
          <SmoothAccordion
            defaultOpenId="map-a-legal-workflow"
            items={CONTRIBUTIONS.map((item) => ({
              id: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
              title: item.title,
              content: (
                <div>
                  <p>{item.description}</p>
                  <Link
                    href={item.href}
                    className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-md py-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-75 focus-ring"
                  >
                    {item.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              ),
            }))}
          />
        </div>

        <div className="md:col-span-4 md:col-start-1 md:row-start-2">
          <h3 className="font-mono text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
            Currently
          </h3>
          <SmoothAccordion
            className="mt-3"
            defaultOpenId="looking-for"
            items={CURRENTLY.map((item) => ({
              id: item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
              title: item.label,
              content: <p>{item.detail}</p>,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
