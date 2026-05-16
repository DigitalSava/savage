import { layoutStyles, textStyles } from "@/constants/styles";
import { localeDictionaries } from "@/data/i18n";

export function LanguageSummary() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-10`}>
      <div className="grid gap-10 border-y border-white/10 py-10 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div>
          <p className={textStyles.eyebrow}>Idiomas</p>
          <h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight text-zinc-50 sm:text-5xl">
            Preparados para comunicar en español e inglés.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {localeDictionaries.map((dictionary) => (
            <article className="border-t border-white/10 pt-5" key={dictionary.locale}>
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-600">
                {dictionary.name}
              </p>
              <p className="mt-5 text-base leading-7 text-zinc-300">
                {dictionary.studioSummary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
