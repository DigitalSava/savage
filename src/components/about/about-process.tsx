import { layoutStyles, textStyles } from "@/constants/styles";
import { aboutPageContent } from "@/data/about";

export function AboutProcess() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} ${layoutStyles.sectionGap}`}>
      <div className="border-t border-white/10 pt-10">
        <div className="grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div>
            <p className={textStyles.eyebrow}>Proceso</p>
            <h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight text-zinc-50 sm:text-5xl">
              Un método simple para decisiones complejas.
            </h2>
          </div>
          <ol className="grid gap-6 md:grid-cols-2">
            {aboutPageContent.process.map((step, index) => (
              <li className="border-t border-white/10 pt-5" key={step.title}>
                <p className="text-xs uppercase tracking-[0.22em] text-zinc-600">
                  0{index + 1}
                </p>
                <h3 className="mt-5 text-xl font-medium text-zinc-50">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
