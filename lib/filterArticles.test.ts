import { describe, expect, it } from "vitest";
import { articles } from "@/data/articles";
import { filterArticles } from "@/lib/filterArticles";

describe("filterArticles", () => {
  it("returns every article when no filters are provided", () => {
    expect(filterArticles(articles, {})).toHaveLength(articles.length);
  });

  it("filters articles by title query", () => {
    const results = filterArticles(articles, { query: "caching" });

    expect(results).toHaveLength(1);
    expect(results[0]?.title).toBe("Understanding Next.js Caching");
  });
});
