import type { Article, ArticleFilters } from "@/types/article";

export function filterArticles(
  articles: Article[],
  filters: ArticleFilters,
): Article[] {
  const normalizedQuery = filters.query?.trim().toLowerCase();

  return articles.filter((article) => {
    if (!normalizedQuery) {
      return true;
    }

    // Candidate task: expand matching to summary and tags.
    return article.title.toLowerCase().includes(normalizedQuery);
  });
}
