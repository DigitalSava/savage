"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { heroActionClassNames } from "@/constants/home";
import {
  heroFadeUpDelays,
  heroWordStagger,
  motionDurations,
  motionEasings,
} from "@/constants/motion";
import { homeCopy, homeHeroActions } from "@/data/home";

const heroWords = homeCopy.heroTitle.split(" ");

const wordVariants = {
  hidden: { opacity: 0, y: heroWordStagger.yOffset, filter: "blur(6px)" },
  visible: (i: number) => ({
    filter: "blur(0px)",
    opacity: 1,
    y: 0,
    transition: {
      delay: heroWordStagger.delayBase + i * heroWordStagger.delayIncrement,
      duration: heroWordStagger.duration,
      ease: motionEasings.editorial,
    },
  }),
};

const fadeUp = {
  hidden: { filter: "blur(6px)", opacity: 0, y: 28 },
  visible: (delay: number) => ({
    filter: "blur(0px)",
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: motionDurations.heroContent,
      ease: motionEasings.editorial,
    },
  }),
};

export function HeroKineticStage() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? false : "hidden";

  return (
    <section className="relative flex h-svh flex-col items-center justify-center overflow-hidden bg-black">
      {/* Content — centered */}
      <div className="relative z-10 flex flex-col items-center px-5">
        <motion.p
          animate="visible"
          className="mb-8 text-xs font-medium uppercase tracking-[0.32em] text-zinc-500"
          custom={heroFadeUpDelays.eyebrow}
          initial={initial}
          variants={fadeUp}
        >
          {homeCopy.eyebrow}
        </motion.p>

        <h1 className="flex flex-wrap justify-center gap-x-[0.22em] text-center font-serif text-[clamp(3.2rem,10vw,12rem)] font-normal leading-[0.88] tracking-[-0.02em] text-zinc-50">
          {heroWords.map((word, i) => (
            <motion.span
              animate="visible"
              className="inline-block"
              custom={i}
              initial={initial}
              key={`${word}-${i}`}
              variants={wordVariants}
            >
              {word}
              {i < heroWords.length - 1 ? <span className="sr-only">{" "}</span> : null}
            </motion.span>
          ))}
        </h1>

        <motion.p
          animate="visible"
          className="mt-8 max-w-xl text-center text-lg leading-relaxed text-zinc-500 sm:text-xl"
          custom={heroFadeUpDelays.subtitle}
          initial={initial}
          variants={fadeUp}
        >
          {homeCopy.title}
        </motion.p>

        <motion.div
          animate="visible"
          className="mt-10 flex flex-wrap justify-center gap-3"
          custom={heroFadeUpDelays.actions}
          initial={initial}
          variants={fadeUp}
        >
          {homeHeroActions.map((action) => (
            <Link
              className={heroActionClassNames[action.variant]}
              href={action.href}
              key={action.href}
            >
              {action.label}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
