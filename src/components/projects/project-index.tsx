import { Reveal } from "@/components/motion/reveal";
import { ProjectListCard } from "@/components/projects/project-list-card";
import { layoutStyles, textStyles } from "@/constants/styles";
import { projects } from "@/data/projects";

export function ProjectIndex() {
  return (
    <main className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-20 sm:py-28`}>
      <Reveal>
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className={textStyles.eyebrow}>Proyectos</p>
            <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.95] text-zinc-50 sm:text-7xl">
              Casos editoriales para marcas con sistema.
            </h1>
          </div>
          <p className="text-base leading-7 text-zinc-400">
            Una primera colección de proyectos placeholder, diseñada para ser
            reemplazada por casos reales sin cambiar el modelo visual o técnico.
          </p>
        </section>
      </Reveal>
      <section className="mt-16">
        {projects.map((project, index) => (
          <Reveal delay={index * 0.04} key={project.slug}>
            <ProjectListCard project={project} />
          </Reveal>
        ))}
      </section>
    </main>
  );
}
