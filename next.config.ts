import createMDX from "@next/mdx";
import type { NextConfig } from "next";

/** Matches agents and tools that ask for Markdown instead of a web page. */
const wantsMarkdown = {
  type: "header" as const,
  key: "accept",
  value: "(.*)text/markdown(.*)",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Book covers.
    remotePatterns: [
      new URL(
        "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/**",
      ),
    ],
  },
  redirects() {
    return [{ source: "/blog", destination: "/", permanent: true }];
  },
  rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [wantsMarkdown], destination: "/llms.txt" },
        {
          source: "/:slug([a-z0-9-]+)",
          has: [wantsMarkdown],
          destination: "/md/:slug",
        },
        { source: "/:slug([a-z0-9-]+)\\.md", destination: "/md/:slug" },
      ],
    };
  },
};

export default createMDX()(nextConfig);
