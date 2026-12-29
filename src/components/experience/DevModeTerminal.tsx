import { useState } from "react";
import { Terminal, X } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { ACHIEVEMENTS, PROJECTS, SKILL_GROUPS, TIMELINE } from "@/lib/portfolio-data";
import { useTheme } from "@/hooks/use-theme";
import { useExperience } from "./ExperienceProvider";

const HELP_TEXT =
  "Commands: help, whoami, skills, projects, education, experience, achievements, resume, github, contact, open <slug>, theme light|dark, motion full|balanced|reduced, clear, exit";

export function DevModeTerminal({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  const { activeOverlay, closeOverlays, setMotionMode } = useExperience();
  const { theme, toggle } = useTheme();
  const [cmd, setCmd] = useState("");
  const [lines, setLines] = useState<string[]>([
    "JIVITHESH.DEV // DEVELOPER MODE",
    "Type 'help' to list available local commands.",
  ]);

  if (activeOverlay !== "dev-mode") return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const parts = trimmed.toLowerCase().split(/\s+/);
    const base = parts[0] ?? "";
    const arg = parts[1] ?? "";
    let out: string[] = [];

    if (base === "help") {
      out = [HELP_TEXT];
    } else if (base === "whoami") {
      out = [
        "Jivithesh A S",
        "Computer Science & Engineering Undergraduate",
        "Karunya University · Coimbatore, India · CGPA 9.38",
      ];
    } else if (base === "skills") {
      out = SKILL_GROUPS.map((g) => `[${g.code}] ${g.title}: ${g.items.join(", ")}`);
    } else if (base === "projects") {
      out = PROJECTS.map((p) => `${p.spec} · ${p.title} (${p.slug})`);
    } else if (base === "education") {
      out = TIMELINE.filter((t) => t.kind === "EDUCATION").map(
        (t) => `${t.period} — ${t.role} @ ${t.org}`,
      );
    } else if (base === "experience") {
      out = TIMELINE.filter((t) => t.kind === "WORK").map(
        (t) => `${t.period} — ${t.role} @ ${t.org}`,
      );
    } else if (base === "achievements") {
      out = ACHIEVEMENTS.map((a) => `${a.code} · ${a.title} (${a.result})`);
    } else if (base === "resume") {
      window.open(assetUrl(resume.url), "_blank", "noopener,noreferrer");
      out = ["Opening resume PDF in new tab."];
    } else if (base === "github") {
      window.open("https://github.com/Jivithesh-2007/", "_blank", "noopener,noreferrer");
      out = ["Opening https://github.com/Jivithesh-2007/"];
    } else if (base === "contact") {
      out = ["Email: jivithesh448@gmail.com"];
    } else if (base === "open" && arg) {
      const target = PROJECTS.find((p) => p.slug === arg || p.id === arg);
      if (target) {
        closeOverlays();
        onOpenProject(target.slug);
        return;
      }
      out = [`Project '${arg}' not found.`];
    } else if (base === "theme" && (arg === "light" || arg === "dark")) {
      if (theme !== arg) toggle();
      out = [`Theme set to ${arg}.`];
    } else if (base === "motion") {
      if (arg === "off" || arg === "reduced") {
        setMotionMode("reduced");
        out = ["Motion mode set to reduced."];
      } else if (arg === "balanced" || arg === "full") {
        setMotionMode(arg);
        out = [`Motion mode set to ${arg}.`];
      } else {
        out = ["Usage: motion full | balanced | reduced | off"];
      }
    } else if (base === "clear") {
      setLines([]);
      setCmd("");
      return;
    } else if (base === "exit") {
      closeOverlays();
      return;
    } else {
      out = [`Unknown command: '${trimmed}'. Type 'help'.`];
    }

    setLines((prev) => [...prev.slice(-24), `> ${trimmed}`, ...out]);
    setCmd("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer Mode Terminal"
      className="fixed inset-0 z-[130] flex items-center justify-center bg-background/75 p-4 backdrop-blur-md"
    >
      <div className="glass flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border-border">
        <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-signal" />
            <span className="font-mono text-xs uppercase tracking-[0.14em]">Developer Mode</span>
          </div>
          <button
            type="button"
            onClick={closeOverlays}
            aria-label="Exit Developer Mode"
            className="grid h-7 w-7 place-items-center rounded-full border border-border text-muted-foreground hover:border-signal/60 hover:text-signal"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-72 space-y-1.5 overflow-y-auto px-4 py-4 font-mono text-xs">
          {lines.map((line, i) => (
            <p key={i} className={line.startsWith(">") ? "text-signal" : "text-muted-foreground"}>
              {line}
            </p>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(cmd);
          }}
          className="flex items-center gap-2 border-t border-border/70 px-4 py-3 font-mono text-xs"
        >
          <span className="text-signal">&gt;</span>
          <input
            autoFocus
            type="text"
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            placeholder="Enter command (e.g. help, whoami, open jaron)..."
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </form>
      </div>
    </div>
  );
}
