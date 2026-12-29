'use client';

/**
 * DeveloperCard — adapted from EasyUI's Developer Card pattern
 * (https://easyui.site/components/developer-card): compact profile /
 * availability card with one-click email copy. Light surface, neutral
 * availability dot, no banner (the stock green drawer is excluded).
 */
import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { LinkedInIcon } from '@/components/social-icons';
import { cn } from '../../lib/utils';

export interface DeveloperCardProps {
  name: string;
  role: string;
  statusText: string;
  email: string;
  linkedinHref: string;
  className?: string;
}

export function DeveloperCard({
  name,
  role,
  statusText,
  email,
  linkedinHref,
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

  return (
    <div
      className={cn(
        'w-full max-w-sm rounded-xl border border-border bg-surface p-5',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-base font-semibold tracking-tight text-foreground">
            {name}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {role}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
          PCMC, Pune
        </span>
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm text-foreground/90">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-foreground/70"
        />
        {statusText}
      </p>

      <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
        {email}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a
          id="footer-linkedin"
          href={linkedinHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-ring"
        >
          <LinkedInIcon className="h-4 w-4" />
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} />
        </a>
        <button
          id="footer-email"
          type="button"
          onClick={handleCopyEmail}
          aria-label={
            copied ? 'Email copied to clipboard' : `Copy email address ${email}`
          }
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-border-hover hover:bg-surface-raised focus-ring"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" strokeWidth={1.75} />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" strokeWidth={1.75} />
              Copy Email
            </>
          )}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${email} to clipboard.` : ''}
        </span>
      </div>
    </div>
  );
}
