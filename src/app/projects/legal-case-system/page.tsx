import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, AlertTriangle } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { CaseHierarchyDiagram } from "@/components/architecture-diagrams";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SITE_URL = "https://kundanky.vercel.app";

export const metadata: Metadata = {
  title: "Legal Case Management System — Kundan Kumar Yadav",
  description:
    "Python OOP prototype modeling separate Corporate and Criminal case record hierarchies with encapsulation and inheritance.",
  alternates: {
    canonical: `${SITE_URL}/projects/legal-case-system`,
  },
  openGraph: {
    title: "Legal Case Management System — Kundan Kumar Yadav",
    description:
      "Python OOP prototype modeling separate Corporate and Criminal case record hierarchies with encapsulation and inheritance.",
    url: `${SITE_URL}/projects/legal-case-system`,
    type: "article",
  },
};

export default function LegalCaseSystemPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col px-6 py-12 md:px-10 lg:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-ring"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Projects
        </Link>

        <Button asChild variant="outline" size="sm" className="h-8 rounded-lg text-xs">
          <a
            href="https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/legal_OOP.py"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon className="mr-1.5 h-3.5 w-3.5" />
            View case code
            <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" strokeWidth={1.75} />
          </a>
        </Button>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" tone="neutral" className="font-mono text-[11px] font-normal">
            Case Study · 02
          </Badge>
          <Badge variant="soft" tone="neutral" className="font-mono text-[11px] font-normal">
            Python • OOP • Encapsulation &amp; Inheritance
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Legal Case Management System
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A Python OOP prototype structuring legal matter records with distinct
          Corporate and Criminal attribute sets using inheritance and
          encapsulation for controlled data handling.
        </p>
      </header>

      {/* Architecture Diagram */}
      <section className="mt-10" aria-labelledby="hierarchy-heading">
        <h2
          id="hierarchy-heading"
          className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase"
        >
          OOP Class Hierarchy Diagram
        </h2>
        <CaseHierarchyDiagram />
      </section>

      {/* Structured Blocks */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface/60 p-6">
          <h2 className="font-mono text-xs font-medium tracking-widest text-foreground uppercase">
            Process
          </h2>
          <dl className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <div>
              <dt className="font-medium text-foreground">Legal Task</dt>
              <dd>Classify, store, and inspect structured matter records across corporate and criminal practice areas.</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Target User</dt>
              <dd>Law firm associates, litigation clerks, and legal operations analysts maintaining matter registries.</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Input</dt>
              <dd>Shared matter identifiers (ID, title, status, parties) plus practice-specific attributes for each subclass.</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Expected Output</dt>
              <dd>Encapsulated case objects that expose validated fields without mixing incompatible corporate and criminal schemas.</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-border bg-surface/60 p-6">
          <h2 className="font-mono text-xs font-medium tracking-widest text-foreground uppercase">
            Risk
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            <li>
              <strong className="font-medium text-foreground">Confidentiality:</strong>{" "}
              Corporate M&amp;A disputes and criminal defence files carry distinct confidentiality obligations and exposure profiles.
            </li>
            <li>
              <strong className="font-medium text-foreground">Privilege:</strong>{" "}
              Internal strategy notes must be kept separate from factual matter headers to protect attorney-client privilege.
            </li>
            <li>
              <strong className="font-medium text-foreground">Accuracy:</strong>{" "}
              Flat spreadsheets frequently allow invalid fields (e.g., bail status on a corporate transaction) to corrupt reporting.
            </li>
            <li>
              <strong className="font-medium text-foreground">Access Control:</strong>{" "}
              Production matter management requires ethical-wall rules and role-based permissions per practice group.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-surface/60 p-6">
          <h2 className="font-mono text-xs font-medium tracking-widest text-foreground uppercase">
            Review
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            <li>Verify matter classification (Corporate vs. Criminal) and party names at intake before record creation.</li>
            <li>Confirm status updates and sensitive attribute edits are reviewed by the assigned matter owner.</li>
            <li>Run conflict-of-interest checks before opening any new matter record in a real firm setting.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-dashed border-border bg-surface/40 p-6">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
            <h2 className="font-mono text-xs font-medium tracking-widest text-foreground uppercase">
              Limits / Status
            </h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            This project is a <strong className="font-medium text-foreground">Python OOP prototype simulation</strong>{" "}
            using fictional/sample data. It is not production legal software, does
            not include real authentication or persistent storage, and does not
            constitute legal advice.
          </p>
        </section>
      </div>


      <section className="mt-12 rounded-xl border border-border bg-surface/60 p-6 sm:p-8" aria-labelledby="code-heading">
        <h2 id="code-heading" className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
          From the Code
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The public Python code defines a shared <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">LegalCase</code> base
          class (case number, client, court, case type) extended by{" "}
          <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">CriminalCase</code> (adds offence) and{" "}
          <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">CorporateCase</code> (adds company name), with a
          separate usage file creating one of each.
        </p>
        <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground/90"><code>{`class LegalCase:
    # case_num, client_name, court, case_type

class CriminalCase(LegalCase):
    # adds offence

class CorporateCase(LegalCase):
    # adds company_name`}</code></pre>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          <a className="font-medium text-foreground underline-offset-4 hover:underline focus-ring rounded-sm" href="https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/legal_case_oop.py" target="_blank" rel="noopener noreferrer">
            See the usage examples
          </a>{" "}
          in the same repository folder.
        </p>
      </section>

      {/* Build Log */}
      <article className="mt-12 rounded-xl border border-border bg-background p-6 sm:p-8">
        <h2 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Problem → Built → Decisions → Next
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          <p>
            In legal practice, &ldquo;a case&rdquo; is never a uniform record. A
            corporate commercial matter tracks entities, jurisdictions, and deal
            or claim scope, while a criminal matter tracks offence categories,
            forums, and custody or bail status. Packing every possible field
            into one wide dictionary creates fragile records filled with
            irrelevant <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">None</code>{" "}
            values and makes validation hard to reason about.
          </p>
          <p>
            Using inheritance in Python keeps the model minimal and strict. A
            shared base <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">Case</code>{" "}
            class holds common metadata—case identifier, title, status, parties,
            and timestamps—while <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">CorporateCase</code>{" "}
            and <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">CriminalCase</code>{" "}
            extend it with only the attributes relevant to their domain.
          </p>
          <p>
            Encapsulation reinforces that boundary. Internal fields are stored
            behind protected/private naming conventions and controlled access
            methods so callers cannot silently attach unvalidated properties or
            overwrite sensitive matter identifiers in place. That mirrors how
            legal operations software enforces schema discipline before data
            ever reaches reporting dashboards or document automation templates.
          </p>
          <p>
            In a database-backed version, the class hierarchy would map onto
            normalized tables—a core <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">cases</code>{" "}
            table joined via foreign keys to <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">corporate_cases</code>{" "}
            and <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">criminal_cases</code>{" "}
            detail tables (class-table inheritance). That would pair cleanly
            with row-level security for ethical walls, full-text indexing for
            case lookup, and structured audit trails for every field change.
          </p>
        </div>
      </article>
    </main>
  );
}
