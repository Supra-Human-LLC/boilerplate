import type { Article } from "@/types/article";

export const articles: Article[] = [
  {
    id: "next-caching",
    title: "Understanding Next.js Caching",
    summary:
      "A practical overview of route caching, revalidation, and when dynamic rendering is the better choice.",
    category: "Engineering",
    tags: ["nextjs", "performance", "routing"],
    author: "Priya Shah",
    publishedAt: "2026-06-18",
    readingMinutes: 7,
  },
  {
    id: "accessible-search",
    title: "Building Accessible Search Interfaces",
    summary:
      "Patterns for labels, keyboard support, focus management, and announcing result counts without noisy UI.",
    category: "Product",
    tags: ["accessibility", "search", "react"],
    author: "Mateo Diaz",
    publishedAt: "2026-05-09",
    readingMinutes: 6,
  },
  {
    id: "incident-response",
    title: "Incident Response for Frontend Teams",
    summary:
      "How to triage regressions, capture useful browser evidence, and communicate clearly during a release issue.",
    category: "Support",
    tags: ["quality", "monitoring", "release"],
    author: "Nora Wilson",
    publishedAt: "2026-04-27",
    readingMinutes: 5,
  },
  {
    id: "type-safe-cms",
    title: "Type-Safe CMS Integrations",
    summary:
      "Techniques for protecting React applications from malformed CMS content and unsafe API responses.",
    category: "Engineering",
    tags: ["typescript", "cms", "validation"],
    author: "Evan Lee",
    publishedAt: "2026-03-14",
    readingMinutes: 8,
  },
  {
    id: "secure-preview",
    title: "Securing Preview Mode",
    summary:
      "A checklist for preview tokens, draft content access, and avoiding accidental public exposure.",
    category: "Security",
    tags: ["security", "cms", "nextjs"],
    author: "Sam Taylor",
    publishedAt: "2026-02-02",
    readingMinutes: 4,
  },
  {
    id: "search-analytics",
    title: "Using Search Analytics to Improve Content",
    summary:
      "How empty queries, refinements, and clicked results can guide documentation and product content work.",
    category: "Product",
    tags: ["search", "analytics", "content"],
    author: "Leah Kim",
    publishedAt: "2026-01-20",
    readingMinutes: 6,
  },
];

export const categories = [
  "all",
  "Engineering",
  "Product",
  "Support",
  "Security",
] as const;

export const tags = Array.from(
  new Set(articles.flatMap((article) => article.tags)),
).sort();
