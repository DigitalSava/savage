export type ProjectComparison = {
  title: string;
  context: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectDetailSection = {
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  summary: string;
  challenge: string;
  result: string;
  services: string[];
  scope: string[];
  href: string;
  cover: string;
  coverAlt: string;
  featured?: boolean;
  gallery: ProjectGalleryItem[];
  content: ProjectDetailSection[];
  comparisons: ProjectComparison[];
};
