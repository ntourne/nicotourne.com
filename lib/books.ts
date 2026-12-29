import { cacheLife } from "next/cache";
import { profile } from "@/content/profile";

export type Book = { title: string; author: string; url: string };

const shelf = "currently-reading";

/**
 * The books on the Goodreads "currently reading" shelf, refreshed about once a day.
 * Returns an empty list when Goodreads is unavailable, and tries again an hour later.
 */
export async function getCurrentBooks(): Promise<Book[]> {
  "use cache";

  try {
    const books = await fetchBooks();
    cacheLife("days");
    return books;
  } catch (error) {
    console.error("Could not load the books from Goodreads.", error);
    cacheLife("hours");
    return [];
  }
}

/**
 * Goodreads has no API or RSS for shelves, so this reads the widget it offers for
 * personal websites: a script that contains the books as an HTML string.
 */
async function fetchBooks(): Promise<Book[]> {
  const query = new URLSearchParams({
    shelf,
    num_books: "10",
    sort: "date_added",
    order: "d",
    show_title: "1",
    show_author: "1",
    // Without an ID, Goodreads ignores the settings above and reuses old ones.
    widget_id: "1",
  });
  const response = await fetch(
    `https://www.goodreads.com/review/custom_widget/${profile.goodreadsId}.books?${query}`,
    { signal: AbortSignal.timeout(10_000) },
  );
  if (!response.ok) throw new Error(`Goodreads answered ${response.status}.`);

  const html = (await response.text())
    .replaceAll("\\n", "\n")
    .replace(/\\(["'/])/g, "$1");
  if (!html.includes(`?shelf=${shelf}`)) {
    throw new Error("Goodreads answered with something other than the shelf.");
  }

  // Class names end with the widget ID.
  const book =
    /gr_custom_title_\d*">\s*<a[^>]*href="([^"?]+)[^>]*>([^<]+)<\/a>\s*<\/div>\s*<div class="gr_custom_author_\d*">\s*by\s*<a[^>]*>([^<]+)</g;
  const books = Array.from(html.matchAll(book), ([, url, title, author]) => ({
    title: decodeEntities(title),
    author: decodeEntities(author),
    url,
  }));

  const expected = html.split('class="gr_custom_each_container_').length - 1;
  if (books.length !== expected) {
    throw new Error(`Read ${books.length} of ${expected} Goodreads books.`);
  }
  return books;
}

function decodeEntities(text: string): string {
  const named: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
  };
  return text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/&(?:#(\d+)|(\w+));/g, (entity, code?: string, name?: string) =>
      code ? String.fromCodePoint(Number(code)) : (named[name ?? ""] ?? entity),
    );
}
