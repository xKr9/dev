# Personal website

Astro, React, TypeScript, Tailwind and shadcn/ui. Live at https://xkr9.github.io/dev/.

Details for the redesign (bio, experience, projects) are in [SITE_CONTENT.md](SITE_CONTENT.md).

## Development

```bash
bun install
bun run dev        # http://localhost:4321/dev/
bun run build
bun run preview
bun run typecheck
bun run lint
```

## Editing the content

- [src/config/content.ts](src/config/content.ts): every word on the home page. Anything in `[brackets]` is a placeholder.
- [src/config/projects.ts](src/config/projects.ts): one entry per book on the shelf.
- [src/components/shelf/useBookTransition.ts](src/components/shelf/useBookTransition.ts): the open and close animation for a book, using [Motion](https://motion.dev).

## Design

- Colours, fonts and shadcn tokens are in [src/styles/global.css](src/styles/global.css). Scene and bookshelf styles are in [src/styles/pixel.css](src/styles/pixel.css).
- The artwork is in `src/assets/pixel/`, and its moving parts are drawn by [src/lib/scenes.ts](src/lib/scenes.ts).
- On cream backgrounds add the `paper` class, which switches focus rings to a colour that shows up.

## Links and the base path

The site is served from `/dev/`, so wrap internal links and `public/` files in `withBase()`:

```astro
---
import { withBase } from "@/lib/utils"
---

<a href={withBase("/#about")}>About</a>
```

Images imported from `src/assets/` get the right path automatically.

## Deployment

Pushing to `main` builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

## Adding components

```bash
bunx shadcn@latest add button
```
