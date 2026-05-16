import Link from "next/link";

import { layoutStyles } from "@/constants/styles";
import type { ProjectNavigation } from "@/types/project-page";

export function ProjectPager({
  navigation,
}: Readonly<{ navigation: ProjectNavigation }>) {
  return (
    <nav
      aria-label="Navegación entre proyectos"
      className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24`}
    >
      <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
        <ProjectNavigationLink label="Proyecto anterior" title={navigation.previous.title} href={navigation.previous.href} />
        <ProjectNavigationLink label="Proyecto siguiente" title={navigation.next.title} href={navigation.next.href} />
      </div>
    </nav>
  );
}

function ProjectNavigationLink({
  href,
  label,
  title,
}: Readonly<{ href: string; label: string; title: string }>) {
  return (
    <Link
      className="bg-black p-6 outline-none transition-colors hover:bg-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      href={href}
    >
      <span className="text-xs uppercase tracking-[0.22em] text-zinc-600">
        {label}
      </span>
      <span className="mt-4 block font-serif text-3xl text-zinc-50">{title}</span>
    </Link>
  );
}
