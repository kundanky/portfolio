import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SITE_URL = "https://kundanky.vercel.app";
const PAGE_URL = `${SITE_URL}/writing/advocates-act-irac-memo`;
const TITLE =
  "Advocates Act, 1961: Can a self-taught person practise law in India?";
const DESCRIPTION =
  "IRAC Memo #001 summary: statutory analysis of Sections 24, 29, 30, and 33 of the Advocates Act, 1961 and BCI / AIBE eligibility rules governing enrolment and practice in India.";

export const metadata: Metadata = {
  title: `${TITLE} — Kundan Kumar Yadav`,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    authors: ["Kundan Kumar Yadav"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SECTIONS = [
  {
    heading: "Issue",
    body: "Can a self-taught person practise law in India, and what statutory rules govern who may enrol as an advocate?",
  },
  {
    heading: "Rule",
    body: "The memo examines Sections 24, 29, 30, and 33 of the Advocates Act, 1961, together with Bar Council of India (BCI) and All India Bar Examination (AIBE) eligibility rules.",
  },
  {
    heading: "Analysis",
    body: "The analysis maps how those provisions and eligibility rules work together to govern enrolment as an advocate and the right to practise law in India, rather than treating legal knowledge alone as the deciding factor.",
  },
  {
    heading: "Takeaway",
    body: "Who may practise law in India is governed by statutory enrolment and eligibility rules. This page is a summary of IRAC Memo #001; it is legal research writing, not legal advice.",
  },
] as const;

export default function AdvocatesActIracMemoPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col px-6 py-12 md:px-10 lg:py-16">
      <Link
        href="/#research"
        className="inline-flex items-center gap-1.5 self-start rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-ring"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        Back to Writing
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            tone="neutral"
            className="font-mono text-[11px] font-normal"
          >
            IRAC Memo #001
          </Badge>
          <Badge
            variant="soft"
            tone="neutral"
            className="font-mono text-[11px] font-normal"
          >
            Statutory Analysis · Aug 2026
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {DESCRIPTION}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {["Section 24", "Section 29", "Section 30", "Section 33", "BCI / AIBE"].map(
            (item) => (
              <Badge
                key={item}
                variant="soft"
                tone="neutral"
                className="h-6 px-2.5 text-[11px] font-normal"
              >
                {item}
              </Badge>
            )
          )}
        </div>
      </header>

      <article className="mt-10 space-y-5">
        {SECTIONS.map((section) => (
          <section
            key={section.heading}
            className="rounded-xl border border-border bg-surface/60 p-6 sm:p-8"
          >
            <h2 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              {section.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {section.body}
            </p>
          </section>
        ))}
      </article>

      <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
        By Kundan Kumar Yadav · B.A. LL.B. student, Yashwantrao Chavan Law
        College, Pune · Aug 2026
      </p>
    </main>
  );
}
