import type { ReactNode } from "react";

export type CubicBezier = [number, number, number, number];

export type MotionChildProps = {
  children: ReactNode;
};

export type RevealProps = MotionChildProps & {
  className?: string;
  delay?: number;
};

export type ParallaxImageProps = {
  alt: string;
  containerClassName: string;
  imageClassName?: string;
  priority?: boolean;
  sizes: string;
  src: string;
};

export type CursorState = "hidden" | "idle" | "active";
