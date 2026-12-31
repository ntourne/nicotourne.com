# nicotourne.com

Personal website of Nicolas Tourne. Built with Next.js, Tailwind CSS and MDX, and hosted on Vercel.

## Run it

```bash
pnpm install
pnpm dev
```

Before pushing, run `pnpm lint`, `pnpm typecheck` and `pnpm build`.

## Add an article

1. Write it in `content/articles/<slug>.mdx`, without the title. Start section headings at `##`.
2. Put its images in `public/articles/<slug>/` and show them with `Figure`:

   ```mdx
   <Figure src="/articles/<slug>/photo.jpg" alt="What it shows" width={1024} height={576}>
     Optional caption
   </Figure>
   ```

3. Add an entry to `articles` in `content/articles/index.ts`. The article is then served at `nicotourne.com/<slug>`, listed on the homepage and added to the sitemap.

List the other places it was published in `alsoPublishedOn`. Articles that live only on another site go in `externalArticles`, in the same file.

## Change other content

- Tagline, role, quote at the end of the homepage, footer text, links and analytics ID: `content/profile.ts`
- Projects: `content/projects.tsx`
- Bio: `content/bio.mdx`
- Photo: `public/avatar.jpg`. Its hover effect uses `public/avatar-pixels.png`, a 72×24 strip with the same photo reduced to 24, 12 and 6 pixels, so change both together. The browser and phone icons, `app/icon.png` and `app/apple-icon.png`, are the head from the same photo.
- Books: move them between the "currently reading" and "read" shelves in Goodreads. The site shows up to five: the ones on the first shelf, then the last ones you finished. It checks both about once a day, and hides the section when Goodreads is unavailable. The profile ID is in `content/profile.ts`.

## For search engines and AI agents

- `/llms.txt` describes the whole site in Markdown. `/<slug>.md` is the Markdown version of an article.
- The normal addresses return Markdown too when a request asks for it with `Accept: text/markdown`.
- Structured data is in `lib/structured-data.ts`, and the Markdown conversion is in `lib/markdown.ts`. A new MDX component needs a conversion there, or the build fails.

All of it is generated from `content/`, so there is nothing to update by hand.

Google Analytics loads only in production on Vercel.
