import { layoutStyles, textStyles } from "@/constants/styles";
import { homeCopy } from "@/data/home";

export function ManifestoSection() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24`}>
      <div className="grid gap-10 border-y border-white/10 py-12 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div>
          <p className={textStyles.eyebrow}>Manifiesto</p>
          <h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight text-zinc-50 sm:text-5xl">
            {homeCopy.manifestoTitle}
          </h2>
        </div>
        <p className="max-w-4xl text-2xl leading-snug text-zinc-300 sm:text-3xl lg:text-4xl">
          {homeCopy.manifesto}
        </p>
      </div>
    </section>
  );
}

