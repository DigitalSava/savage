"use client";

import { motion, useReducedMotion } from "framer-motion";

const bounceTransition = {
  duration: 1.8,
  ease: "easeInOut" as const,
  repeat: Infinity,
  repeatType: "reverse" as const,
};

export function ScrollIndicator() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-zinc-600">
        Scroll
      </span>
      <motion.span
        animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
        className="inline-block text-zinc-600"
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : bounceTransition
        }
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <path
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </div>
  );
}
