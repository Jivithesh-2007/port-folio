import { ArrowDown, ArrowUpRight, FileText, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import avatar from "@/assets/avatar.png.asset.json";
import resume from "@/assets/resume.pdf.asset.json";
import { assetUrl } from "@/lib/asset-url";
import { useTilt } from "@/hooks/use-motion";
import { NeuralField } from "@/components/experience/NeuralField";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { cn } from "@/lib/utils";

const ROLES = [
  "AI & ML Developer",
  "Full-Stack Developer",
  "Computer Vision Enthusiast",
  "Robotics Developer",
  "Software Engineering Student",
];

type PortraitMode = "PROFILE" | "NETWORK" | "NAVIGATION";
const PORTRAIT_MODES: PortraitMode[] = ["PROFILE", "NETWORK", "NAVIGATION"];

function useRoleCycle(words: string[], paused: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [words.length, paused]);

  return words[index % words.length] ?? words[0] ?? "";
}

function PortraitNetworkVisual() {
  return (
    <div className="relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-2 p-5">
      <div className="pointer-events-none absolute inset-0 dot-matrix opacity-35" />
      <div className="relative flex items-center justify-between">
        <span className="mono-label text-signal">Neural inference graph</span>
        <span className="mono-label text-muted-foreground">3 layers</span>
      </div>
      <svg viewBox="0 0 260 180" className="relative my-auto w-full" aria-hidden="true">
        {[35, 90, 145].map((y1) =>
          [28, 70, 112, 154].map((y2) => (
            <line
              key={`l1-${y1}-${y2}`}
              x1="36"
              y1={y1}
              x2="130"
              y2={y2}
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          )),
        )}
        {[28, 70, 112, 154].map((y1) =>
          [55, 125].map((y2) => (
            <line
              key={`l2-${y1}-${y2}`}
              x1="130"
              y1={y1}
              x2="224"
              y2={y2}
              stroke="var(--signal)"
              strokeOpacity="0.35"
              strokeWidth="1.1"
            />
          )),
        )}
        {[35, 90, 145].map((y) => (
          <circle
            key={`in-${y}`}
            cx="36"
            cy={y}
            r="6"
            className="fill-card stroke-foreground/45"
            strokeWidth="1.5"
          />
        ))}
        {[28, 70, 112, 154].map((y, idx) => (
          <circle
            key={`hid-${y}`}
            cx="130"
            cy={y}
            r="6.5"
            className={
              idx === 1 ? "fill-signal/20 stroke-signal" : "fill-card stroke-foreground/50"
            }
            strokeWidth="1.5"
          />
        ))}
        {[55, 125].map((y, idx) => (
          <circle
            key={`out-${y}`}
            cx="224"
            cy={y}
            r="7"
            className={idx === 0 ? "fill-signal stroke-signal" : "fill-card stroke-foreground/50"}
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <p className="relative text-xs leading-relaxed text-muted-foreground">
        Applied ML pipelines across ProofAI, ScreenshotIQ, SignSpeak, and Robot Navigation.
      </p>
    </div>
  );
}

function PortraitNavigationVisual() {
  return (
    <div className="relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-2 p-5">
      <div className="pointer-events-none absolute inset-0 dot-matrix opacity-35" />
      <div className="relative flex items-center justify-between">
        <span className="mono-label text-signal">A* occupancy grid</span>
        <span className="mono-label text-muted-foreground">Simulated</span>
      </div>
      <svg viewBox="0 0 220 180" className="relative my-auto w-full" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 7 }).map((__, c) => {
            const blocked =
              (r === 1 && c === 2) ||
              (r === 2 && c === 2) ||
              (r === 3 && c === 2) ||
              (r === 2 && c === 4) ||
              (r === 3 && c === 4) ||
              (r === 4 && c === 4);
            return (
              <rect
                key={`${r}-${c}`}
                x={18 + c * 27}
                y={12 + r * 26}
                width="22"
                height="22"
                rx="4"
                className={
                  blocked ? "fill-foreground/25 stroke-border" : "fill-card/70 stroke-border/70"
                }
                strokeWidth="1"
              />
            );
          }),
        )}
        <polyline
          fill="none"
          stroke="var(--signal)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points="29,23 56,23 56,127 110,127 110,23 164,23 164,127 191,127"
        />
        <circle cx="29" cy="23" r="5" className="fill-foreground" />
        <circle cx="191" cy="127" r="5" className="fill-signal" />
      </svg>
      <p className="relative text-xs leading-relaxed text-muted-foreground">
        Occupancy grids, simulated LiDAR, and dynamic replanning from Path Planning &amp; NIVIBOT.
      </p>
    </div>
  );
}

