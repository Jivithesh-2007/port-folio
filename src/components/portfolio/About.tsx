import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/portfolio-data";
import { useReveal, useTilt } from "@/hooks/use-motion";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { Reveal, Section } from "./Section";

const SIGNALS = [
  { k: "Institute", v: "Karunya University" },
  { k: "Programme", v: "B.Tech CSE" },
  { k: "CGPA", v: "9.38 / 10" },
  { k: "Base", v: "Coimbatore, IN" },
  { k: "Focus", v: "Applied AI · Robotics · Full-Stack" },
];

function AnimatedStatValue({ value }: { value: string }) {
  const { effectiveMotion } = useExperience();
  const { ref, visible } = useReveal<HTMLParagraphElement>(0.2);
  const [display, setDisplay] = useState(value);
  const animatedOnce = useRef(false);

  useEffect(() => {
    if (!visible || animatedOnce.current || effectiveMotion === "reduced") {
      setDisplay(value);
      return;
    }
    const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value.trim());
    if (!match) {
      setDisplay(value);
      return;
    }
    animatedOnce.current = true;
    const target = parseFloat(match[1]!);
    const decimals = match[1]!.includes(".") ? match[1]!.split(".")[1]!.length : 0;
    const suffix = match[2] ?? "";
    const start = performance.now();
    const duration = 700;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(`${(target * eased).toFixed(decimals)}${suffix}`);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, effectiveMotion]);

  return (
    <p ref={ref} className="font-display text-3xl font-bold tabular-nums text-gradient">
      {display}
    </p>
  );
}

export function About() {
  const { effectiveMotion } = useExperience();
  const tiltRef = useTilt<HTMLDivElement>(effectiveMotion === "full" ? 6 : 0);

  return (
    <Section
      id="about"
      label="About"
      title="Engineering with intent"
      subtitle="Who I am, how I work, and what I am building towards"
      className="border-t border-border"
    >
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="scene-3d">
          <div ref={tiltRef} className="tilt-3d glass relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute inset-0 dot-matrix opacity-25" />
            <svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 opacity-15"
            >
              <circle
                cx="140"
                cy="140"
                r="95"
                fill="none"
                stroke="currentColor"
                strokeDasharray="4 6"
              />
              <circle
                cx="140"
                cy="140"
                r="60"
                fill="none"
                stroke="var(--signal)"
                strokeOpacity="0.6"
              />
              <line x1="20" y1="140" x2="260" y2="140" stroke="currentColor" strokeOpacity="0.4" />
              <line x1="140" y1="20" x2="140" y2="260" stroke="currentColor" strokeOpacity="0.4" />
            </svg>
            <div className="mono-label relative flex items-center justify-between text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-signal">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
                Profile
              </span>
              <span className="scan-line-label">SYS · OK</span>
            </div>

            <ul className="layer-lift relative mt-6 space-y-3">
              {SIGNALS.map((row, i) => (
                <li
                  key={row.k}
                  className="glass-soft flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-transform duration-500 hover:translate-x-1"
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <span className="mono-label text-muted-foreground">{row.k}</span>
                  <span className="font-display text-sm font-bold">{row.v}</span>
                </li>
              ))}
            </ul>

            <p className="mono-label layer-lift relative mt-6 text-signal">
              Applied AI · Robotics · Full-Stack
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal delay={80}>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Applied AI, Software Engineering &amp; Robotics
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              I am a Computer Science and Engineering undergraduate at Karunya University,
              maintaining a 9.38 CGPA while working across applied artificial intelligence, machine
              learning, computer vision, robotics, and full-stack software development.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              My focus is on writing clear, verifiable engineering systems: local OCR and semantic
              retrieval pipelines, FastAPI and Node.js services, accessible React interfaces, and
              autonomous robotics prototypes shaped by internships and national competitions.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={120 + i * 90}>
                <div className="cert-card glass rounded-2xl p-4">
                  <AnimatedStatValue value={stat.value} />
                  <p className="mono-label mt-2 text-muted-foreground">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
