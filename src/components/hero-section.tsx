"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Check, Download, FileText, GraduationCap, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Badge } from "@/components/ui/badge";
import { motionTransitions } from "@/lib/motion-tokens";

const EMAIL = "hopebig871@gmail.com";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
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
    <section
      id="about"
      className="flex scroll-mt-16 flex-col py-14 sm:py-20 lg:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={motionTransitions.easeSoft}
        className="flex flex-col items-start"
      >
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge variant="outline" tone="neutral" className="font-mono text-[11px] font-normal">
            <MapPin className="h-3 w-3 text-muted-foreground" strokeWidth={1.75} />
            PCMC, Pune, India
          </Badge>
          <a
            href="#contact"
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] leading-relaxed text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/40 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground/70" />
            </span>
            <span className="min-w-0">
              Open to Corporate Law &amp; Legal-Tech Internships
            </span>
          </a>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Kundan Kumar Yadav
        </h1>

        <p className="mt-4 max-w-2xl text-lg font-medium tracking-tight text-foreground/90 sm:text-xl">
          B.A. LL.B. Student | Corporate &amp; Commercial Law | Legal-Tech
        </p>

        <p className="mt-3 max-w-2xl text-base font-medium tracking-tight text-foreground/80 sm:text-lg">
          I turn contract and legal-operations workflows into structured,
          testable systems — legal research first, code second.
        </p>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Second-year B.A. LL.B. student at Yashwantrao Chavan Law College, Pune,
          focused on corporate and commercial law, contract drafting, technology
          transactions, and legal operations. Combining IRAC legal research with
          Python, SQL, and TypeScript to build process-driven legal-tech tools.
        </p>

        <ul
          aria-label="Credentials and proof of work"
          className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {[
            {
              href: "#education",
              icon: Award,
              label: "Harvey Certified",
              detail: "Level 1 Legal Engineer · Oct 2026",
            },
            {
              href: "#education",
              icon: GraduationCap,
              label: "YCLC Pune ’30",
              detail: "B.A. LL.B. · Year 2",
            },
            {
              href: "#projects",
              icon: FileText,
              label: "2 Legal-Tech Systems",
              detail: "Python / OOP · IRAC Research",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="flex h-full items-start gap-3 rounded-xl border border-border bg-surface/70 px-3.5 py-3 transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold tracking-tight text-foreground">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            id="hero-resume"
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

          <a
            id="hero-linkedin"
            href="https://www.linkedin.com/in/kundanky"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
            </MagneticButton>
          </a>

          <a
            id="hero-github"
            href="https://github.com/kundanky"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
            </MagneticButton>
          </a>

          <MagneticButton
            id="hero-email"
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

          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${EMAIL} to clipboard.` : ""}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