export function Hero() {
  const { effectiveMotion } = useExperience();
  const [heroInView, setHeroInView] = useState(true);
  const [portraitMode, setPortraitMode] = useState<PortraitMode>("PROFILE");
  const [sigRipple, setSigRipple] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const tiltRef = useTilt<HTMLDivElement>(effectiveMotion === "full" ? 6 : 0);

  const role = useRoleCycle(ROLES, !heroInView || effectiveMotion === "reduced");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setHeroInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const modeIndex = PORTRAIT_MODES.indexOf(portraitMode);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-20 drift-grid" />
      <div className="absolute inset-0 -z-20 dot-fade" />
      <NeuralField className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <div className="glow-orb float-slow -left-32 top-24 -z-10 h-80 w-80 bg-signal/20" />
      <div className="glow-orb float-fast -right-24 bottom-16 -z-10 h-96 w-96 bg-foreground/10 [animation-delay:2.5s]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-24 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rise-in">
          <div className="glass-soft magnetic inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
            <span className="mono-label text-muted-foreground">
              Open to internships &amp; collaborations
            </span>
          </div>

          <h1 className="mt-8 font-display text-[2.75rem] font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.25rem]">
            <span className="inline-block transition-transform duration-300 hover:-translate-y-0.5">
              Jivithesh
            </span>
            <br />
            <span className="text-muted-foreground/60">A S</span>
            <button
              type="button"
              onClick={() => {
                setSigRipple(true);
                setPortraitMode((m) => (m === "PROFILE" ? "NETWORK" : "PROFILE"));
                window.setTimeout(() => setSigRipple(false), 600);
              }}
              aria-label="Toggle signature portrait mode"
              className={cn(
                "relative inline-block cursor-pointer text-signal transition-transform duration-300 hover:scale-110 focus-visible:outline-none",
                sigRipple && "scale-125",
              )}
            >
              .
            </button>
          </h1>

          <div className="mt-6 min-h-[2.2em]">
            <p
              aria-live="off"
              className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground sm:text-base"
            >
              {role}
              <span className="ml-1.5 inline-block h-[0.9em] w-[2px] translate-y-[0.15em] bg-signal" />
            </p>
            <span className="sr-only">
              AI &amp; ML Developer, Full-Stack Developer, Computer Vision Enthusiast, Robotics
              Developer, Software Engineering Student
            </span>
          </div>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            I build intelligent software and engineering systems. Computer Science &amp; Engineering
            undergraduate at Karunya University working across applied AI, computer vision,
            robotics, developer tools, and full-stack architecture.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group magnetic shine-hover inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground"
            >
              View Work
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={assetUrl(resume.url)}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              className="group glass magnetic shine-hover inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] hover:text-signal"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:border-signal/60 hover:text-signal"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>

          <div className="mt-14 flex items-center gap-3 text-muted-foreground">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            <span className="mono-label">Scroll to explore · Press ⌘K for command palette</span>
          </div>
        </div>

        <div className="scene-3d">
          <div ref={tiltRef} className="tilt-3d relative mx-auto max-w-sm">
            <div className="spin-slow absolute -inset-10 rounded-full border border-dashed border-border" />
            <div className="orbit-reverse absolute -inset-16 rounded-full border border-border/60" />
            <div className="orbit-ring absolute -inset-16">
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-signal shadow-[0_0_20px_var(--signal)]" />
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-foreground/50" />
            </div>
            <div className="orbit-reverse absolute -inset-24 hidden sm:block">
              <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-signal/70" />
            </div>
            <div className="breathe pointer-events-none absolute -inset-6 -z-10 rounded-full bg-signal/10 blur-3xl" />

            <div className="glass group shine-hover float-slow relative overflow-hidden rounded-3xl p-5">
              <div className="pointer-events-none absolute inset-0 ring-sweep opacity-15" />
              <div className="pointer-events-none absolute inset-0 dot-matrix opacity-30" />

              <div className="mono-label relative flex items-center justify-between text-muted-foreground">
                <span className="inline-flex items-center gap-2 text-signal">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
                  {portraitMode}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setPortraitMode(PORTRAIT_MODES[(modeIndex + 1) % PORTRAIT_MODES.length]!)
                    }
                    aria-label="Switch portrait mode"
                    className="rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[0.6rem] text-muted-foreground transition-colors hover:border-signal/60 hover:text-signal"
                  >
                    0{modeIndex + 1} / 03
                  </button>
                </div>
              </div>

              <div className="layer-lift relative mt-4">
                {portraitMode === "PROFILE" ? (
                  <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-2">
                    <img
                      src={assetUrl(avatar.url)}
                      alt="Portrait of Jivithesh A S, full stack developer and robotics enthusiast"
                      width={512}
                      height={512}
                      className="aspect-square h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                    <span className="scan-sweep pointer-events-none absolute inset-x-0 h-24" />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
                  </div>
                ) : portraitMode === "NETWORK" ? (
                  <PortraitNetworkVisual />
                ) : (
                  <PortraitNavigationVisual />
                )}
              </div>

              <div className="relative mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold">Jivithesh A S</p>
                  <p className="mono-label mt-1 text-muted-foreground">Coimbatore, India</p>
                </div>
                <div className="flex gap-1" role="tablist" aria-label="Portrait view modes">
                  {PORTRAIT_MODES.map((m, idx) => (
                    <button
                      key={m}
                      type="button"
                      role="tab"
                      aria-selected={portraitMode === m}
                      onClick={() => setPortraitMode(m)}
                      className={cn(
                        "rounded-md border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] transition-colors",
                        portraitMode === m
                          ? "border-signal bg-signal/15 text-signal"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
