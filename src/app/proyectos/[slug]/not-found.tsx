import Link from "next/link";

import { layoutStyles, textStyles } from "@/constants/styles";

export default function ProjectNotFound() {
  return (
    <main className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} min-h-[70vh] py-24 sm:py-32`}>
      <p className={textStyles.eyebrow}>Proyecto no encontrado</p>
      <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-[0.95] text-zinc-50 sm:text-7xl">
        Este caso todavía no existe en el sistema.
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
        Puedes volver al listado para explorar los proyectos disponibles.
      </p>
      <Link
        className="mt-10 inline-flex min-h-11 items-center justify-center rounded-full bg-zinc-50 px-5 text-sm font-medium text-black outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        href="/proyectos"
      >
        Ver proyectos
      </Link>
    </main>
  );
}
