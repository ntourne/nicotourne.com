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

- Role, links and analytics ID: `content/profile.ts`
- Projects: `content/projects.tsx`
- Bio: `app/page.tsx`

Google Analytics loads only in production on Vercel.
