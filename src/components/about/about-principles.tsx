import { layoutStyles, textStyles } from "@/constants/styles";
import { aboutPageContent } from "@/data/about";

export function AboutPrinciples() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} ${layoutStyles.sectionGap}`}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(420px,0.7fr)]">
        <div>
          <p className={textStyles.eyebrow}>Filosofía</p>
          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-zinc-50 sm:text-6xl">
            Diseñar una marca es darle comportamiento, no solo forma.
          </h2>
        </div>
        <div className="space-y-8">
          {aboutPageContent.principles.map((principle) => (
            <article className="border-t border-white/10 pt-6" key={principle.title}>
              <h3 className="text-xl font-medium text-zinc-50">
                {principle.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-zinc-400">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
