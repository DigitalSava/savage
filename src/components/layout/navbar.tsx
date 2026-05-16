"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { siteConfig } from "@/config/site";
import { layoutStyles } from "@/constants/styles";
import { primaryNavigation } from "@/data/navigation";
import { joinClassNames } from "@/utils/class-names";
import { getNavLinksWithState } from "@/utils/navigation";

const baseLinkClass =
  "outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black";

function getNavLinkClass(isActive: boolean): string {
  return joinClassNames(
    baseLinkClass,
    isActive ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-50",
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuLabel = isMenuOpen ? "Cerrar menú" : "Abrir menú";
  const navigationLinks = getNavLinksWithState(primaryNavigation, pathname);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function toggleMenu() {
    setIsMenuOpen((currentValue) => !currentValue);
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} flex min-h-20 items-center justify-between gap-6`}
      >
        <Link
          className={`${baseLinkClass} text-sm font-semibold uppercase tracking-[0.32em] text-zinc-50 hover:text-zinc-300`}
          href="/"
          onClick={closeMenu}
        >
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-8 text-sm sm:flex">
          {navigationLinks.map((item) => (
            <Link
              aria-current={item.isActive ? "page" : undefined}
              className={getNavLinkClass(item.isActive)}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <span className="text-zinc-600" lang="en">
            EN
          </span>
        </div>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={menuLabel}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-4 text-sm text-zinc-50 outline-none transition-colors hover:border-white/40 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:hidden"
          onClick={toggleMenu}
          type="button"
        >
          {isMenuOpen ? "Cerrar" : "Menú"}
        </button>
      </nav>
      {isMenuOpen ? (
        <div
          className={`${layoutStyles.pagePadding} border-t border-white/10 pb-6 sm:hidden`}
          id="mobile-navigation"
        >
          <div className={`${layoutStyles.pageWidth} flex flex-col gap-5 pt-6`}>
            {navigationLinks.map((item) => (
              <Link
                aria-current={item.isActive ? "page" : undefined}
                className={`${getNavLinkClass(item.isActive)} text-2xl`}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
