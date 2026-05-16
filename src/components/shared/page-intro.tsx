import { layoutStyles, textStyles } from "@/constants/styles";
import type { PageIntroContent } from "@/types/page-intro";

export function PageIntro({ content }: Readonly<{ content: PageIntroContent }>) {
  return (
    <main className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} min-h-[70vh] py-24 sm:py-32`}>
      <p className={textStyles.eyebrow}>{content.eyebrow}</p>
      <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.98] text-zinc-50 sm:text-7xl">
        {content.title}
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
        {content.description}
      </p>
    </main>
  );
}

