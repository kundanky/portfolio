import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, AlertTriangle } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { ClmStateSimulator } from "@/components/clm-state-simulator";
import { ClmStateDiagram } from "@/components/architecture-diagrams";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SITE_URL = "https://kundanky.vercel.app";

export const metadata: Metadata = {
  title: "Legal Contract Management System — Kundan Kumar Yadav",
  description:
    "Python OOP prototype modeling NDA and Lease Agreement contract lifecycles with enforced Draft → Active → Terminated state transitions.",
  alternates: {
    canonical: `${SITE_URL}/projects/legal-clm`,
  },
  openGraph: {
    title: "Legal Contract Management System — Kundan Kumar Yadav",
    description:
      "Python OOP prototype modeling NDA and Lease Agreement contract lifecycles with enforced Draft → Active → Terminated state transitions.",
    url: `${SITE_URL}/projects/legal-clm`,
    type: "article",
  },
};

export default function LegalClmCaseStudyPage() {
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
            href="https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/Contract_NDA_Agreement_OOP.py"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon className="mr-1.5 h-3.5 w-3.5" />
            View contract code
            <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" strokeWidth={1.75} />
          </a>
        </Button>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" tone="neutral" className="font-mono text-[11px] font-normal">
            Case Study · 01
          </Badge>
          <Badge variant="soft" tone="neutral" className="font-mono text-[11px] font-normal">
            Python • OOP • NDA &amp; Lease Workflows
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Legal Contract Management System
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A Python OOP prototype simulating enterprise Contract Lifecycle
          Management (CLM) workflows for Non-Disclosure Agreements (NDAs) and
          Commercial Lease Agreements using enforced state transitions.
        </p>
      </header>

      {/* Interactive Simulator */}
      <section className="mt-10" aria-labelledby="simulator-heading">
        <h2
          id="simulator-heading"
          className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase"
        >
          Interactive State-Transition Demo
        </h2>
        <ClmStateSimulator />
      </section>

      {/* Architecture Diagram */}
      <section className="mt-10" aria-labelledby="diagram-heading">
        <h2
          id="diagram-heading"
          className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase"
        >
          State-Machine Diagram
        </h2>
        <ClmStateDiagram />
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
              <dd>Track commercial contracts (NDAs and Lease Agreements) across drafting, execution, and closure.</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Target User</dt>
              <dd>In-house legal operations teams, corporate counsel, and contract managers reviewing lifecycle status.</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Input</dt>
              <dd>Contract type, party metadata, agreement-specific terms, and requested lifecycle transition action.</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Expected Output</dt>
              <dd>Validated state change or an explicit refusal preventing illegal lifecycle jumps (e.g., Terminated → Active).</dd>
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
              NDAs and commercial leases carry sensitive pricing, IP, and counterparty disclosures that require strict isolation.
            </li>
            <li>
              <strong className="font-medium text-foreground">Privilege:</strong>{" "}
              Draft redlines and legal review comments must remain segregated from executed business copies.
            </li>
            <li>
              <strong className="font-medium text-foreground">Accuracy:</strong>{" "}
              An erroneous status flip (such as marking a Draft as Active before signature) creates operational and compliance exposure.
            </li>
            <li>
              <strong className="font-medium text-foreground">Access Control:</strong>{" "}
              Production CLM tools require role-based permissions separating drafters, reviewers, and authorized signatories.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-surface/60 p-6">
          <h2 className="font-mono text-xs font-medium tracking-widest text-foreground uppercase">
            Review
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            <li>Confirm final counterparty execution and effective dates before allowing Draft → Active.</li>
            <li>Verify notice periods, cure clauses, and mutual consent documentation before Active → Terminated.</li>
            <li>Ensure audit logs record who triggered each transition and when, so closed records remain traceable.</li>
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
            not connect to a live database or e-signature provider, and does not
            constitute legal advice.
          </p>
        </section>
      </div>


      <section className="mt-12 rounded-xl border border-border bg-surface/60 p-6 sm:p-8" aria-labelledby="code-heading">
        <h2 id="code-heading" className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
          From the Code
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The public Python code models a shared <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">Contract</code> base
          class extended by <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">NDA</code> (with a
          confidentiality period) and <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">LeaseAgreement</code> (with a
          property address). A companion encapsulation exercise validates
          status against an allowed list — Pending, Active, Expired,
          Terminated — and rejects anything else.
        </p>
        <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground/90"><code>{`class Contract:
    def __init__(self, contract_id, party, start_date, status):
        ...

class NDA(Contract):
    # adds confidentiality_period

class LeaseAgreement(Contract):
    # adds property_address`}</code></pre>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          <a className="font-medium text-foreground underline-offset-4 hover:underline focus-ring rounded-sm" href="https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/encapsulatation_oop_legal.py" target="_blank" rel="noopener noreferrer">
            See the status-validation exercise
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
            Commercial contract management breaks down quickly when lifecycle
            status is stored as an unvalidated string. A developer or operations
            user can accidentally overwrite a terminated lease back to active,
            or jump a draft straight to terminated without an execution record.
            The goal of this Python prototype was to replace informal tracking
            with enforceable object-oriented rules.
          </p>
          <p>
            The design centers on a shared base contract abstraction with
            distinct subclasses for NDA and Lease Agreement records. Shared
            lifecycle behavior lives in one place, while agreement-specific
            fields remain isolated on their respective subclasses. Instead of
            letting external code mutate the status attribute directly, the
            model exposes explicit transition methods that consult an allowed
            state map: <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">Draft → Active</code>{" "}
            and <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">Active → Terminated</code>.
            Any attempt to skip a stage or reopen a terminated record is blocked
            immediately.
          </p>
          <p>
            Treating <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">Terminated</code>{" "}
            as an immutable terminal state mirrors how legal operations teams
            handle audit trails. If parties wish to renew or revive an expired
            NDA or lease, the correct legal process is executing a new agreement
            or a formal addendum—never silently rewriting historical status.
          </p>
          <p>
            Moving this prototype to a database-backed version would require
            three key changes: persisting contracts and an append-only
            transition audit log in a relational database (such as PostgreSQL)
            using transactions to prevent race conditions; adding role-based
            access control so only authorized signatories can call activation
            or termination endpoints; and storing document versions with
            cryptographic hashes so the exact executed text stays bound to the
            state history.
          </p>
        </div>
      </article>
    </main>
  );
}
