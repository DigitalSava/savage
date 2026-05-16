import { layoutStyles, textStyles } from "@/constants/styles";
import { aboutPageContent } from "@/data/about";

export function AboutSignals() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-10`}>
      <div className="grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div>
          <p className={textStyles.eyebrow}>Confianza</p>
          <h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight text-zinc-50 sm:text-5xl">
            Relaciones que se sostienen por criterio.
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {aboutPageContent.clientSignals.map((signal) => (
            <article className="bg-black p-6" key={signal.title}>
              <h3 className="text-xl font-medium text-zinc-50">{signal.title}</h3>
              <p className="mt-5 text-sm leading-6 text-zinc-400">
                {signal.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
