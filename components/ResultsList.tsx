import { ArticleCard } from "@/components/ArticleCard";
import type { Article } from "@/types/article";

type ResultsListProps = {
  articles: Article[];
};

export function ResultsList({ articles }: ResultsListProps) {
  if (articles.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
        No articles found. Try a different search term or filter.
      </p>
    );
  }

  return (
    <div className="grid gap-4" aria-label="Search results">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
