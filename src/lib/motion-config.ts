export type MotionMode = "full" | "balanced" | "reduced";

export const MOTION_TIMINGS = {
  micro: 160,
  buttonHover: 240,
  cardTransition: 400,
  sectionEntrance: 650,
  cinematic: 900,
  stagger: 65,
} as const;

export const MOTION_EASING = {
  expoOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  standard: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

export const MOTION_STORAGE_KEY = "jivithesh-motion-mode";
