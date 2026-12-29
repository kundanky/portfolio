"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Download,
  FileText,
  FolderKanban,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { cn } from "@/lib/utils";
import { switchThemeInstantly } from "@/lib/instant-theme";

const EMAIL = "hopebig871@gmail.com";
const CREDLY_URL =
  "https://www.credly.com/badges/cc99120f-c835-4bb9-ac69-c9635f82d2fd";

interface CommandItem {
  id: string;
  group: "Navigate" | "Case Studies" | "Actions";
  label: string;
  keywords?: string;
  icon: React.ReactNode;
  external?: boolean;
  onSelect: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const closePalette = React.useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openPalette = React.useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  const copyEmail = React.useCallback(async () => {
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
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  const commands = React.useMemo<CommandItem[]>(
    () => [
      {
        id: "nav-about",
        group: "Navigate",
        label: "About",
        keywords: "home hero bio",
        icon: <Search className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#about"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Projects",
        keywords: "work clm case",
        icon: <FolderKanban className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#projects"),
      },
      {
        id: "nav-research",
        group: "Navigate",
        label: "Research",
        keywords: "irac memo writing",
        icon: <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#research"),
      },
      {
        id: "nav-education",
        group: "Navigate",
        label: "Education & Credentials",
        keywords: "yclc harvey skills",
        icon: <Award className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#education"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact",
        keywords: "connect internship",
        icon: <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#contact"),
      },
      {
        id: "study-clm",
        group: "Case Studies",
        label: "Legal Contract Management System",
        keywords: "clm nda lease state machine",
        icon: <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/projects/legal-clm"),
      },
      {
        id: "study-case",
        group: "Case Studies",
        label: "Legal Case Management System",
        keywords: "oop inheritance corporate criminal",
        icon: <FolderKanban className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/projects/legal-case-system"),
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Download Resume (PDF)",
        keywords: "cv pdf",
        icon: <Download className="h-3.5 w-3.5" strokeWidth={1.75} />,
        external: true,
        onSelect: () => {
          const link = document.createElement("a");
          link.href = "/resume.pdf";
          link.download = "Kundan_Kumar_Yadav_Resume.pdf";
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.click();
        },
      },
      {
        id: "action-email",
        group: "Actions",
        label: copiedEmail ? "Email copied!" : `Copy Email (${EMAIL})`,
        keywords: "mail copy clipboard",
        icon: copiedEmail ? (
          <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
        ) : (
          <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
        ),
        onSelect: () => {
          void copyEmail();
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        keywords: "theme appearance dark light",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
          ) : (
            <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
          ),
        onSelect: () =>
          switchThemeInstantly(() =>
            setTheme(resolvedTheme === "dark" ? "light" : "dark")
          ),
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub",
        keywords: "code repos kundanky",
        icon: <GitHubIcon className="h-3.5 w-3.5" />,
        external: true,
        onSelect: () =>
          window.open("https://github.com/kundanky", "_blank", "noopener,noreferrer"),
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        keywords: "profile network",
        icon: <LinkedInIcon className="h-3.5 w-3.5" />,
        external: true,
        onSelect: () =>
          window.open(
            "https://www.linkedin.com/in/kundanky",
            "_blank",
            "noopener,noreferrer"
          ),
      },
      {
        id: "action-credly",
        group: "Actions",
        label: "Verify Harvey Credential (Credly)",
        keywords: "harvey badge certification",
        icon: <Award className="h-3.5 w-3.5" strokeWidth={1.75} />,
        external: true,
        onSelect: () =>
          window.open(CREDLY_URL, "_blank", "noopener,noreferrer"),
      },
    ],
    [copiedEmail, copyEmail, resolvedTheme, router, setTheme]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  React.useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closePalette();
        else openPalette();
      } else if (e.key === "Escape") {
        closePalette();
      }
    };

    const handleCustomOpen = () => openPalette();

    window.addEventListener("keydown", handleGlobalKey);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleGlobalKey);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [closePalette, open, openPalette]);

  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev + 1) % filtered.length
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      const item = filtered[activeIndex];
      item.onSelect();
      if (item.id !== "action-email") {
        closePalette();
      }
    }
  };

  const groups = ["Navigate", "Case Studies", "Actions"] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            key="cmd-panel"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleListKeyDown}
                placeholder="Search sections, case studies, or actions..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
                Esc
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No matching commands.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((c) => c.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                        {group}
                      </p>
                      {groupItems.map((item) => {
                        const idx = filtered.indexOf(item);
                        const isActive = idx === activeIndex;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => {
                              item.onSelect();
                              if (item.id !== "action-email") {
                                closePalette();
                              }
                            }}
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                              isActive
                                ? "bg-surface-raised text-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className="text-muted-foreground">
                                {item.icon}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            {item.external && (
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-50" strokeWidth={1.75} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
