import Link from "next/link";

import { ParallaxImage } from "@/components/motion/parallax-image";
import type { ProjectCardProps } from "@/types/project-card";

export function ProjectCard({ layout, project }: Readonly<ProjectCardProps>) {
  return (
    <Link className="group block outline-none" href={project.href}>
      <article>
        <ParallaxImage
          alt={project.coverAlt}
          containerClassName={`relative overflow-hidden bg-zinc-900 ${layout.imageClassName}`}
          imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw"
          src={project.cover}
        />
        <div className="mt-5">
          <h3 className="text-lg font-medium text-zinc-50 sm:text-xl">
            {project.client}
          </h3>
          <p className="mt-1 text-sm text-zinc-500">{project.category}</p>
        </div>
      </article>
    </Link>
  );
}
