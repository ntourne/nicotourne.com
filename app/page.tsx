import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { SiteLink } from "@/components/site-link";
import { SocialLink } from "@/components/social-link";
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
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <Image
            src={avatar}
            alt={`Pixel art portrait of ${profile.name}`}
            loading="eager"
            sizes="96px"
            className="size-16 rounded-md sm:size-24"
          />
          {/* Letters start slightly inside their box, more so at larger sizes, and logos don't. The small side margins line up what you see. */}
          <div className="grow">
            <div className="flex items-center justify-between gap-2">
              <h1 className="-ml-[0.4px] font-semibold text-2xl tracking-tight">
                {profile.name}
              </h1>
              <ThemeToggle />
            </div>
            <p className="mt-0.5 text-balance text-muted">{profile.tagline}</p>
            <ul className="mt-2.5 ml-[1.5px] flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
              {links.map((link) => (
                <li key={link.label}>
                  <SocialLink {...link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main>
        <div className="mt-10 space-y-4 leading-7 [&_a]:text-link">
          <Bio />
        </div>

        <Section title="Writing">
          <ul className="space-y-3">
            {listArticles().map((article) => (
              <li
                key={article.title}
                className="flex items-baseline justify-between gap-6"
              >
                {"url" in article ? (
                  <SiteLink href={article.url} className="title-link">
                    {article.title}
                    <span aria-hidden="true" className="text-muted">
                      {"\u00a0↗"}
                    </span>
                    <span className="sr-only"> (on X)</span>
                  </SiteLink>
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

        <Section title="Side projects">
          <ul className="space-y-8">
            {projects.map((project) => (
              <li
                key={project.name}
                className="flex flex-col gap-4 sm:flex-row sm:gap-6"
              >
                <ImageLink
                  href={project.links[0].url}
                  className="aspect-3/2 rounded-md sm:w-48"
                >
                  {project.preview}
                </ImageLink>
                <div>
                  <h3 className="font-medium">
                    <SiteLink
                      href={project.links[0].url}
                      className="title-link"
                    >
                      {project.name}
                    </SiteLink>
                  </h3>
                  <p className="mt-1.5 text-muted leading-6">
                    {project.description}
                  </p>
                  <p className="mt-2 flex gap-4 text-sm">
                    {project.links.map((link) => (
                      <SiteLink
                        key={link.url}
                        href={link.url}
                        className="text-link"
                      >
                        <span className="sr-only">{project.name}: </span>
                        {link.label}
                      </SiteLink>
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
                  <ImageLink
                    href={book.url}
                    className="aspect-2/3 w-16 rounded-sm bg-line"
                  >
                    {book.cover && (
                      <Image
                        src={book.cover}
                        alt=""
                        width={64}
                        height={96}
                        className="size-full object-cover"
                      />
                    )}
                  </ImageLink>
                  <div>
                    <SiteLink href={book.url} className="title-link">
                      {book.title}
                    </SiteLink>
                    <p className="mt-1 text-muted text-sm">{book.author}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted text-sm">
              From my{" "}
              <SiteLink
                href={profile.goodreadsUrl}
                className="text-foreground text-link"
              >
                Goodreads
              </SiteLink>
            </p>
          </Section>
        )}
      </main>
    </>
  );
}

type ImageLinkProps = { href: string; className: string; children: ReactNode };

/** An image that goes to the same place as the title next to it, so keyboards and screen readers skip it. */
function ImageLink({ href, className, children }: ImageLinkProps) {
  return (
    <SiteLink
      href={href}
      aria-hidden="true"
      tabIndex={-1}
      className={`shrink-0 overflow-hidden motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-105 ${className}`}
    >
      {children}
    </SiteLink>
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
