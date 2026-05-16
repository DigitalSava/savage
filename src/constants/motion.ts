import type { CubicBezier } from "@/types/motion";

export const motionDurations = {
  cursor: 0.18,
  heroContent: 0.92,
  heroImage: 1.2,
  page: 0.42,
  reveal: 0.7,
};

export const motionEasings = {
  editorial: [0.16, 1, 0.3, 1],
  soft: [0.4, 0, 0.2, 1],
} satisfies Record<string, CubicBezier>;

export const revealViewport = {
  amount: 0.18,
  margin: "0px 0px -12% 0px",
  once: true,
};

export const heroWordStagger = {
  delayBase: 0.3,
  delayIncrement: 0.12,
  duration: 1.0,
  yOffset: 60,
};

export const heroFadeUpDelays = {
  eyebrow: 0.15,
  subtitle: 0.65,
  actions: 0.85,
  bottom: 1.05,
};

export const interactiveCursorSelector =
  "a, button, input, textarea, select, [role='button'], [data-cursor-target='true']";
