import type { NavLink, NavLinkWithState } from "@/types/navigation";

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getNavLinksWithState(
  links: readonly NavLink[],
  pathname: string,
): NavLinkWithState[] {
  return links.map((link) => ({
    ...link,
    isActive: isActivePath(pathname, link.href),
  }));
}
