export type NavLink = {
  href: string;
  label: string;
};

export type NavLinkWithState = NavLink & {
  isActive: boolean;
};
