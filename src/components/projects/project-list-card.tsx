import Link from "next/link";

import { ParallaxImage } from "@/components/motion/parallax-image";
import type { Project } from "@/types/project";

export function ProjectListCard({ project }: Readonly<{ project: Project }>) {
  return (
    <Link className="group block outline-none" href={project.href}>
      <article className="grid gap-6 border-t border-white/10 py-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.55fr)] lg:items-end">
        <div>
          <p className="text-sm text-zinc-500">
            {project.category} · {project.year}
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-zinc-50 sm:text-6xl">
            {project.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">
            {project.summary}
          </p>
        </div>
        <ParallaxImage
          alt={project.coverAlt}
          containerClassName="relative aspect-[16/10] overflow-hidden border border-white/10 bg-zinc-900"
          imageClassName="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(min-width: 1024px) 36vw, 100vw"
          src={project.cover}
        />
      </article>
    </Link>
  );
}
