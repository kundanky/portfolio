"use client";

import { DeveloperCard } from "@/components/ui/developer-card";

const EMAIL = "hopebig871@gmail.com";

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-lg">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            06 · Contact
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Open to Corporate Law &amp; Legal-Tech Internships
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Connect directly on LinkedIn or email for corporate law, legal
            engineering, and Python/AI internship opportunities.
          </p>
        </div>

        <DeveloperCard
          name="Kundan Kumar Yadav"
          role="B.A. LL.B. Student · Corporate & Commercial Law · Legal-Tech"
          statusText="Open to Corporate Law & Legal-Tech Internships"
          email={EMAIL}
          linkedinHref="https://www.linkedin.com/in/kundanky"
        />
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>© 2026 Kundan Kumar Yadav</p>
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
