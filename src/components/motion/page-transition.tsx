"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

import { motionDurations, motionEasings } from "@/constants/motion";
import type { MotionChildProps } from "@/types/motion";

export function PageTransition({ children }: Readonly<MotionChildProps>) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        exit={{ filter: "blur(8px)", opacity: 0, y: 10 }}
        initial={{ filter: "blur(8px)", opacity: 0, y: 14 }}
        key={pathname}
        transition={{
          duration: motionDurations.page,
          ease: motionEasings.soft,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
