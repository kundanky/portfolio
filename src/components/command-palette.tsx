"use client";

/**
 * CommandPalette — rebuilt on cmdk (https://github.com/pacocoursey/cmdk, MIT)
 * replacing the previous hand-rolled filtering/keyboard handling. Same
 * commands and monochrome styling; cmdk provides fuzzy filtering, arrow-key
 * navigation, and proper listbox semantics. Copy Email feedback uses a
 * Sonner toast, and the email address is never rendered visibly.
 */
import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Award,
  Download,
  FileText,
  FolderKanban,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { switchThemeInstantly } from "@/lib/instant-theme";

const EMAIL = "hopebig871@gmail.com";
const CREDLY_URL =
  "https://www.credly.com/badges/cc99120f-c835-4bb9-ac69-c9635f82d2fd";

interface CommandEntry {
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
  const [open, setOpen] = React.useState(false);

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
      toast.success("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  const commands = React.useMemo<CommandEntry[]>(
    () => [
      { id: "nav-about", group: "Navigate", label: "About", keywords: "home hero bio",
        icon: <Search className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#about") },
      { id: "nav-projects", group: "Navigate", label: "Projects", keywords: "work clm case",
        icon: <FolderKanban className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#projects") },
      { id: "nav-research", group: "Navigate", label: "Research", keywords: "irac memo writing",
        icon: <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#research") },
      { id: "nav-education", group: "Navigate", label: "Education & Credentials", keywords: "yclc harvey skills",
        icon: <Award className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#education") },
      { id: "nav-contact", group: "Navigate", label: "Contact", keywords: "connect internship",
        icon: <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/#contact") },
      { id: "study-clm", group: "Case Studies", label: "Legal Contract Management System", keywords: "clm nda lease state machine",
        icon: <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/projects/legal-clm") },
      { id: "study-case", group: "Case Studies", label: "Legal Case Management System", keywords: "oop inheritance corporate criminal",
        icon: <FolderKanban className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => router.push("/projects/legal-case-system") },
      { id: "action-resume", group: "Actions", label: "Download Resume (PDF)", keywords: "cv pdf", external: true,
        icon: <Download className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => {
          const link = document.createElement("a");
          link.href = "/resume.pdf";
          link.download = "Kundan_Kumar_Yadav_Resume.pdf";
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.click();
        } },
      { id: "action-email", group: "Actions", label: "Copy Email", keywords: "mail copy clipboard",
        icon: <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => { void copyEmail(); } },
      { id: "action-theme", group: "Actions",
        label: resolvedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        keywords: "theme appearance dark light",
        icon: resolvedTheme === "dark"
          ? <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
          : <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () =>
          switchThemeInstantly(() =>
            setTheme(resolvedTheme === "dark" ? "light" : "dark")
          ) },
      { id: "action-github", group: "Actions", label: "Open GitHub", keywords: "code repos kundanky", external: true,
        icon: <GitHubIcon className="h-3.5 w-3.5" />,
        onSelect: () => window.open("https://github.com/kundanky", "_blank", "noopener,noreferrer") },
      { id: "action-linkedin", group: "Actions", label: "Open LinkedIn", keywords: "profile network", external: true,
        icon: <LinkedInIcon className="h-3.5 w-3.5" />,
        onSelect: () => window.open("https://www.linkedin.com/in/kundanky", "_blank", "noopener,noreferrer") },
      { id: "action-credly", group: "Actions", label: "Verify Harvey Credential (Credly)", keywords: "harvey badge certification", external: true,
        icon: <Award className="h-3.5 w-3.5" strokeWidth={1.75} />,
        onSelect: () => window.open(CREDLY_URL, "_blank", "noopener,noreferrer") },
    ],
    [copyEmail, resolvedTheme, router, setTheme]
  );

  React.useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const handleCustomOpen = () => setOpen(true);
    window.addEventListener("keydown", handleGlobalKey);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleGlobalKey);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  const groups = ["Navigate", "Case Studies", "Actions"] as const;

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Quick navigation command palette"
      overlayClassName="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[14vh] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-background shadow-2xl outline-none"
    >
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        <Command.Input
          placeholder="Search sections, case studies, or actions..."
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
          Esc
        </kbd>
      </div>
      <Command.List className="max-h-80 overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
          No matching commands.
        </Command.Empty>
        {groups.map((group) => (
          <Command.Group
            key={group}
            heading={group}
            className="mb-2 last:mb-0 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
          >
            {commands
              .filter((c) => c.group === group)
              .map((item) => (
                <Command.Item
                  key={item.id}
                  value={`${item.label} ${item.keywords ?? ""}`}
                  onSelect={() => {
                    setOpen(false);
                    item.onSelect();
                  }}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors duration-150 ease-out data-[selected=true]:bg-surface-raised data-[selected=true]:text-foreground"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-muted-foreground">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  {item.external && (
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </Command.Item>
              ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
