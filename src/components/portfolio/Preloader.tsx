import { useCallback, useEffect, useRef, useState } from "react";
import { useExperience } from "@/components/experience/ExperienceProvider";

const INTRO_SESSION_KEY = "jivithesh-intro-seen";

type Particle = {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  tz: number;
  isSignal: boolean;
  size: number;
};

/** Generates geometric 3D-projected points forming a clean "J" monogram. */
function buildJMonogramPoints(count: number): Particle[] {
  const pts: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const r = i / count;
    let tx = 0;
    let ty = 0;
    if (r < 0.25) {
      const t = r / 0.25;
      tx = -26 + t * 56;
      ty = -44 + (Math.random() - 0.5) * 6;
    } else if (r < 0.72) {
      const t = (r - 0.25) / 0.47;
      tx = 12 + (Math.random() - 0.5) * 6;
      ty = -44 + t * 68;
    } else {
      const t = (r - 0.72) / 0.28;
      const angle = t * Math.PI;
      tx = -8 + Math.cos(angle) * 20 + (Math.random() - 0.5) * 5;
      ty = 24 + Math.sin(angle) * 22 + (Math.random() - 0.5) * 5;
    }

    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 140;
    pts.push({
      sx: Math.cos(angle) * dist,
      sy: Math.sin(angle) * dist,
      tx,
      ty,
      tz: (Math.random() - 0.5) * 28,
      isSignal: i % 11 === 0,
      size: i % 11 === 0 ? 2.2 : 1.4,
    });
  }
  return pts;
}

/** Signature particle-assembly introduction for first-time session visits. */
export function Preloader() {
  const { effectiveMotion, setIntroDone } = useExperience();
  const [phase, setPhase] = useState<"checking" | "playing" | "exiting" | "done">("checking");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const finishIntro = useCallback(() => {
    setPhase("exiting");
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    window.setTimeout(() => {
      setPhase("done");
      setIntroDone(true);
    }, 360);
  }, [setIntroDone]);

  useEffect(() => {
    const hasHash = Boolean(window.location.hash && window.location.hash !== "#home");
    const hasProjectParam = new URLSearchParams(window.location.search).has("project");
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (effectiveMotion === "reduced" || seen || hasHash || hasProjectParam) {
      setPhase("done");
      setIntroDone(true);
      return;
    }

    setPhase("playing");
    const timer = window.setTimeout(finishIntro, 1750);
    return () => window.clearTimeout(timer);
  }, [effectiveMotion, finishIntro, setIntroDone]);

  useEffect(() => {
    if (phase !== "playing" && phase !== "exiting") {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, finishIntro]);

  useEffect(() => {
    if (phase !== "playing" && phase !== "exiting") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 240;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles = buildJMonogramPoints(260);
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const elapsed = now - start;
      const assembleT = Math.min(1, Math.max(0, (elapsed - 160) / 720));
      const eased = 1 - Math.pow(1 - assembleT, 3);
      const rot = (elapsed * 0.0008) % (Math.PI * 2);
      const isDark = document.documentElement.classList.contains("dark");
      const baseRgb = isDark ? "255, 255, 255" : "24, 24, 27";

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      if (elapsed < 220) {
        const dotR = 2 + (elapsed / 220) * 4;
        ctx.fillStyle = "rgba(239, 68, 68, 0.9)";
        ctx.beginPath();
        ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        const x3d = p.sx + (p.tx - p.sx) * eased;
        const y3d = p.sy + (p.ty - p.sy) * eased;
        const z3d = p.tz * eased;
        const rx = x3d * Math.cos(rot * 0.35) - z3d * Math.sin(rot * 0.35);
        const perspective = 220 / (220 + z3d);

        ctx.fillStyle = p.isSignal
          ? `rgba(239, 68, 68, ${0.4 + 0.6 * eased})`
          : `rgba(${baseRgb}, ${0.25 + 0.6 * eased})`;
        ctx.beginPath();
        ctx.arc(
          cx + rx * perspective,
          cy + y3d * perspective,
          p.size * perspective,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  if (phase === "checking" || phase === "done") return null;

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      data-exiting={phase === "exiting"}
      className="preloader fixed inset-0 z-[200] grid place-items-center bg-background"
    >
      <div className="pointer-events-none absolute inset-0 dot-matrix opacity-35" />
      <div className="relative flex w-full max-w-md flex-col items-center px-8 text-center">
        <canvas ref={canvasRef} aria-hidden="true" className="h-[240px] w-[240px]" />

        <div className="mt-2 overflow-hidden">
          <h1 className="animate-fade-in font-display text-2xl font-bold tracking-[0.24em] sm:text-3xl">
            JIVITHESH <span className="text-signal">A S</span>
          </h1>
        </div>
        <p className="mono-label mt-2 text-muted-foreground">JIVITHESH.DEV</p>

        <div className="mt-6 h-px w-48 overflow-hidden bg-border">
          <div className="h-full w-full origin-left animate-[marquee_1.7s_ease-out_forwards] bg-signal" />
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="mono-label mt-6 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-muted-foreground transition-colors hover:border-signal/60 hover:text-signal"
        >
          Skip intro (Esc)
        </button>
      </div>
    </div>
  );
}
