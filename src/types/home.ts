export type HomeCopy = {
  eyebrow: string;
  heroTitle: string;
  title: string;
  description: string;
  manifestoTitle: string;
  manifesto: string;
  projectEyebrow: string;
  projectTitle: string;
  projectDescription: string;
  languageNote: string;
};

export type HeroActionVariant = "primary" | "secondary";

export type HeroAction = {
  href: string;
  label: string;
  variant: HeroActionVariant;
};

export type ProjectGridLayout = {
  articleClassName: string;
  imageClassName: string;
};
