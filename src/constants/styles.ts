import type { StyleTokenMap } from "@/types/style";

export const layoutStyles = {
  pagePadding: "px-5 sm:px-8 lg:px-12",
  pageWidth: "mx-auto w-full max-w-[1440px]",
  sectionGap: "py-16 sm:py-20 lg:py-24",
} satisfies StyleTokenMap;

export const surfaceStyles = {
  border: "border border-white/10",
  elevated: "bg-zinc-950 text-zinc-50",
  muted: "bg-zinc-900/70",
} satisfies StyleTokenMap;

export const textStyles = {
  eyebrow: "text-xs font-medium uppercase tracking-[0.24em] text-zinc-500",
  muted: "text-zinc-400",
  serifTitle: "font-serif text-5xl leading-[0.95] text-zinc-50 sm:text-7xl lg:text-8xl",
} satisfies StyleTokenMap;

