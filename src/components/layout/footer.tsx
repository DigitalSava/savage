import Link from "next/link";

import { siteConfig } from "@/config/site";
import { layoutStyles, textStyles } from "@/constants/styles";
import { footerLinkGroups } from "@/data/footer";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-12 sm:py-16`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div>
            <p className={textStyles.eyebrow}>Contacto</p>
            <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-zinc-50 sm:text-6xl">
              Construyamos una marca con estrategia y dirección.
            </h2>
            <a
              className="mt-8 inline-flex text-lg text-zinc-300 outline-none transition-colors hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
              href={`mailto:${siteConfig.contact.email}`}
            >
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            {footerLinkGroups.map((group) => (
              <nav aria-label={group.title} key={group.title}>
                <p className="text-xs uppercase tracking-[0.22em] text-zinc-600">
                  {group.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        className="text-sm text-zinc-400 outline-none transition-colors hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                        href={link.href}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.year} {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
