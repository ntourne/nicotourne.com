import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url },
    ...articles.map(({ slug, date }) => ({
      url: `${profile.url}/${slug}`,
      lastModified: date,
    })),
  ];
}
