import { layoutStyles } from "@/constants/styles";
import type { Project } from "@/types/project";

export function ProjectNarrative({ project }: Readonly<{ project: Project }>) {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} pb-16 sm:pb-24`}>
      <div className="grid gap-8 border-y border-white/10 py-12 lg:grid-cols-2">
        {project.content.map((section) => (
          <article key={section.title}>
            <h2 className="font-serif text-4xl text-zinc-50">{section.title}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              {section.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

