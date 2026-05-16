import { studioStats } from "@/config/site";
import { layoutStyles } from "@/constants/styles";

export function StatsStrip() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding}`}>
      <div className="grid border-y border-white/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {studioStats.map((stat) => (
          <article className="py-5 sm:px-6 lg:first:pl-0" key={stat.label}>
            <strong className="block font-serif text-5xl font-normal text-zinc-50">
              {stat.value}
            </strong>
            <p className="mt-3 max-w-40 text-sm leading-6 text-zinc-500">
              {stat.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
