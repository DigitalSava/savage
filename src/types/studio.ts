export type AboutHero = {
  eyebrow: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
};

export type StudioPrinciple = {
  title: string;
  description: string;
};

export type StudioProcessStep = {
  title: string;
  description: string;
};

export type StudioClientSignal = {
  title: string;
  detail: string;
};

export type AboutPageContent = {
  hero: AboutHero;
  principles: readonly StudioPrinciple[];
  process: readonly StudioProcessStep[];
  clientSignals: readonly StudioClientSignal[];
};
