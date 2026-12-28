import * as React from "react";

export function ClmStateDiagram({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface/50 p-4 sm:p-6">
        <svg
          viewBox="0 0 760 220"
          role="img"
          aria-labelledby="clm-diagram-title clm-diagram-desc"
          className="h-auto w-full min-w-[520px] text-foreground"
        >
          <title id="clm-diagram-title">
            Legal Contract Lifecycle State-Machine Diagram
          </title>
          <desc id="clm-diagram-desc">
            State machine for NDA and Lease Agreement contracts showing allowed
            transitions Draft to Active to Terminated, and blocked reversals from
            Terminated back to Draft or Active.
          </desc>
          <defs>
            <marker
              id="arrow-solid"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="currentColor" />
            </marker>
            <marker
              id="arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1 L 8 5 L 0 9 z"
                fill="currentColor"
                fillOpacity="0.45"
              />
            </marker>
          </defs>

          {/* Draft node */}
          <rect
            x="30"
            y="60"
            width="180"
            height="76"
            rx="12"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <text
            x="120"
            y="92"
            textAnchor="middle"
            fill="currentColor"
            fontSize="15"
            fontWeight="600"
            fontFamily="var(--font-geist-sans), sans-serif"
          >
            Draft
          </text>
          <text
            x="120"
            y="114"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            NDA / Lease editable
          </text>

          {/* Active node */}
          <rect
            x="290"
            y="60"
            width="180"
            height="76"
            rx="12"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <text
            x="380"
            y="92"
            textAnchor="middle"
            fill="currentColor"
            fontSize="15"
            fontWeight="600"
            fontFamily="var(--font-geist-sans), sans-serif"
          >
            Active
          </text>
          <text
            x="380"
            y="114"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            Executed &amp; binding
          </text>

          {/* Terminated node */}
          <rect
            x="550"
            y="60"
            width="180"
            height="76"
            rx="12"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <text
            x="640"
            y="92"
            textAnchor="middle"
            fill="currentColor"
            fontSize="15"
            fontWeight="600"
            fontFamily="var(--font-geist-sans), sans-serif"
          >
            Terminated
          </text>
          <text
            x="640"
            y="114"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            Terminal audit state
          </text>

          {/* Allowed: Draft -> Active */}
          <line
            x1="210"
            y1="98"
            x2="286"
            y2="98"
            stroke="currentColor"
            strokeWidth="1.6"
            markerEnd="url(#arrow-solid)"
          />
          <text
            x="248"
            y="84"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10.5"
            fontFamily="var(--font-geist-mono), monospace"
          >
            activate()
          </text>

          {/* Allowed: Active -> Terminated */}
          <line
            x1="470"
            y1="98"
            x2="546"
            y2="98"
            stroke="currentColor"
            strokeWidth="1.6"
            markerEnd="url(#arrow-solid)"
          />
          <text
            x="508"
            y="84"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10.5"
            fontFamily="var(--font-geist-mono), monospace"
          >
            terminate()
          </text>

          {/* Blocked: Draft -> Terminated */}
          <path
            d="M 120 60 C 120 18, 640 18, 640 56"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeDasharray="5 5"
            markerEnd="url(#arrow-muted)"
          />
          <text
            x="380"
            y="24"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="10.5"
            fontFamily="var(--font-geist-mono), monospace"
          >
            × Blocked: cannot skip Active
          </text>

          {/* Blocked reversal: Terminated -> Draft / Active */}
          <path
            d="M 640 136 C 640 190, 120 190, 120 140"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeDasharray="5 5"
            markerEnd="url(#arrow-muted)"
          />
          <path
            d="M 600 136 C 600 164, 380 164, 380 140"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeDasharray="5 5"
            markerEnd="url(#arrow-muted)"
          />
          <text
            x="380"
            y="202"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="10.5"
            fontFamily="var(--font-geist-mono), monospace"
          >
            × Blocked: Terminated cannot revert to Draft or Active
          </text>
        </svg>
      </div>
      <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
        Solid arrows represent allowed transitions; dashed arrows represent
        enforced blocked transitions in the Python OOP state machine.
      </figcaption>
    </figure>
  );
}

export function CaseHierarchyDiagram({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface/50 p-4 sm:p-6">
        <svg
          viewBox="0 0 760 280"
          role="img"
          aria-labelledby="case-diagram-title case-diagram-desc"
          className="h-auto w-full min-w-[520px] text-foreground"
        >
          <title id="case-diagram-title">
            Legal Case Management System OOP Class Hierarchy
          </title>
          <desc id="case-diagram-desc">
            Base Case class with shared metadata branching into CorporateCase and
            CriminalCase subclasses with encapsulated attribute sets.
          </desc>

          {/* Base Class: Case */}
          <rect
            x="230"
            y="18"
            width="300"
            height="92"
            rx="12"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <line
            x1="230"
            y1="52"
            x2="530"
            y2="52"
            stroke="currentColor"
            strokeOpacity="0.2"
          />
          <text
            x="380"
            y="40"
            textAnchor="middle"
            fill="currentColor"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-geist-mono), monospace"
          >
            Case (Base Class)
          </text>
          <text
            x="250"
            y="74"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            • _case_id, _title, _status
          </text>
          <text
            x="250"
            y="94"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            • _parties, _created_at
          </text>

          {/* Inheritance connectors */}
          <line
            x1="380"
            y1="110"
            x2="380"
            y2="136"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="190"
            y1="136"
            x2="570"
            y2="136"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="190"
            y1="136"
            x2="190"
            y2="162"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="570"
            y1="136"
            x2="570"
            y2="162"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* CorporateCase subclass */}
          <rect
            x="40"
            y="162"
            width="300"
            height="100"
            rx="12"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="40"
            y1="196"
            x2="340"
            y2="196"
            stroke="currentColor"
            strokeOpacity="0.2"
          />
          <text
            x="190"
            y="184"
            textAnchor="middle"
            fill="currentColor"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="var(--font-geist-mono), monospace"
          >
            CorporateCase
          </text>
          <text
            x="60"
            y="218"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            • _entity_name, _jurisdiction
          </text>
          <text
            x="60"
            y="238"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            • _deal_or_claim_scope
          </text>

          {/* CriminalCase subclass */}
          <rect
            x="420"
            y="162"
            width="300"
            height="100"
            rx="12"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="420"
            y1="196"
            x2="720"
            y2="196"
            stroke="currentColor"
            strokeOpacity="0.2"
          />
          <text
            x="570"
            y="184"
            textAnchor="middle"
            fill="currentColor"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="var(--font-geist-mono), monospace"
          >
            CriminalCase
          </text>
          <text
            x="440"
            y="218"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            • _offence_category, _forum
          </text>
          <text
            x="440"
            y="238"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            • _custody_or_bail_status
          </text>
        </svg>
      </div>
      <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
        Shared base fields live on Case, while domain-specific attributes stay
        isolated inside CorporateCase and CriminalCase subclasses.
      </figcaption>
    </figure>
  );
}
