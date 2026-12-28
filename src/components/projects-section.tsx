"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, FileText, FolderKanban } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { motionTransitions } from "@/lib/motion-tokens";

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  tags: string[];
  icon: typeof Code2;
  workflow?: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: "sql-code",
    index: "01",
    title: "SQL CODE v1.2.0",
    subtitle: "Mobile SQL IDE",
    meta: "Oct 2026 – Present",
    description:
      "Free, open-source, offline-first mobile SQL IDE built as a Progressive Web App (PWA) and packaged as an installable Android APK.",
    tags: ["SQL", "TypeScript", "PWA", "Android APK"],
    icon: Code2,
  },
  {
    id: "contract-management",
    index: "02",
    title: "Legal Contract Management System",
    subtitle: "Enterprise CLM Workflow Simulation",
    meta: "Python / OOP",
    description:
      "Modeled NDA and Lease Agreement contracts as distinct classes with controlled document state transitions (Draft → Active → Terminated), mimicking enterprise CLM workflows.",
    tags: ["Python", "OOP", "CLM"],
    icon: FileText,
    workflow: ["Draft", "Active", "Terminated"],
  },
  {
    id: "case-management",
    index: "03",
    title: "Legal Case Management System",
    subtitle: "Structured Record Architecture",
    meta: "Python / OOP",
    description:
      "Modeled case records with separate corporate vs. criminal attribute sets using encapsulation and inheritance for controlled data handling.",
    tags: ["Python", "OOP", "Encapsulation"],
    icon: FolderKanban,
  },
];

export function ProjectsSection() {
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
          Process-driven tools applying software engineering principles to legal
          workflows and developer productivity.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const Icon = project.icon;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...motionTransitions.easeSoft, delay: idx * 0.06 }}
              className="flex"
            >
              <SpotlightCard
                id={`project-${project.id}`}
                spotlightColor="rgba(128, 128, 128, 0.08)"
                spotlightSize={280}
                className="flex h-full w-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.meta}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {project.workflow && (
                    <div
                      aria-label="Document state transitions"
                      className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {project.workflow.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-1.5">
                          <span className="rounded border border-border bg-background px-2 py-0.5 text-foreground/90">
                            {step}
                          </span>
                          {i < project.workflow!.length - 1 && (
                            <ArrowRight className="h-3 w-3 opacity-60" strokeWidth={1.75} />
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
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
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
