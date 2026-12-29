import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MOTION_STORAGE_KEY, type MotionMode } from "@/lib/motion-config";

export type ActiveOverlay = "none" | "command-palette" | "jaron" | "dev-mode";

type ExperienceContextValue = {
  motionMode: MotionMode;
  effectiveMotion: MotionMode;
  prefersReducedMotion: boolean;
  setMotionMode: (mode: MotionMode) => void;
  cycleMotionMode: () => void;
  activeOverlay: ActiveOverlay;
  setActiveOverlay: (overlay: ActiveOverlay) => void;
  openCommandPalette: () => void;
  openJaron: () => void;
  openDevMode: () => void;
  closeOverlays: () => void;
  introDone: boolean;
  setIntroDone: (done: boolean) => void;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [motionMode, setMotionModeState] = useState<MotionMode>("full");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>("none");
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    try {
      const saved = window.localStorage.getItem(MOTION_STORAGE_KEY);
      if (saved === "full" || saved === "balanced" || saved === "reduced") {
        setMotionModeState(saved);
      }
    } catch {
      // ignore storage errors
    }

    return () => mq.removeEventListener("change", onChange);
  }, []);

  const effectiveMotion: MotionMode = prefersReducedMotion ? "reduced" : motionMode;

  useEffect(() => {
    document.documentElement.dataset["motion"] = effectiveMotion;
  }, [effectiveMotion]);

  const setMotionMode = useCallback((mode: MotionMode) => {
    setMotionModeState(mode);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
  }, []);

  const cycleMotionMode = useCallback(() => {
    setMotionModeState((prev) => {
      const next: MotionMode =
        prev === "full" ? "balanced" : prev === "balanced" ? "reduced" : "full";
      try {
        window.localStorage.setItem(MOTION_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const openCommandPalette = useCallback(() => setActiveOverlay("command-palette"), []);
  const openJaron = useCallback(() => setActiveOverlay("jaron"), []);
  const openDevMode = useCallback(() => setActiveOverlay("dev-mode"), []);
  const closeOverlays = useCallback(() => setActiveOverlay("none"), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setActiveOverlay((prev) => (prev === "command-palette" ? "none" : "command-palette"));
        return;
      }

      if (!isInput && e.altKey && e.shiftKey && e.code === "KeyD") {
        e.preventDefault();
        setActiveOverlay((prev) => (prev === "dev-mode" ? "none" : "dev-mode"));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      motionMode,
      effectiveMotion,
      prefersReducedMotion,
      setMotionMode,
      cycleMotionMode,
      activeOverlay,
      setActiveOverlay,
      openCommandPalette,
      openJaron,
      openDevMode,
      closeOverlays,
      introDone,
      setIntroDone,
    }),
    [
      motionMode,
      effectiveMotion,
      prefersReducedMotion,
      setMotionMode,
      cycleMotionMode,
      activeOverlay,
      openCommandPalette,
      openJaron,
      openDevMode,
      closeOverlays,
      introDone,
    ],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
