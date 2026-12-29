import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { JsonLd } from "@/components/json-ld";
import { SiteLink } from "@/components/site-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { articles } from "@/content/articles";
import { profile } from "@/content/profile";
import { formatDate, getArticle } from "@/lib/articles";
import { articleStructuredData } from "@/lib/structured-data";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/${slug}`,
      types: { "text/markdown": `/${slug}.md` },
    },
    openGraph: {
      type: "article",
      title: article.title,
      siteName: profile.name,
      locale: "en_US",
      publishedTime: article.date,
      authors: profile.url,
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const { Content, alsoPublishedOn } = article;

  return (
    <>
      <JsonLd data={articleStructuredData(article)} />
      <header className="flex items-center justify-between gap-6">
        <Link href="/" className="text-link">
          {profile.name}
        </Link>
        <ThemeToggle />
      </header>

      <main className="mt-16">
        <article>
          <h1 className="text-balance font-semibold text-3xl leading-tight tracking-tight">
            {article.title}
          </h1>
          <time
            dateTime={article.date}
            className="mt-3 block text-muted tabular-nums"
          >
            {formatDate(article.date, "long")}
          </time>
          <div className="article mt-10">
            <Content />
          </div>
          {alsoPublishedOn.length > 0 && (
            <p className="mt-16 border-line border-t pt-6 text-muted">
              Also published on{" "}
              {alsoPublishedOn.map((place, index) => (
                <Fragment key={place.url}>
                  {index > 0 &&
                    (index === alsoPublishedOn.length - 1 ? " and " : ", ")}
                  <SiteLink
                    href={place.url}
                    className="text-foreground text-link"
                  >
                    {place.label}
                  </SiteLink>
                </Fragment>
              ))}
              .
            </p>
          )}
        </article>
      </main>
    </>
  );
}
