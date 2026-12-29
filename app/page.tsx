import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { links, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatDate, listArticles } from "@/lib/articles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <header className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-semibold text-2xl tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-1 text-muted">
            {profile.role} at {profile.company.name}
          </p>
        </div>
        <div className="mt-1.5">
          <ThemeToggle />
        </div>
      </header>

      <main>
        <div className="mt-10 space-y-4 leading-7">
          <p>
            I build web products, mostly in crypto and finance. I’m currently a{" "}
            {profile.role} at{" "}
            <a href={profile.company.url} className="text-link">
              {profile.company.name}
            </a>
            , which puts collateral and credit to work onchain and off,
            privately and around the clock.
          </p>
          <p>
            Before that I led Web3 products at{" "}
            <a href="https://www.tally.xyz" className="text-link">
              Tally
            </a>
            , including governance, airdrops and token sales, working with teams
            such as Arbitrum, Uniswap and ZKsync. I also co-founded{" "}
            <a href="https://beerealit.com" className="text-link">
              BeeReal
            </a>
            , a digital agency, where I was CTO. I have an MBA from UNICEN,
            teach at university and live in Argentina.
          </p>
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
      </main>

      <footer className="mt-16 border-line border-t pt-6">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.url} rel="me" className="text-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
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
