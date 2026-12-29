import { notFound } from "next/navigation";
import { articles } from "@/content/articles";
import { profile } from "@/content/profile";
import { getArticle } from "@/lib/articles";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = `Article by ${profile.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return shareImage({ title: article.title, note: profile.name });
}
