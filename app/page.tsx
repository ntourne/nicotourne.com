import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { ThemeToggle } from "@/components/theme-toggle";
import Bio from "@/content/bio.mdx";
import { links, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatDate, listArticles } from "@/lib/articles";
import { getCurrentBooks } from "@/lib/books";
import { homeStructuredData } from "@/lib/structured-data";
import avatar from "@/public/avatar.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "text/markdown": "/llms.txt" } },
};

export default async function HomePage() {
  const books = await getCurrentBooks();

  return (
    <>
      <JsonLd data={homeStructuredData()} />
      <header>
        <div className="flex items-center gap-4 sm:gap-5">
          <Image
            src={avatar}
            alt={`Pixel art portrait of ${profile.name}`}
            loading="eager"
            sizes="80px"
            className="size-16 rounded-md sm:size-20"
          />
          <div className="grow">
            <h1 className="font-semibold text-2xl tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-1 text-muted">
              {profile.role} at {profile.company.name}
            </p>
          </div>
          <div className="self-start">
            <ThemeToggle />
          </div>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.url} rel="me" className="text-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main>
        <div className="mt-10 space-y-4 leading-7 [&_a]:text-link">
          <Bio components={{ a: NewTabLink }} />
        </div>

        <Section title="Writing">
          <ul className="space-y-3">
            {listArticles().map((article) => (
              <li
                key={article.title}
                className="flex items-baseline justify-between gap-6"
              >
                {"url" in article ? (
                  <a href={article.url} className="title-link">
                    {article.title}
                    <span aria-hidden="true" className="text-muted">
                      {"\u00a0↗"}
                    </span>
                    <span className="sr-only"> (on X)</span>
                  </a>
                ) : (
                  <Link href={`/${article.slug}`} className="title-link">
                    {article.title}
                  </Link>
                )}
                <time
                  dateTime={article.date}
                  className="shrink-0 text-muted text-sm tabular-nums"
                >
                  {formatDate(article.date, "short")}
                </time>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Projects">
          <ul className="space-y-8">
            {projects.map((project) => (
              <li
                key={project.name}
                className="flex flex-col gap-4 sm:flex-row sm:gap-6"
              >
                <div className="aspect-3/2 shrink-0 overflow-hidden rounded-md sm:w-48">
                  {project.preview}
                </div>
                <div>
                  <h3 className="font-medium">
                    <a href={project.links[0].url} className="title-link">
                      {project.name}
                    </a>
                  </h3>
                  <p className="mt-1.5 text-muted leading-6">
                    {project.description}
                  </p>
                  <p className="mt-2 flex gap-4 text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        aria-label={`${project.name}: ${link.label}`}
                        className="text-link"
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {books.length > 0 && (
          <Section title="Currently reading">
            <ul className="space-y-5">
              {books.map((book) => (
                <li key={book.url} className="flex items-center gap-4 sm:gap-5">
                  <div className="aspect-2/3 w-16 shrink-0 overflow-hidden rounded-sm bg-line">
                    {book.cover && (
                      <Image
                        src={book.cover}
                        alt=""
                        width={64}
                        height={96}
                        className="size-full object-cover"
                      />
                    )}
                  </div>
                  <div>
                    <a href={book.url} className="title-link">
                      {book.title}
                    </a>
                    <p className="mt-1 text-muted text-sm">{book.author}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted text-sm">
              From my{" "}
              <a
                href={`https://www.goodreads.com/user/show/${profile.goodreadsId}`}
                className="text-foreground text-link"
              >
                Goodreads
              </a>
              .
            </p>
          </Section>
        )}
      </main>
    </>
  );
}

function NewTabLink({ href, children }: ComponentProps<"a">) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-5 font-semibold">{title}</h2>
      {children}
    </section>
  );
}
