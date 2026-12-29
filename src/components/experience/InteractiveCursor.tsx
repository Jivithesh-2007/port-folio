import { useEffect, useRef, useState } from "react";
import { useExperience } from "./ExperienceProvider";

/** Refined secondary ring cursor for desktop fine pointers in full motion mode. */
export function InteractiveCursor() {
  const { effectiveMotion } = useExperience();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<"default" | "interactive" | "hidden">("hidden");

  useEffect(() => {
    if (effectiveMotion !== "full") {
      setMode("hidden");
      return;
    }

    const isFine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!isFine) return;

    let raf = 0;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let visible = false;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        current.x = e.clientX;
        current.y = e.clientY;
        visible = true;
      }

      const el = e.target as HTMLElement | null;
      if (!el) return;

      if (el.closest("input, textarea, select, [contenteditable='true']")) {
        setMode("hidden");
        setLabel(null);
        return;
      }

      const sel = window.getSelection();
      if (sel && sel.toString().length > 0) {
        setMode("hidden");
        setLabel(null);
        return;
      }

      const cursorEl = el.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        const tag = cursorEl.dataset["cursor"];
        setMode("interactive");
        setLabel(tag ? tag.toUpperCase() : null);
        return;
      }

      if (el.closest("a, button, [role='button']")) {
        setMode("interactive");
        setLabel(null);
        return;
      }

      setMode("default");
      setLabel(null);
    };

    const onLeave = () => {
      setMode("hidden");
      setLabel(null);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!ringRef.current) return;
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;
      ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [effectiveMotion]);

  if (effectiveMotion !== "full" || mode === "hidden") return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? "h-12 w-12 border-signal bg-signal/15 backdrop-blur-sm"
            : mode === "interactive"
              ? "h-9 w-9 border-signal/70 bg-signal/5"
              : "h-6 w-6 border-signal/45"
        }`}
      >
        {label ? (
          <span className="font-mono text-[0.52rem] font-semibold tracking-[0.14em] text-signal">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
