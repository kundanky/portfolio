'use client';

/**
 * DeveloperCard — adapted from EasyUI's Developer Card pattern
 * (https://easyui.site/components/developer-card), restyled to Kundan's
 * reference card: initials avatar, name, subtitle, location pill, divider,
 * Copy Email / Resume / LinkedIn / GitHub actions. The email address is
 * never rendered visibly — it only reaches the clipboard via Copy Email.
 */
import React, { useState } from 'react';
import { ArrowUpRight, Check, Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/social-icons';
import { cn } from '../../lib/utils';

export interface DeveloperCardProps {
  name: string;
  initials: string;
  role: string;
  location: string;
  email: string;
  resumeHref: string;
  linkedinHref: string;
  githubHref: string;
  className?: string;
}

export function DeveloperCard({
  name,
  initials,
  role,
  location,
  email,
  resumeHref,
  linkedinHref,
  githubHref,
  className,
}: DeveloperCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const outlineButton =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring';

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-2xl border border-border bg-surface p-5 sm:p-6',
        className
      )}
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-foreground text-lg font-semibold tracking-tight text-background"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="text-lg font-semibold tracking-tight text-foreground">
            {name}
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
            {role}
          </p>
          <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            {location}
          </span>
        </div>
      </div>

      <div className="mt-5 border-t border-border/70 pt-5">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button
            id="footer-email"
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-ring"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Copied!
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Copy Email
              </>
            )}
          </button>
          <a
            id="footer-resume"
            href={resumeHref}
            download="Kundan_Kumar_Yadav_Resume.pdf"
            className={outlineButton}
          >
            <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            Resume
          </a>
          <a
            id="footer-linkedin"
            href={linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className={outlineButton}
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            id="footer-github"
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className={outlineButton}
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Email copied to clipboard.' : ''}
        </span>
      </div>
    </div>
  );
}
