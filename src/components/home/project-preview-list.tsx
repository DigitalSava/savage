"use client";

import { motion, useReducedMotion } from "framer-motion";

import { ProjectCard } from "@/components/home/project-card";
import { layoutStyles } from "@/constants/styles";
import { featuredProjects } from "@/data/projects";
import { getProjectGridLayout } from "@/utils/home";

const ease = [0.25, 0.1, 0.25, 1] as const;

const titleVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

export function ProjectPreviewList() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? false : "hidden";

  return (
    <section
      className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-20 sm:py-28`}
    >
      <motion.h2
        className="mb-16 text-right font-serif text-[clamp(3rem,8vw,9rem)] font-normal leading-[0.92] tracking-[-0.02em] text-zinc-50 sm:mb-24"
        initial={initial}
        variants={titleVariants}
        viewport={{ margin: "-100px", once: true }}
        whileInView="visible"
      >
        Proyectos{" "}
        <span className="block text-zinc-500">Destacados</span>
      </motion.h2>

      <div className="grid gap-x-6 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
        {featuredProjects.map((project, index) => (
          <motion.div
            className={getProjectGridLayout(index).articleClassName}
            initial={initial}
            key={project.slug}
            variants={cardVariants}
            viewport={{ margin: "-80px", once: true }}
            whileInView="visible"
          >
            <ProjectCard
              layout={getProjectGridLayout(index)}
              project={project}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
