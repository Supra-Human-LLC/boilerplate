export type ArticleCategory =
  | "Engineering"
  | "Product"
  | "Support"
  | "Security";

export type Article = {
  id: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  tags: string[];
  author: string;
  publishedAt: string;
  readingMinutes: number;
};

export type ArticleSort = "newest" | "oldest" | "title";

export type ArticleFilters = {
  query?: string;
  category?: ArticleCategory | "all";
  tag?: string;
  sort?: ArticleSort;
};
