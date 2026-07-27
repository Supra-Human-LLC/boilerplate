import type { Article } from "@/types/article";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <span className="rounded-full bg-cyan-50 px-2.5 py-1 font-medium text-cyan-800">
          {article.category}
        </span>
        <span>{article.readingMinutes} min read</span>
        <span aria-hidden="true">/</span>
        <time dateTime={article.publishedAt}>
          {new Intl.DateTimeFormat("en", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }).format(new Date(article.publishedAt))}
        </time>
      </div>

      <h2 className="mt-3 text-xl font-semibold text-slate-950">
        {article.title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-700">{article.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Article tags">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
