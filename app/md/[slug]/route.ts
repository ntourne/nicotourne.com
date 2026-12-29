import { articles } from "@/content/articles";
import { profile } from "@/content/profile";
import { getArticle } from "@/lib/articles";
import { articleMarkdown, markdownResponse } from "@/lib/markdown";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

/** Served at /<slug>.md, and at /<slug> when the request asks for Markdown. */
export async function GET(_: Request, { params }: RouteContext<"/md/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return new Response("Not found\n", { status: 404 });

  return markdownResponse(articleMarkdown(article), {
    // Search engines should rank the web page, not this copy.
    Link: `<${profile.url}/${slug}>; rel="canonical"`,
  });
}
