export type Source = {
  title: string;
  url: string;
};

export type ArticleFrontmatter = {
  title: string;
  slug: string;
  genus: string;
  period: string;
  years: string;
  location: string[];
  discovered_by: string;
  image: string;
  summary: string;
  sources: Source[];
  license: string;
};

export type ArticleMeta = ArticleFrontmatter & { readingTime: string };
