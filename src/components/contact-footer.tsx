"use client";

import * as React from "react";
import { ArrowUpRight, Check, Download, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { Badge } from "@/components/ui/badge";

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
      <div className="grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-4">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            06 · Contact
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Open to corporate law, legal engineering, and Python/SQL internship
            opportunities.
          </p>
        </div>

        {/* Sleek Developer Card */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface md:col-span-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border/70 p-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background font-mono text-sm font-semibold tracking-tight text-foreground"
              >
                KY
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  Kundan Kumar Yadav
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Corporate Law · Legal Engineering · Python/SQL
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    tone="neutral"
                    className="font-mono text-[11px] font-normal"
                  >
                    <MapPin
                      className="h-3 w-3 text-muted-foreground"
                      strokeWidth={1.75}
                    />
                    PCMC, Pune
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 bg-background/40 p-5 sm:px-6">
            <button
              id="footer-copy-email"
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied
                  ? "Email copied to clipboard"
                  : `Copy email address ${EMAIL}`
              }
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-foreground bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-ring"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                  Copied!
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  Copy Email
                </>
              )}
            </button>

            <a
              id="footer-resume"
              href="/resume.pdf"
              download="Kundan_Kumar_Yadav_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} />
              Resume
            </a>

            <a
              id="footer-linkedin"
              href="https://www.linkedin.com/in/kundanky"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
            </a>

            <a
              id="footer-github"
              href="https://github.com/kundanky"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
            </a>

            <span className="sr-only" aria-live="polite">
              {copied ? `Copied ${EMAIL} to clipboard.` : ""}
            </span>
          </div>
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
