import { useEffect, useRef } from "react";
import { useExperience } from "./ExperienceProvider";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isSignal: boolean;
};

/** Restrained computational node network for the Hero background. */
export function NeuralField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { effectiveMotion } = useExperience();

  useEffect(() => {
    if (effectiveMotion === "reduced") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    let tabVisible = !document.hidden;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: NodePoint[] = [];

    const initNodes = () => {
      const isMobile = width < 768;
      const baseCount = effectiveMotion === "balanced" ? (isMobile ? 20 : 45) : isMobile ? 34 : 78;
      nodes = Array.from({ length: baseCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: i % 9 === 0 ? 2.1 : 1.35,
        isSignal: i % 9 === 0,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const maxDist = 135;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || !tabVisible || width === 0 || height === 0) return;

      const isDark = document.documentElement.classList.contains("dark");
      const baseStroke = isDark ? "255, 255, 255" : "24, 24, 27";
      const signalStroke = "239, 68, 68";

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]!;
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 150) {
            n.x += (dx / dist) * 0.22;
            n.y += (dy / dist) * 0.22;
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > maxDist) continue;

          const nearPointer =
            pointer.active &&
            (Math.hypot(pointer.x - a.x, pointer.y - a.y) < 140 ||
              Math.hypot(pointer.x - b.x, pointer.y - b.y) < 140);

          const alpha = (1 - dist / maxDist) * (nearPointer ? 0.26 : 0.09);
          ctx.strokeStyle =
            a.isSignal || b.isSignal
              ? `rgba(${signalStroke}, ${alpha * 1.15})`
              : `rgba(${baseStroke}, ${alpha})`;
          ctx.lineWidth = nearPointer ? 1 : 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]!;
        ctx.fillStyle = n.isSignal ? `rgba(${signalStroke}, 0.72)` : `rgba(${baseStroke}, 0.28)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [effectiveMotion]);

  if (effectiveMotion === "reduced") return null;

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
