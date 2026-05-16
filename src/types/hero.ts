import type { Variants } from "framer-motion";

export type HeroMotionConfig = {
  initial: Variants["hidden"] | false;
  animate: string;
  variants: Variants;
};

export type ScrollIndicatorProps = {
  shouldReduceMotion: boolean | null;
};
