import { ParallaxImage } from "@/components/motion/parallax-image";
import { studioStats } from "@/config/site";
import { layoutStyles, textStyles } from "@/constants/styles";
import { aboutPageContent } from "@/data/about";

export function AboutHero() {
  const { hero } = aboutPageContent;

  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24 lg:py-28`}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.7fr)] lg:items-end">
        <div>
          <p className={textStyles.eyebrow}>{hero.eyebrow}</p>
          <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.95] text-zinc-50 sm:text-7xl lg:text-8xl">
            {hero.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300">
            {hero.description}
          </p>
        </div>
        <ParallaxImage
          alt={hero.image.alt}
          containerClassName="relative min-h-[360px] overflow-hidden border border-white/10 bg-zinc-900 sm:min-h-[520px]"
          priority
          sizes="(min-width: 1024px) 38vw, 100vw"
          src={hero.image.src}
        />
      </div>
      <div className="mt-12 grid border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {studioStats.map((stat) => (
          <article className="py-5 sm:px-6 lg:first:pl-0" key={stat.label}>
            <strong className="block font-serif text-4xl font-normal text-zinc-50 sm:text-5xl">
              {stat.value}
            </strong>
            <p className="mt-3 max-w-44 text-sm leading-6 text-zinc-500">
              {stat.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
