"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  motionDurations,
  motionEasings,
  revealViewport,
} from "@/constants/motion";
import type { RevealProps } from "@/types/motion";

export function Reveal({
  children,
  className,
  delay = 0,
}: Readonly<RevealProps>) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      transition={{
        delay,
        duration: motionDurations.reveal,
        ease: motionEasings.editorial,
      }}
      viewport={revealViewport}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
