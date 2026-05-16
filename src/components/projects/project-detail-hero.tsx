import { ParallaxImage } from "@/components/motion/parallax-image";
import { layoutStyles, textStyles } from "@/constants/styles";
import type { Project } from "@/types/project";

export function ProjectDetailHero({ project }: Readonly<{ project: Project }>) {
  return (
    <>
      <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-20 sm:py-28`}>
        <p className={textStyles.eyebrow}>{project.category}</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <h1 className="max-w-5xl font-serif text-5xl leading-[0.92] text-zinc-50 sm:text-7xl lg:text-8xl">
            {project.title}
          </h1>
          <p className="text-lg leading-8 text-zinc-300">{project.summary}</p>
        </div>
        <div className="mt-12 grid gap-4 text-sm text-zinc-500 sm:grid-cols-2 lg:grid-cols-4">
          <p>Cliente · {project.client}</p>
          <p>Año · {project.year}</p>
          <p>Servicios · {project.services.length}</p>
          <p>Alcance · {project.scope.length} entregables</p>
        </div>
      </section>
      <section>
        <ParallaxImage
          alt={project.coverAlt}
          containerClassName="relative min-h-[420px] overflow-hidden border-y border-white/10 bg-zinc-900 sm:min-h-[620px]"
          priority
          sizes="100vw"
          src={project.cover}
        />
      </section>
    </>
  );
}
