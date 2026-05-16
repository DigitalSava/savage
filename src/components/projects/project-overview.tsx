import { layoutStyles, textStyles } from "@/constants/styles";
import type { Project } from "@/types/project";

export function ProjectOverview({ project }: Readonly<{ project: Project }>) {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24`}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="grid gap-8 sm:grid-cols-2">
          <article>
            <p className={textStyles.eyebrow}>Reto</p>
            <p className="mt-5 text-xl leading-8 text-zinc-300">{project.challenge}</p>
          </article>
          <article>
            <p className={textStyles.eyebrow}>Resultado</p>
            <p className="mt-5 text-xl leading-8 text-zinc-300">{project.result}</p>
          </article>
        </div>
        <div className="space-y-8 border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <ProjectTagList title="Servicios" values={project.services} />
          <ProjectTagList title="Alcance" values={project.scope} />
        </div>
      </div>
    </section>
  );
}

function ProjectTagList({
  title,
  values,
}: Readonly<{ title: string; values: string[] }>) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-zinc-600">{title}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {values.map((value) => (
          <li
            className="rounded-full border border-white/10 px-3 py-2 text-sm text-zinc-300"
            key={value}
          >
            {value}
          </li>
        ))}
      </ul>
    </div>
  );
}

