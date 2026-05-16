import { ParallaxImage } from "@/components/motion/parallax-image";
import { layoutStyles, textStyles } from "@/constants/styles";
import type { Project } from "@/types/project";

export function ProjectGallery({ project }: Readonly<{ project: Project }>) {
  return (
    <section className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24`}>
      <div className="mb-10">
        <p className={textStyles.eyebrow}>Material gráfico</p>
        <h2 className="mt-5 font-serif text-4xl text-zinc-50 sm:text-6xl">
          Sistema visual aplicado.
        </h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        {project.gallery.map((item, index) => (
          <figure
            className={index === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            key={item.src}
          >
            <ParallaxImage
              alt={item.alt}
              containerClassName="relative aspect-[16/10] overflow-hidden border border-white/10 bg-zinc-900"
              sizes="(min-width: 1024px) 58vw, 100vw"
              src={item.src}
            />
            <figcaption className="mt-4 text-sm text-zinc-500">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
