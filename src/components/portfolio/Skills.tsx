import { useMemo, useState } from "react";
import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { PROJECTS, SKILL_GROUPS, SKILL_ROWS, TOOLBELT, type Project } from "@/lib/portfolio-data";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { cn } from "@/lib/utils";
import { Reveal, Section } from "./Section";

const SKILL_ALIASES: Record<string, string[]> = {
  "express.js": ["express", "express.js"],
  "google gemini api": ["gemini api", "google gemini api"],
  "scikit-learn": ["scikit-learn"],
  "semantic search": ["minilm", "semantic search"],
  "graph theory": ["graph algorithms", "graph theory"],
  "path planning": ["path planning", "pytorch", "opencv"],
  "robot simulation": ["pygame", "opencv", "pytorch"],
  "embedded systems": ["embedded systems"],
  "generative ai": ["gemini api", "ollama"],
};

function findMatchingProjects(skill: string): Project[] {
  const key = skill.toLowerCase();
  const candidates = SKILL_ALIASES[key] ?? [key];
  return PROJECTS.filter((p) => {
    const stackLower = p.stack.map((s) => s.toLowerCase());
    return candidates.some((c) => stackLower.includes(c));
  });
}

function ModuleVisual({ code }: { code: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 40"
      className="pointer-events-none absolute right-4 top-4 h-8 w-24 opacity-15 transition-opacity duration-300 group-hover:opacity-35"
    >
      {code === "01" ? (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="10" y="22" width="12" height="14" rx="2" />
          <rect x="28" y="14" width="12" height="22" rx="2" stroke="var(--signal)" />
          <rect x="46" y="8" width="12" height="28" rx="2" />
          <rect x="64" y="18" width="12" height="18" rx="2" />
          <rect x="82" y="4" width="12" height="32" rx="2" stroke="var(--signal)" />
        </g>
      ) : code === "02" ? (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <line x1="18" y1="10" x2="58" y2="20" />
          <line x1="18" y1="30" x2="58" y2="20" />
          <line x1="58" y1="20" x2="100" y2="20" stroke="var(--signal)" />
          <circle cx="18" cy="10" r="4" fill="currentColor" />
          <circle cx="18" cy="30" r="4" fill="currentColor" />
          <circle cx="58" cy="20" r="5" fill="var(--signal)" stroke="var(--signal)" />
          <circle cx="100" cy="20" r="4" fill="currentColor" />
        </g>
      ) : code === "03" ? (
        <g fill="currentColor">
          <rect x="10" y="8" width="26" height="6" rx="3" />
          <rect x="42" y="8" width="34" height="6" rx="3" fill="var(--signal)" />
          <rect x="82" y="8" width="22" height="6" rx="3" />
          <rect x="20" y="22" width="30" height="6" rx="3" fill="var(--signal)" />
          <rect x="56" y="22" width="40" height="6" rx="3" />
        </g>
      ) : code === "04" ? (
        <g stroke="currentColor" strokeWidth="1.3" fill="none">
          <rect x="16" y="6" width="88" height="28" rx="4" strokeDasharray="3 3" />
          <polyline points="24,26 48,26 48,14 78,14 96,24" stroke="var(--signal)" />
          <circle cx="24" cy="26" r="2.5" fill="currentColor" />
          <circle cx="96" cy="24" r="2.5" fill="var(--signal)" />
        </g>
      ) : code === "05" ? (
        <g stroke="currentColor" strokeWidth="1.3" fill="none">
          <rect x="10" y="12" width="22" height="16" rx="3" />
          <rect x="49" y="12" width="22" height="16" rx="3" stroke="var(--signal)" />
          <rect x="88" y="12" width="22" height="16" rx="3" />
          <line x1="32" y1="20" x2="49" y2="20" stroke="var(--signal)" />
          <line x1="71" y1="20" x2="88" y2="20" />
        </g>
      ) : (
        <g stroke="currentColor" strokeWidth="1.4" fill="none">
          <line x1="16" y1="26" x2="104" y2="26" />
          <path
            d="M36 26 C44 26, 46 12, 58 12 L82 12 C90 12, 92 26, 100 26"
            stroke="var(--signal)"
          />
          <circle cx="36" cy="26" r="3" fill="currentColor" />
          <circle cx="68" cy="12" r="3" fill="var(--signal)" />
          <circle cx="100" cy="26" r="3" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

function MarqueeRow({
  items,
  direction,
  paused,
}: {
  items: string[];
  direction: "left" | "right";
  paused: boolean;
}) {
  return (
    <div className="marquee-hover-pause relative overflow-hidden py-1">
      <div
        className={cn(
          "flex w-max gap-3",
          direction === "left" ? "marquee-track" : "marquee-track-reverse",
        )}
        style={paused ? { animationPlayState: "paused" } : undefined}
      >
        {items.map((item, i) => (
          <span
            key={`${item}-a-${i}`}
            className="glass-soft shrink-0 rounded-full px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground/80 transition-colors duration-300 hover:text-signal"
          >
            {item}
          </span>
        ))}
        {items.map((item, i) => (
          <span
            key={`${item}-b-${i}`}
            aria-hidden="true"
            className="glass-soft shrink-0 rounded-full px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground/80"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills({ onSelectProject }: { onSelectProject?: (slug: string) => void }) {
  const { effectiveMotion } = useExperience();
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const isPaused = marqueePaused || effectiveMotion === "reduced";

  const matchedProjects = useMemo(
    () => (selectedSkill ? findMatchingProjects(selectedSkill) : []),
    [selectedSkill],
  );

  return (
    <Section
      id="skills"
      label="Technical Expertise"
      title="Skills I build and ship with"
      subtitle="Applied AI, software engineering, computer vision and intelligent systems"
    >
      <div className="glass relative overflow-hidden rounded-2xl px-4 py-6 sm:px-6">
        <div className="pointer-events-none absolute inset-0 dot-matrix opacity-60" />
        <div className="relative mb-3 flex items-center justify-between gap-3">
          <span className="mono-label text-muted-foreground">Live stack stream</span>
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={isPaused ? "Play skill marquee" : "Pause skill marquee"}
            className="mono-label inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1 text-muted-foreground transition-colors hover:border-signal/60 hover:text-signal"
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {isPaused ? "Play" : "Pause"}
          </button>
        </div>

        <div className="relative space-y-3">
          {SKILL_ROWS.map((row, i) => (
            <MarqueeRow key={i} items={row.items} direction={row.direction} paused={isPaused} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
      </div>

      {selectedSkill ? (
        <div
          role="region"
          aria-label={`Projects using ${selectedSkill}`}
          className="glass mt-6 rounded-2xl border-signal/40 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="mono-label text-signal">Project evidence · {selectedSkill}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {matchedProjects.length > 0
                  ? `Used across ${matchedProjects.length} portfolio project${matchedProjects.length > 1 ? "s" : ""}`
                  : "Core academic & engineering foundation"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              aria-label="Clear selected skill"
              className="mono-label inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-muted-foreground hover:border-signal/60 hover:text-signal"
            >
              <X className="h-3 w-3" /> Close
            </button>
          </div>
          {matchedProjects.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {matchedProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    if (onSelectProject) {
                      onSelectProject(p.slug);
                    } else {
                      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1.5 font-mono text-[0.68rem] text-foreground transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <span className="text-signal">{p.spec}</span>
                  <span>{p.title.split(" — ")[0]}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.code} delay={i * 90} className="scene-3d">
            <div className="cert-card group glass relative h-full rounded-2xl p-6">
              <ModuleVisual code={group.code} />
              <div className="relative flex items-center justify-between">
                <p className="mono-label text-signal">MODULE {group.code}</p>
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </div>
              <h3 className="relative mt-3 font-display text-lg font-bold">{group.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {group.summary}
              </p>
              <div className="relative mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isSelected = selectedSkill === item;
                  const hasEvidence = findMatchingProjects(item).length > 0;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedSkill(isSelected ? null : item)}
                      title={hasEvidence ? `View projects using ${item}` : item}
                      className={cn(
                        "rounded-md border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] transition-colors",
                        isSelected
                          ? "border-signal bg-signal/15 text-signal"
                          : hasEvidence
                            ? "border-border bg-secondary/60 text-muted-foreground hover:border-signal/60 hover:text-foreground"
                            : "border-border bg-secondary/60 text-muted-foreground",
                      )}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="marquee-hover-pause glass relative mt-10 overflow-hidden rounded-xl py-4">
        <div
          className="marquee-track-reverse flex w-max gap-3 px-3"
          style={isPaused ? { animationPlayState: "paused" } : undefined}
        >
          {TOOLBELT.map((tool, i) => (
            <span
              key={`${tool}-a-${i}`}
              className="rounded-md border border-border bg-card/70 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {tool}
            </span>
          ))}
          {TOOLBELT.map((tool, i) => (
            <span
              key={`${tool}-b-${i}`}
              aria-hidden="true"
              className="rounded-md border border-border bg-card/70 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
