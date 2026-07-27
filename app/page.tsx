import { ResultsList } from "@/components/ResultsList";
import { SearchControls } from "@/components/SearchControls";
import { articles } from "@/data/articles";
import { filterArticles } from "@/lib/filterArticles";
import type { ArticleCategory, ArticleSort } from "@/types/article";

type HomeProps = {
  searchParams: Promise<{
    query?: string;
    category?: ArticleCategory | "all";
    tag?: string;
    sort?: ArticleSort;
  }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const filters = await searchParams;
  const results = filterArticles(articles, filters);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Content Search
        </h1>

        <SearchControls
          query={filters.query}
          category={filters.category}
          tag={filters.tag}
          sort={filters.sort}
        />

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-slate-700" aria-live="polite">
            Showing <strong>{results.length}</strong> of{" "}
            <strong>{articles.length}</strong> articles
          </p>
        </div>

        <div className="mt-4">
          <ResultsList articles={results} />
        </div>
      </div>
    </main>
  );
}
