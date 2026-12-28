"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText, FolderKanban, X } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motionTransitions } from "@/lib/motion-tokens";

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stackLine: string;
  description: string;
  tags: string[];
  icon: typeof FileText;
  githubUrl: string;
  workflow?: string[];
  details: {
    problem: string;
    architecture: string[];
    impact: string;
  };
}

const PROJECTS: ProjectItem[] = [
  {
    id: "contract-management",
    title: "Legal Contract Management System",
    subtitle: "Enterprise CLM Workflow Simulation",
    stackLine: "Python • OOP • NDA & Lease Workflows",
    description:
      "Modeled NDA and Lease Agreement contracts as distinct classes with controlled document state transitions (Draft → Active → Terminated), mimicking enterprise CLM workflows.",
    tags: ["Python", "OOP", "CLM", "NDA & Lease"],
    icon: FileText,
    githubUrl: "https://github.com/kundanky",
    workflow: ["Draft", "Active", "Terminated"],
    details: {
      problem:
        "Commercial contracts often move through ad-hoc email threads without enforceable lifecycle states, creating risk of premature execution, missed renewals, or unrecorded terminations.",
      architecture: [
        "Base Contract abstraction with distinct NDA and Lease Agreement subclasses encapsulating agreement-specific clauses and metadata.",
        "Controlled state machine enforcing valid lifecycle transitions (Draft → Active → Terminated) and blocking invalid edits.",
        "Process-driven design modeled directly after enterprise Contract Lifecycle Management (CLM) workflows.",
      ],
      impact:
        "Demonstrates how corporate legal operations rules can be translated into deterministic, maintainable Python domain models.",
    },
  },
  {
    id: "case-management",
    title: "Legal Case Management System",
    subtitle: "Structured Record Architecture",
    stackLine: "Python • OOP • Encapsulation & Inheritance",
    description:
      "Modeled case records with separate corporate vs. criminal attribute sets using encapsulation and inheritance for controlled data handling.",
    tags: ["Python", "OOP", "Legal Ops", "Encapsulation"],
    icon: FolderKanban,
    githubUrl: "https://github.com/kundanky",
    details: {
      problem:
        "Corporate litigation and criminal matters require fundamentally different data schemas, confidentiality rules, and status tracking—flat spreadsheets frequently mix or expose sensitive fields.",
      architecture: [
        "Hierarchical class design separating shared case metadata from specialized CorporateCase and CriminalCase attribute sets.",
        "Encapsulation patterns controlling read/write access to sensitive matter records and maintaining data integrity.",
        "Modular structure ready for future extension with SQL persistence, audit logging, or AI-assisted document triage.",
      ],
      impact:
        "Provides a clean, type-aware foundation for structured legal matter management aligned with legal engineering best practices.",
    },
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(
    null
  );

  React.useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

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
              initial={{ opacity: 0, y: 12 }}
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
                    {project.title}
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
                      id={`project-details-${project.id}`}
                      type="button"
                      variant="default"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="h-8 rounded-lg px-3.5 text-xs"
                    >
                      View Details
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="h-8 rounded-lg px-3.5 text-xs"
                    >
                      <a
                        id={`project-github-${project.id}`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="mr-1.5 h-3.5 w-3.5" />
                        GitHub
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

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key="project-modal-panel"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={motionTransitions.springSnappy}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl border border-border bg-background p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {selectedProject.stackLine}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 text-lg font-semibold tracking-tight text-foreground"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="h-8 w-8 rounded-full"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </Button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                    Problem Solved
                  </h4>
                  <p className="mt-1.5">{selectedProject.details.problem}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                    Architecture
                  </h4>
                  <ul className="mt-1.5 space-y-2">
                    {selectedProject.details.architecture.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                    Takeaway
                  </h4>
                  <p className="mt-1.5">{selectedProject.details.impact}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 border-t border-border pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </Button>
                <Button asChild size="sm">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="mr-1.5 h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
