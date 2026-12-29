"use client";

import * as React from "react";
import { ArrowUpRight, Check, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { MagneticButton } from "@/components/ui/magnetic-button";

const EMAIL = "hopebig871@gmail.com";

export function ContactFooter() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = EMAIL;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-lg">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            06 · Contact
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Open to Corporate Law &amp; Legal-Tech Internships
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Connect directly on LinkedIn, GitHub, or email — or download the
            resume — for corporate law, legal engineering, and Python/AI
            internship opportunities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            id="footer-linkedin"
            href="https://www.linkedin.com/in/kundanky"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="primary" size="md" strength={0.22}>
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} />
            </MagneticButton>
          </a>

          <a
            id="footer-github"
            href="https://github.com/kundanky"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-sm text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
          </a>

          <MagneticButton
            id="footer-email"
            type="button"
            variant="outline"
            size="md"
            strength={0.22}
            glow={false}
            onClick={handleCopyEmail}
            aria-label={copied ? "Email copied to clipboard" : `Copy email address ${EMAIL}`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.75} />
                Copied!
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                Email
              </>
            )}
          </MagneticButton>

          <a
            id="footer-resume"
            href="/resume.pdf"
            download="Kundan_Kumar_Yadav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <Download className="h-4 w-4" strokeWidth={1.75} />
              Resume
            </MagneticButton>
          </a>

          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${EMAIL} to clipboard.` : ""}
          </span>
        </div>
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
