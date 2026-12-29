import Image from "next/image";
import { SiteLink } from "@/components/site-link";
import type { Book } from "@/lib/books";

/**
 * A list item with a cover that links to the book. Its details appear below it on hover or keyboard
 * focus. They are only visual: the link already has them in its name.
 */
export function BookCover({ book }: { book: Book }) {
  const [title, ...subtitle] = book.title.split(": ");
  const name = `${book.title}, by ${book.author}${book.readingNow ? ", reading now" : ""}`;

  return (
    <li className="group relative">
      <SiteLink
        href={book.url}
        className="block aspect-2/3 w-24 overflow-hidden rounded-sm bg-line motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-105"
      >
        {book.cover ? (
          <Image
            src={book.cover}
            alt={name}
            width={96}
            height={144}
            className="size-full object-cover"
          />
        ) : (
          <>
            <span className="sr-only">{name}</span>
            <span aria-hidden="true" className="m-2 line-clamp-6 text-xs">
              {book.title}
            </span>
          </>
        )}
      </SiteLink>
      {/* A row has five covers. The last two open to the left, to stay inside the page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-full left-0 z-10 mt-3 hidden w-64 rounded-md border border-line bg-background p-3 text-sm opacity-0 shadow-lg group-hover:visible group-hover:opacity-100 group-has-focus-visible:visible group-has-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-200 sm:block group-nth-[5n+4]:right-0 group-nth-[5n+4]:left-auto group-nth-[5n]:right-0 group-nth-[5n]:left-auto"
      >
        <p className="font-medium">{title}</p>
        {subtitle.length > 0 && (
          <p className="mt-0.5 text-muted">{subtitle.join(": ")}</p>
        )}
        <p className="mt-2 text-muted">
          {book.author}
          {book.readingNow && " · Reading now"}
        </p>
      </div>
    </li>
  );
}
