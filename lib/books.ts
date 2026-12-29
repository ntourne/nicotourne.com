import { cacheLife } from "next/cache";
import { profile } from "@/content/profile";

export type Book = {
  title: string;
  author: string;
  url: string;
  /** Missing when Goodreads has no cover for the book. */
  cover?: string;
  /** False for books already finished. */
  readingNow: boolean;
};

const maxBooks = 5;

/**
 * Goodreads keeps the settings of the first request made with a widget ID and ignores
 * later ones. Every shelf needs its own ID, and changing a setting needs a new one.
 */
const shelves = {
  "currently-reading": { sort: "date_added", widgetId: "7301" },
  read: { sort: "date_read", widgetId: "7302" },
};

type Shelf = keyof typeof shelves;

/** The books being read now, then the last ones finished, up to five in total. */
export async function getBooks(): Promise<Book[]> {
  const [current, finished] = await Promise.all([
    getShelf("currently-reading"),
    getShelf("read"),
  ]);
  // The shelves refresh separately, so a book that just moved can be on both.
  const isCurrent = new Set(current.map((book) => book.url));

  return [
    ...current,
    ...finished.filter((book) => !isCurrent.has(book.url)),
  ].slice(0, maxBooks);
}

/**
 * The latest books on a Goodreads shelf, refreshed about once a day.
 * Returns an empty list when Goodreads is unavailable, and tries again an hour later.
 */
async function getShelf(shelf: Shelf): Promise<Book[]> {
  "use cache";

  try {
    const books = await fetchBooks(shelf);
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
async function fetchBooks(shelf: Shelf): Promise<Book[]> {
  const { sort, widgetId } = shelves[shelf];
  const query = new URLSearchParams({
    shelf,
    sort,
    num_books: String(maxBooks),
    widget_id: widgetId,
    order: "d",
    show_title: "1",
    show_author: "1",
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

  return html
    .split('class="gr_custom_each_container_')
    .slice(1)
    .map((book) => ({
      ...parseBook(book),
      readingNow: shelf === "currently-reading",
    }));
}

function parseBook(html: string): Omit<Book, "readingNow"> {
  // Class names end with the widget ID.
  const book = html.match(
    /gr_custom_title_\d*">\s*<a[^>]*href="([^"?]+)[^>]*>([^<]+)<\/a>\s*<\/div>\s*<div class="gr_custom_author_\d*">\s*by\s*<a[^>]*>([^<]+)</,
  );
  if (!book) throw new Error("Could not read a book in the Goodreads answer.");

  // Only addresses allowed in next.config.ts. Any other would break the page.
  const cover = html.match(
    /src="(https:\/\/i\.gr-assets\.com\/images\/S\/compressed\.photo\.goodreads\.com\/books\/\w+\/\d+)\._S[XY]\d+_\.jpg"/,
  );
  // The widget only links to reviews. Images, even the "no cover" one, are named
  // after the book's ID.
  const bookId = html.match(/\/(\d+)\._S[XY]\d+_\.jpg"/)?.[1];
  const [, reviewUrl, title, author] = book;
  return {
    title: decodeEntities(title),
    author: decodeEntities(author),
    url: bookId ? `https://www.goodreads.com/book/show/${bookId}` : reviewUrl,
    // The widget links a thumbnail. This is the same cover, 475 pixels high.
    cover: cover ? `${cover[1]}._SY475_.jpg` : undefined,
  };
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
