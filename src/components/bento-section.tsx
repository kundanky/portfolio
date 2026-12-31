"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  Code2,
  FileText,
  MapPin,
  Pause,
  Play,
  Scale,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";

const card =
  "min-w-0 overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:shadow-md";
const label = "font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground";

function useIstClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

const SKILLS = [
  { name: "Contract drafting", group: "Law" },
  { name: "IRAC research", group: "Law" },
  { name: "Corporate law", group: "Law" },
  { name: "Python / OOP", group: "Tech" },
  { name: "SQL", group: "Tech" },
  { name: "TypeScript", group: "Tech" },
] as const;

const PYTHON_TOPICS = [
  { name: "Variables", done: true },
  { name: "Conditionals", done: true },
  { name: "Loops", done: true },
  { name: "Strings", done: true },
  { name: "Lists & Tuples", done: false },
  { name: "OOP", done: false },
] as const;

const SEM_SUBJECTS = [
  "Law and Literature",
  "International Relations",
  "Law and Economics",
  "Social Research Methods",
] as const;

export function BentoSection() {
  const now = useIstClock();
  const [skillFilter, setSkillFilter] = useState<"All" | "Law" | "Tech">("All");
  const [playing, setPlaying] = useState(false);
  const [summarised, setSummarised] = useState(false);
  const [iracStep, setIracStep] = useState(0);

  const ist = useMemo(() => {
    if (!now) return null;
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    return fmt.format(now);
  }, [now]);

  const week = useMemo(() => {
    if (!now) return [];
    const base = now;
    const istDate = new Date(base.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const monday = new Date(istDate);
    monday.setDate(istDate.getDate() - ((istDate.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return {
        day: d.toLocaleDateString("en-IN", { weekday: "narrow" }),
        date: d.getDate(),
        today: d.toDateString() === istDate.toDateString(),
      };
    });
  }, [now]);

  const irac = [
    ["Issue", "Can a self-taught person practise law in India?"],
    ["Rule", "Advocates Act, 1961: ss. 24, 29, 30, 33"],
    ["Application", "Enrolment is required; narrow exceptions exist"],
    ["Conclusion", "Knowledge alone is not a licence to practise"],
  ] as const;

  return (
    <section id="bento" className="py-16 md:py-20" aria-label="At a glance">
      <p className={label}>At a glance</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
        Law, code, and everything in between
      </h2>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">
        A live snapshot: what I study, what I build, and where I am headed.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {/* Clock + calendar */}
        <div className={`${card} col-span-2`}>
          <div className="flex items-center justify-between gap-2">
            <span className={label}>Pune, India · IST</span>
            <CalendarDays className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-3 text-xl font-semibold tabular-nums md:text-2xl">
            {ist ?? "Loading time…"}
          </p>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {week.map((d, i) => (
              <div
                key={i}
                className={`rounded-xl py-2 text-center ${
                  d.today
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <div className="text-[10px] uppercase">{d.day}</div>
                <div className="text-sm font-semibold tabular-nums">{d.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className={`${card} relative col-span-2 md:col-span-1`}>
          <span className={label}>Based in</span>
          <svg viewBox="0 0 200 90" className="mt-3 w-full text-muted-foreground" aria-hidden>
            <path d="M0 70 C40 55 70 80 105 55 S170 30 200 42" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M20 0 V90 M70 0 V90 M120 0 V90 M170 0 V90 M0 30 H200 M0 60 H200" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
            <circle cx="118" cy="48" r="5" className="fill-foreground" />
            <circle cx="118" cy="48" r="12" fill="none" stroke="currentColor" opacity="0.5">
              <animate attributeName="r" values="8;18" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
          <p className="mt-1 flex items-center gap-1.5 font-semibold">
            <MapPin className="size-4" /> PCMC, Pune
          </p>
          <p className="text-xs text-muted-foreground">YCLC Pune · Class of 2030</p>
        </div>

        {/* Harvey */}
        <div className={`${card} col-span-2 md:col-span-1`}>
          <span className={label}>Credential</span>
          <Award className="mt-3 size-7" />
          <p className="mt-2 font-semibold leading-snug">Harvey Level 1 Legal Engineer</p>
          <p className="text-xs text-muted-foreground">Certified October 2026</p>
        </div>

        {/* Skills toggles */}
        <div className={`${card} col-span-2`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={label}>Skills</span>
            <div className="flex rounded-full bg-muted p-0.5" role="tablist" aria-label="Filter skills">
              {(["All", "Law", "Tech"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setSkillFilter(f)}
                  aria-pressed={skillFilter === f}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    skillFilter === f ? "bg-foreground text-background" : "text-muted-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {SKILLS.filter((s) => skillFilter === "All" || s.group === skillFilter).map((s) => (
              <span key={s.name} className="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium">
                {s.name}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Tap Law or Tech to filter.</p>
        </div>

        {/* Python progress chart */}
        <div className={`${card} col-span-2`}>
          <div className="flex items-center justify-between">
            <span className={label}>Python revision</span>
            <Code2 className="size-4 text-muted-foreground" />
          </div>
          <div className="mt-4 space-y-2.5">
            {PYTHON_TOPICS.map((t, i) => (
              <div key={t.name} className="flex items-center gap-3 text-xs">
                <span className="w-28 shrink-0 truncate">{t.name}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <span
                    className="block h-full rounded-full bg-foreground transition-all duration-700"
                    style={{ width: t.done ? "100%" : `${18 + i * 4}%`, opacity: t.done ? 1 : 0.3 }}
                  />
                </span>
                <span className="w-10 text-right text-muted-foreground">{t.done ? "Done" : "Next"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Keplix demo */}
        <div className={`${card} col-span-2`}>
          <div className="flex items-center justify-between">
            <span className={label}>Keplix AI · Live product</span>
            <Sparkles className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-3 text-sm font-medium">AI YouTube Video Summarizer</p>
          <div className="mt-3 rounded-2xl bg-muted/70 p-3 text-xs leading-relaxed text-muted-foreground">
            {summarised ? (
              <>
                <span className="font-semibold text-foreground">Summary: </span>
                Paste a YouTube link, get an overview and key points from the actual
                transcript. No sign-up to try.
              </>
            ) : (
              "youtube.com/watch?v=… → transcript → summary + key points"
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setSummarised((v) => !v)}
              className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition hover:opacity-85"
            >
              {summarised ? "Reset demo" : "Try the idea"}
            </button>
            <a
              href="https://keplixai.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-xs font-medium"
            >
              Open Keplix <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Waveform */}
        <div className={`${card} col-span-2 md:col-span-1`}>
          <span className={label}>Focus mode</span>
          <div className="mt-4 flex h-14 items-center gap-1" aria-hidden>
            {[14, 26, 40, 22, 48, 34, 18, 44, 28, 52, 24, 38, 16, 42, 30, 20].map((h, i) => (
              <span
                key={i}
                className="w-1.5 flex-1 rounded-full bg-foreground/80"
                style={{
                  height: `${h}px`,
                  transformOrigin: "center",
                  animation: playing ? `bento-wave 0.9s ease-in-out ${i * 0.07}s infinite alternate` : undefined,
                }}
              />
            ))}
          </div>
          <button
            onClick={() => setPlaying((v) => !v)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium"
            aria-pressed={playing}
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            {playing ? "Pause" : "Play"} waveform
          </button>
          <style>{`@keyframes bento-wave{from{transform:scaleY(.45)}to{transform:scaleY(1)}}`}</style>
        </div>

        {/* Semester */}
        <div className={`${card} col-span-2 md:col-span-1`}>
          <div className="flex items-center justify-between">
            <span className={label}>Semester IV</span>
            <BookOpen className="size-4 text-muted-foreground" />
          </div>
          <ul className="mt-3 space-y-1.5 text-xs">
            {SEM_SUBJECTS.map((s) => (
              <li key={s} className="flex gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* IRAC stepper */}
        <div className={`${card} col-span-2`}>
          <div className="flex items-center justify-between">
            <span className={label}>IRAC Memo #001</span>
            <Scale className="size-4 text-muted-foreground" />
          </div>
          <div className="mt-3 flex gap-1.5" aria-hidden>
            {irac.map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= iracStep ? "bg-foreground" : "bg-muted"}`} />
            ))}
          </div>
          <p className="mt-3 text-sm">
            <span className="font-semibold">{irac[iracStep][0]}: </span>
            <span className="text-muted-foreground">{irac[iracStep][1]}</span>
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => setIracStep((s) => (s + 1) % irac.length)}
              className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background hover:opacity-85"
            >
              Next step
            </button>
            <Link href="/writing/advocates-act-irac-memo" className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-xs font-medium">
              Read memo <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Systems */}
        <div className={`${card} col-span-2 md:col-span-1`}>
          <span className={label}>Python systems</span>
          <p className="mt-3 text-3xl font-semibold tabular-nums">2</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Contract lifecycle (CLM) and legal case management, built with strict OOP.
          </p>
          <a
            href="https://github.com/kundanky/python-learning"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4"
          >
            View code <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Internships */}
        <div className={`${card} col-span-2 md:col-span-1`}>
          <div className="flex items-center justify-between">
            <span className={label}>Open to</span>
            <Briefcase className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-3 font-semibold leading-snug">Corporate law &amp; legal-tech internships</p>
          <p className="mt-1 text-xs text-muted-foreground">Contract drafting · Legal engineering</p>
        </div>

        {/* Timeline */}
        <div className={`${card} col-span-2`}>
          <span className={label}>Roadmap</span>
          <div className="mt-5 flex items-start">
            {[
              ["2026", "Year 2\nFoundations"],
              ["2027", "Year 3\nDrafting + tools"],
              ["2028", "Year 4\nCLM + AI depth"],
              ["2030", "Graduation\nLegal engineer"],
            ].map(([year, text], i, arr) => (
              <div key={year} className="relative flex-1 text-center">
                {i < arr.length - 1 && (
                  <span className="absolute left-1/2 top-2 h-px w-full bg-border" aria-hidden />
                )}
                <span className={`relative mx-auto block size-4 rounded-full border-2 border-background ${i === 0 ? "bg-foreground" : "bg-muted-foreground/40"}`} />
                <p className="mt-2 text-xs font-semibold tabular-nums">{year}</p>
                <p className="whitespace-pre-line text-[11px] leading-tight text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Writing / contact variant */}
        <div className={`${card} col-span-2`}>
          <div className="flex items-center justify-between">
            <span className={label}>Connect</span>
            <FileText className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-3 font-semibold">Kundan Kumar Yadav</p>
          <p className="text-xs text-muted-foreground">
            B.A. LL.B. Sem IV · Corporate law · Legal-tech
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="https://github.com/kundanky" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium">
              <GitHubIcon className="size-3.5" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/kundanky" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium">
              <LinkedInIcon className="size-3.5" /> LinkedIn
            </a>
            <Link href="#contact" className="inline-flex items-center gap-1 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background">
              Contact <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
