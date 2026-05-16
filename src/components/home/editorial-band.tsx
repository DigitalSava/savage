"use client";

import { motion, useReducedMotion } from "framer-motion";

const editorialMessages = [
  "Branding",
  "Identidad visual",
  "Naming",
  "Experiencia de marca",
  "Diseño digital",
  "Contenido estratégico",
];

const marqueeContent = editorialMessages.join(" · ") + " · ";
const marqueeDuration = 35;

export function EditorialBand() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden border-y border-white/10 bg-zinc-950 py-6">
      <div className="flex w-max">
        <motion.p
          animate={shouldReduceMotion ? undefined : { x: "-50%" }}
          className="whitespace-nowrap font-serif text-3xl italic text-zinc-400 sm:text-5xl"
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: marqueeDuration,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "loop",
                }
          }
        >
          {marqueeContent}
          {marqueeContent}
        </motion.p>
      </div>
    </section>
  );
}
