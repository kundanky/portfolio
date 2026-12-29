"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText, FolderKanban } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { ClmStateSimulator } from "@/components/clm-state-simulator";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motionTransitions } from "@/lib/motion-tokens";

interface ProjectItem {
  id: string;
  href: string;
  title: string;
  subtitle: string;
  stackLine: string;
  description: string;
  tags: string[];
  icon: typeof FileText;
  githubUrl: string;
  codeLabel: string;
  proofLine: string;
  hasClmPreview?: boolean;
  hasCasePreview?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "contract-management",
    href: "/projects/legal-clm",
    title: "Legal Contract Management System",
    subtitle: "Enterprise CLM Workflow Simulation",
    stackLine: "Python • OOP • NDA & Lease Workflows",
    description:
      "Modeled NDA and Lease Agreement contracts as distinct classes with controlled document state transitions (Draft → Active → Terminated), mimicking enterprise CLM workflows.",
    tags: ["Python", "OOP", "CLM", "NDA & Lease"],
    icon: FileText,
    githubUrl:
      "https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/Contract_NDA_Agreement_OOP.py",
    codeLabel: "View contract code",
    proofLine: "Proof: Contract / NDA / LeaseAgreement classes in Python, plus the live lifecycle demo below.",
    hasClmPreview: true,
  },
  {
    id: "case-management",
    href: "/projects/legal-case-system",
    title: "Legal Case Management System",
    subtitle: "Structured Record Architecture",
    stackLine: "Python • OOP • Encapsulation & Inheritance",
    description:
      "Modeled case records with separate corporate vs. criminal attribute sets using encapsulation and inheritance for controlled data handling.",
    tags: ["Python", "OOP", "Legal Ops", "Encapsulation"],
    icon: FolderKanban,
    githubUrl:
      "https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/legal_OOP.py",
    codeLabel: "View case code",
    proofLine: "Proof: LegalCase base class with CriminalCase and CorporateCase subclasses in Python.",
    hasCasePreview: true,
  },
];

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            01 · Selected Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Featured Projects
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          Focused legal engineering and Python/OOP systems modeled on real
          corporate law and CLM workflows.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project, idx) => {
          const Icon = project.icon;

          return (
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...motionTransitions.easeSoft, delay: idx * 0.06 }}
              className="flex"
            >
              <SpotlightCard
                id={`project-${project.id}`}
                spotlightColor="rgba(128, 128, 128, 0.08)"
                spotlightSize={320}
                className="flex h-full w-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Python / OOP
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    <Link
                      href={project.href}
                      className="rounded-sm transition-opacity hover:opacity-80 focus-ring"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 font-mono text-[11px] text-foreground/80">
                    {project.stackLine}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {project.hasClmPreview && (
                    <div className="mt-4">
                      <ClmStateSimulator compact />
                    </div>
                  )}

                  {project.hasCasePreview && (
                    <div
                      className="mt-4 rounded-xl border border-border bg-surface/70 p-3.5"
                      role="img"
                      aria-label="Class hierarchy: LegalCase is the base class, extended by CorporateCase and CriminalCase"
                    >
                      <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                        Class hierarchy
                      </p>
                      <div className="mt-3 flex flex-col items-center gap-2 font-mono text-xs">
                        <span className="rounded-lg border border-foreground/40 bg-background px-3 py-1.5 font-semibold text-foreground">
                          LegalCase
                        </span>
                        <span className="h-3 w-px bg-border" aria-hidden="true" />
                        <div className="grid w-full grid-cols-2 gap-2 text-center">
                          <span className="min-w-0 break-words rounded-lg border border-border bg-background/70 px-1.5 py-1.5 text-foreground/90">
                            CorporateCase
                          </span>
                          <span className="min-w-0 break-words rounded-lg border border-border bg-background/70 px-1.5 py-1.5 text-foreground/90">
                            CriminalCase
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="mt-4 border-l-2 border-border pl-3 text-xs leading-relaxed text-muted-foreground">
                    {project.proofLine}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-border/60 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="soft"
                        tone="neutral"
                        className="h-5 px-2 text-[11px] font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      asChild
                      variant="default"
                      size="sm"
                      className="h-10 rounded-lg px-4 text-[13px]"
                    >
                      <Link id={`project-case-study-${project.id}`} href={project.href}>
                        Read Case Study
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={1.75} />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="h-10 rounded-lg px-4 text-[13px]"
                    >
                      <a
                        id={`project-github-${project.id}`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="mr-1.5 h-3.5 w-3.5" />
                        {project.codeLabel}
                        <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" strokeWidth={1.75} />
                      </a>
                    </Button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
