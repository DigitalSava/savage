import { BeforeAfterComparison } from "@/components/projects/before-after-comparison";
import { layoutStyles, textStyles } from "@/constants/styles";
import type { Project } from "@/types/project";

export function ProjectComparisons({ project }: Readonly<{ project: Project }>) {
  if (project.comparisons.length === 0) {
    return null;
  }

  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24`}>
      <div className="mb-10">
        <p className={textStyles.eyebrow}>Antes / Después</p>
        <h2 className="mt-5 font-serif text-4xl text-zinc-50 sm:text-6xl">
          Transformación visual.
        </h2>
      </div>
      <div className="space-y-12">
        {project.comparisons.map((comparison) => (
          <BeforeAfterComparison comparison={comparison} key={comparison.title} />
        ))}
      </div>
    </section>
  );
}
