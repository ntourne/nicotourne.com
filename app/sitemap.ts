import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { profile } from "@/content/profile";
import { listArticles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url, lastModified: listArticles()[0].date },
    ...articles.map(({ slug, date }) => ({
      url: `${profile.url}/${slug}`,
      lastModified: date,
    })),
  ];
}
