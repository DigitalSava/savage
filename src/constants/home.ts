import type { HeroActionVariant, ProjectGridLayout } from "@/types/home";

export const projectGridLayouts = [
  {
    articleClassName: "lg:col-span-8",
    imageClassName: "aspect-[16/10] lg:aspect-[16/9]",
  },
  {
    articleClassName: "lg:col-span-4 lg:pt-24",
    imageClassName: "aspect-[4/5]",
  },
  {
    articleClassName: "lg:col-span-5",
    imageClassName: "aspect-[4/5]",
  },
  {
    articleClassName: "lg:col-span-7 lg:pt-20",
    imageClassName: "aspect-[16/10]",
  },
  {
    articleClassName: "lg:col-span-6",
    imageClassName: "aspect-[5/6]",
  },
  {
    articleClassName: "lg:col-span-6 lg:pt-32",
    imageClassName: "aspect-[5/6]",
  },
] satisfies ProjectGridLayout[];

export const heroImage = {
  src: "/projects/savage-hero.svg",
  alt: "Composición visual editorial de Savage con piezas de identidad de marca.",
};

export const heroActionClassNames = {
  primary:
    "inline-flex min-h-11 items-center justify-center rounded-full bg-zinc-50 px-5 text-sm font-medium text-black outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black",
  secondary:
    "inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 text-sm font-medium text-zinc-50 outline-none transition-colors hover:border-white/45 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black",
} satisfies Record<HeroActionVariant, string>;
