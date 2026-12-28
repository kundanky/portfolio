"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, RotateCcw, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export type ContractState = "Draft" | "Active" | "Terminated";
export type ContractKind = "NDA" | "Lease Agreement";

const STATES: ContractState[] = ["Draft", "Active", "Terminated"];

const ALLOWED_TRANSITIONS: Record<ContractState, ContractState[]> = {
  Draft: ["Active"],
  Active: ["Terminated"],
  Terminated: [],
};

const TRANSITION_FEEDBACK: Record<
  ContractState,
  Record<ContractState, { allowed: boolean; reason: string }>
> = {
  Draft: {
    Draft: {
      allowed: false,
      reason: "Contract is already in Draft status.",
    },
    Active: {
      allowed: true,
      reason:
        "Allowed: Draft → Active executes the contract after clause review and signatory approval.",
    },
    Terminated: {
      allowed: false,
      reason:
        "Blocked: Draft → Terminated is disallowed directly. A contract must be activated before it can enter termination.",
    },
  },
  Active: {
    Draft: {
      allowed: false,
      reason:
        "Blocked: Active → Draft is disallowed. Active obligations cannot revert to an unexecuted draft.",
    },
    Active: {
      allowed: false,
      reason: "Contract is already Active.",
    },
    Terminated: {
      allowed: true,
      reason:
        "Allowed: Active → Terminated closes out the agreement upon expiry, mutual consent, or breach notice.",
    },
  },
  Terminated: {
    Draft: {
      allowed: false,
      reason:
        "Blocked: Terminated → Draft is disallowed. Terminated contracts are immutable audit records; create a new draft instead.",
    },
    Active: {
      allowed: false,
      reason:
        "Blocked: Terminated → Active is disallowed. Reactivation requires executing a new agreement or formal addendum.",
    },
    Terminated: {
      allowed: false,
      reason: "Contract is already in the terminal Terminated state.",
    },
  },
};

export interface ClmStateSimulatorProps {
  compact?: boolean;
  className?: string;
}

export function ClmStateSimulator({
  compact = false,
  className,
}: ClmStateSimulatorProps) {
  const prefersReducedMotion = useReducedMotion();
  const [kind, setKind] = React.useState<ContractKind>("NDA");
  const [currentState, setCurrentState] = React.useState<ContractState>("Draft");
  const [lastAttempt, setLastAttempt] = React.useState<{
    from: ContractState;
    to: ContractState;
    allowed: boolean;
    reason: string;
  } | null>(null);

  const handleTransition = (target: ContractState) => {
    const info = TRANSITION_FEEDBACK[currentState][target];
    setLastAttempt({
      from: currentState,
      to: target,
      allowed: info.allowed,
      reason: info.reason,
    });
    if (info.allowed) {
      setCurrentState(target);
    }
  };

  const handleReset = () => {
    setCurrentState("Draft");
    setLastAttempt(null);
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface/70",
        compact ? "p-3.5" : "p-5 sm:p-6",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            {compact ? "Interactive Lifecycle" : "CLM State-Transition Simulator"}
          </span>
          {!compact && (
            <div
              role="group"
              aria-label="Contract type"
              className="ml-2 inline-flex rounded-md border border-border bg-background p-0.5 text-[11px]"
            >
              {(["NDA", "Lease Agreement"] as ContractKind[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setKind(item);
                    handleReset();
                  }}
                  className={cn(
                    "rounded px-2 py-0.5 font-mono transition-colors focus-ring",
                    kind === item
                      ? "bg-surface-raised text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset contract state to Draft"
          className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground focus-ring"
        >
          <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
          Reset
        </button>
      </div>

      {/* State Buttons */}
      <div
        role="group"
        aria-label="Contract lifecycle states"
        className={cn(
          "grid grid-cols-3 gap-2",
          compact ? "mt-3" : "mt-5"
        )}
      >
        {STATES.map((state) => {
          const isCurrent = currentState === state;
          const isAllowedNext = ALLOWED_TRANSITIONS[currentState].includes(state);

          return (
            <button
              key={state}
              type="button"
              onClick={() => handleTransition(state)}
              aria-pressed={isCurrent}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-lg border px-2 py-2 text-center font-mono text-xs transition-colors focus-ring",
                isCurrent
                  ? "border-foreground/60 bg-background font-semibold text-foreground"
                  : isAllowedNext
                    ? "border-border bg-background/60 text-foreground hover:border-foreground/40 hover:bg-surface-raised"
                    : "border-dashed border-border/80 bg-transparent text-muted-foreground hover:border-border hover:text-foreground/80"
              )}
            >
              <span>{state}</span>
              <span className="mt-0.5 text-[10px] font-normal text-muted-foreground">
                {isCurrent
                  ? "Current"
                  : isAllowedNext
                    ? "Allowed →"
                    : "Blocked"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      <div aria-live="polite" className={cn(compact ? "mt-2.5" : "mt-4")}>
        {lastAttempt ? (
          <motion.div
            key={`${lastAttempt.from}-${lastAttempt.to}-${currentState}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className={cn(
              "flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed",
              lastAttempt.allowed
                ? "border-border bg-background text-foreground"
                : "border-dashed border-border bg-background/50 text-muted-foreground"
            )}
          >
            {lastAttempt.allowed ? (
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground"
                strokeWidth={1.75}
              />
            ) : (
              <ShieldAlert
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground"
                strokeWidth={1.75}
              />
            )}
            <span>
              <strong className="font-medium text-foreground">
                {lastAttempt.allowed ? "Transition allowed" : "Transition blocked"}
                {!compact ? ` (${kind})` : ""}:
              </strong>{" "}
              {lastAttempt.reason}
            </span>
          </motion.div>
        ) : (
          <p className="font-mono text-[11px] text-muted-foreground">
            Click a target state above to test valid vs. blocked transitions.
          </p>
        )}
      </div>
    </div>
  );
}
