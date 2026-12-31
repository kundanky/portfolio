"use client";

import * as React from "react";

import { DeveloperCard } from "@/components/ui/developer-card";

const EMAIL = "hopebig871@gmail.com";

export function ContactFooter() {
  const year = React.useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => null,
  );

  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="max-w-lg lg:col-span-4 lg:pt-1">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            06 · Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
            Open to corporate law, legal engineering, and Python/SQL
            internship opportunities.
          </p>
        </div>

        <DeveloperCard
          className="lg:col-span-8"
          name="Kundan Kumar Yadav"
          initials="KY"
          role="Corporate Law · Legal Engineering · Python/SQL"
          location="PCMC, Pune"
          email={EMAIL}
          resumeHref="/resume.pdf"
          linkedinHref="https://www.linkedin.com/in/kundanky"
          githubHref="https://github.com/kundanky"
        />
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>© {year ?? ""} Kundan Kumar Yadav</p>
        <div className="flex flex-wrap items-center gap-4">
          <span>
            <span className="text-foreground/80">Languages:</span> English, Hindi
          </span>
          <span className="hidden text-border sm:inline" aria-hidden="true">
            |
          </span>
          <span>PCMC, Pune, India</span>
        </div>
      </div>
    </footer>
  );
}
