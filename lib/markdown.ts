import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Article } from "@/content/articles";
import { links, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatDate, listArticles } from "@/lib/articles";
import { getBooks } from "@/lib/books";

/** The whole site as one Markdown page, in the llms.txt format (llmstxt.org). */
export async function siteMarkdown(): Promise<string> {
  const writing = listArticles().map((article) =>
    "url" in article
      ? `- [${article.title}](${article.url}): Published on X, ${formatDate(article.date, "long")}.`
      : `- [${article.title}](${profile.url}/${article.slug}.md): ${article.description} ${formatDate(article.date, "long")}.`,
  );
  const work = projects.map(
    (project) =>
      `- [${project.name}](${project.links[0].url}): ${project.description}`,
  );
  const books = (await getBooks()).map(
    (book) =>
      `- [${book.title}](${book.url}), by ${book.author}${book.readingNow ? "" : " (finished)"}`,
  );
  const contact = links.map((link) => `- [${link.label}](${link.url})`);

  return `# ${profile.name}

> ${profile.description}

${readMarkdown("bio.mdx")}

## Writing

${writing.join("\n")}

## Side projects

${work.join("\n")}
${books.length > 0 ? `\n## Reading lately\n\n${books.join("\n")}\n` : ""}
## On my mind

> ${profile.quote.text}

[Posted on X, ${formatDate(profile.quote.date, "long")}](${profile.quote.url})

## Contact

${contact.join("\n")}
`;
}

export function articleMarkdown(article: Article): string {
  const elsewhere = article.alsoPublishedOn.map(
    (place) => `- [${place.label}](${place.url})`,
  );

  return `---
title: ${JSON.stringify(article.title)}
description: ${JSON.stringify(article.description)}
author: ${JSON.stringify(profile.name)}
date: ${article.date}
url: ${profile.url}/${article.slug}
---

# ${article.title}

${readMarkdown(`articles/${article.slug}.mdx`)}
${elsewhere.length > 0 ? `\n## Also published on\n\n${elsewhere.join("\n")}\n` : ""}`;
}

/** Vary tells caches that the same address can also return a web page. */
export function markdownResponse(body: string, headers?: HeadersInit) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      ...headers,
    },
  });
}

/** Reads a file from content/ and turns our MDX into Markdown that works anywhere. */
function readMarkdown(file: string): string {
  const markdown = readFileSync(join(process.cwd(), "content", file), "utf8")
    .replace(
      /<Figure\s([\s\S]*?)(?:\/>|>\s*([\s\S]*?)\s*<\/Figure>)/g,
      (_, attributes: string, caption?: string) => {
        const src = attributes.match(/src="([^"]*)"/)?.[1];
        const alt = attributes.match(/alt=(["'])([\s\S]*?)\1/)?.[2];
        return `![${alt}](${src})${caption ? `\n\n${caption}` : ""}`;
      },
    )
    .replace(/\]\(\//g, `](${profile.url}/`)
    .trim();

  if (/^\s*<\/?[A-Z]/m.test(markdown)) {
    throw new Error(
      `${file} uses a component that lib/markdown.ts cannot convert to Markdown.`,
    );
  }
  return markdown;
}
