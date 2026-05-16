import { services } from "@/config/site";
import { layoutStyles, textStyles } from "@/constants/styles";

export function AboutServices() {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-10`}>
      <div className="grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div>
          <p className={textStyles.eyebrow}>Capacidades</p>
          <h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight text-zinc-50 sm:text-5xl">
            De la estrategia al sistema visible.
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
          {services.map((service) => (
            <article className="bg-black p-6" key={service.title}>
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-600">
                {service.area}
              </p>
              <h3 className="mt-6 text-lg font-medium text-zinc-50">
                {service.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
