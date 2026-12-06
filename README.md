# etboggs.com

Personal site. Astro 7 + Tailwind CSS 4, deployed on Netlify.

## Develop

```sh
nvm use        # Node 22
npm install
npm run dev    # http://localhost:4321
npm run build  # type-check + build to dist/
```

## Layout

- `src/components/` homepage sections (Hero, Work, Writing, Header, Footer)
- `src/content/posts/` Markdown posts; frontmatter schema in `src/content.config.ts`
- `src/site.config.ts` site title, description, email
- `src/styles/global.css` Tailwind entry and theme (fonts)
- `public/` static files served as-is

## Writing a post

Add `src/content/posts/my-slug.md`:

```md
---
title: My post
pubDate: 2026-12-04
description: Optional summary (otherwise text before <!-- end --> or the first paragraph)
tags: [engineering]
draft: false
---
```
