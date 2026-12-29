import { useEffect, useState } from "react";
import { ArrowUpRight, Minimize2, Send, X } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { PROJECTS, SKILL_GROUPS } from "@/lib/portfolio-data";
import { useExperience } from "./ExperienceProvider";

const DISMISS_KEY = "jivithesh-jaron-dismissed";

type Reply = {
  text: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function JaronAssistant({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  const { activeOverlay, openJaron, closeOverlays } = useExperience();
  const [dismissed, setDismissed] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ from: "jaron" | "user"; reply: Reply }[]>([
    {
      from: "jaron",
      reply: {
        text: "Hi, I'm JARON (local portfolio guide). I can help you explore Jivithesh's work.",
      },
    },
  ]);

  useEffect(() => {
    try {
      setDismissed(window.localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      // ignore
    }
  }, []);

  const isOpen = activeOverlay === "jaron";

  const scrollTo = (id: string) => {
    closeOverlays();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const answerQuery = (raw: string): Reply => {
    const q = raw.toLowerCase().trim();
    if (!q) {
      return { text: "Ask about projects, skills, robotics, resume, or contact." };
    }

    const matchedProject = PROJECTS.find(
      (p) =>
        q.includes(p.slug) ||
        q.includes(p.id) ||
        q.includes(p.title.split(" — ")[0]!.toLowerCase()),
    );
    if (matchedProject) {
      return {
        text: `${matchedProject.spec}: ${matchedProject.title} — ${matchedProject.description}`,
        actionLabel: `Open ${matchedProject.title.split(" — ")[0]}`,
        onAction: () => {
          closeOverlays();
          onOpenProject(matchedProject.slug);
        },
      };
    }

    if (q.includes("who is") || q.includes("about") || q.includes("jivithesh")) {
      return {
        text: "Jivithesh A S is a B.Tech CSE undergraduate at Karunya University (CGPA 9.38) building applied AI, computer vision, robotics, and full-stack software systems.",
        actionLabel: "Go to About",
        onAction: () => scrollTo("about"),
      };
    }

    if (q.includes("strongest") || q.includes("project") || q.includes("ai")) {
      return {
        text: "Top projects include ProofAI & CaseLens (verifiable analytics), ScreenshotIQ (local OCR & semantic search), NIVIBOT, SignSpeak, Robot Navigation, and JARON.",
        actionLabel: "Explore Projects",
        onAction: () => scrollTo("projects"),
      };
    }

    if (q.includes("robot") || q.includes("vision") || q.includes("opencv")) {
      return {
        text: "Robotics & computer vision work includes NIVIBOT (underwater monitoring), SignSpeak (MediaPipe + OpenCV ISL fingerspelling), and the Robot Navigation simulator.",
        actionLabel: "Open Robot Navigation",
        onAction: () => {
          closeOverlays();
          onOpenProject("robot-navigation");
        },
      };
    }

    if (q.includes("python")) {
      return {
        text: "Python powers ProofAI & CaseLens, ScreenshotIQ, SignSpeak, Robot Navigation, NetRoute, and JARON.",
        actionLabel: "View Skills",
        onAction: () => scrollTo("skills"),
      };
    }

    if (q.includes("skill") || q.includes("tech")) {
      return {
        text: `Six technical modules cover ${SKILL_GROUPS.map((g) => g.title).join(", ")}.`,
        actionLabel: "Go to Skills",
        onAction: () => scrollTo("skills"),
      };
    }

    if (q.includes("resume") || q.includes("cv")) {
      return {
        text: "You can open Jivithesh's resume PDF directly in a new tab.",
        actionLabel: "View Resume",
        onAction: () => window.open(assetUrl(resume.url), "_blank", "noopener,noreferrer"),
      };
    }

    if (q.includes("cert")) {
      return {
        text: "46+ verified credentials across AI, DataCamp, Google Cloud, Oracle, Intel, and HackerRank.",
        actionLabel: "Go to Certifications",
        onAction: () => scrollTo("certifications"),
      };
    }

    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("hire") ||
      q.includes("intern")
    ) {
      return {
        text: "Reach out at jivithesh448@gmail.com or via the Contact section.",
        actionLabel: "Go to Contact",
        onAction: () => scrollTo("contact"),
      };
    }

    return {
      text: "I couldn't find that in the portfolio. Try exploring projects or technical skills.",
      actionLabel: "Browse Projects",
      onAction: () => scrollTo("projects"),
    };
  };

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerQuery(trimmed);
    setMessages((prev) => [
      ...prev.slice(-6),
      { from: "user", reply: { text: trimmed } },
      { from: "jaron", reply },
    ]);
    setInput("");
  };

  if (dismissed && !isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[85] sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="JARON Portfolio Guide"
          className="glass flex w-[min(92vw,22rem)] flex-col overflow-hidden rounded-2xl border-border shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-signal" />
              <span className="font-mono text-xs font-bold tracking-[0.14em]">JARON</span>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-foreground">
                Guide
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={closeOverlays}
                aria-label="Minimize JARON"
                className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:text-signal"
              >
                <Minimize2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDismissed(true);
                  closeOverlays();
                  try {
                    window.localStorage.setItem(DISMISS_KEY, "1");
                  } catch {
                    // ignore
                  }
                }}
                aria-label="Dismiss JARON"
                className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:text-signal"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="max-h-64 space-y-2.5 overflow-y-auto px-4 py-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={
                  m.from === "user"
                    ? "ml-auto max-w-[85%] rounded-xl bg-signal/15 px-3 py-2 text-xs text-foreground"
                    : "mr-auto max-w-[92%] rounded-xl border border-border bg-card/70 px-3 py-2 text-xs text-muted-foreground"
                }
              >
                <p className="leading-relaxed">{m.reply.text}</p>
                {m.reply.actionLabel && m.reply.onAction ? (
                  <button
                    type="button"
                    onClick={m.reply.onAction}
                    className="mono-label mt-2 inline-flex items-center gap-1 text-signal hover:underline"
                  >
                    {m.reply.actionLabel}
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-border/60 px-3 py-2">
            {["AI projects", "Robotics", "Skills", "Resume"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground hover:border-signal/60 hover:text-signal"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border/70 px-3 py-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Send query"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-signal text-signal-foreground"
            >
              <Send className="h-3 w-3" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={openJaron}
          aria-label="Open JARON portfolio guide"
          className="glass group relative grid h-11 w-11 place-items-center rounded-full border border-border shadow-lg transition-transform duration-300 hover:scale-105 hover:border-signal/60 sm:h-13 sm:w-13"
        >
          <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
            <polygon
              points="18,4 30,18 18,32 6,18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-foreground/75 group-hover:text-signal"
            />
            <circle cx="14" cy="17" r="1.5" className="fill-foreground" />
            <circle cx="22" cy="17" r="1.5" className="fill-foreground" />
            <circle cx="18" cy="23" r="1.6" className="fill-signal" />
          </svg>
        </button>
      )}
    </div>
  );
}
