import {
  type Article,
  articles,
  type ExternalArticle,
  externalArticles,
} from "@/content/articles";

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

/** Every article, newest first, including those hosted elsewhere. */
export function listArticles(): Array<Article | ExternalArticle> {
  return [...articles, ...externalArticles].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

/** Dates have no time, so they are formatted in UTC to keep the same day everywhere. */
export function formatDate(date: string, style: "short" | "long"): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: style,
    day: style === "long" ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(new Date(date));
}
