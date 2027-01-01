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

## Links and the base path

The site is served from `/dev/`, so wrap internal links and `public/` files in `withBase()`:

```astro
---
import { withBase } from "@/lib/utils"
---

<a href={withBase("/about")}>About</a>
```

Images imported from `src/assets/` get the right path automatically.

## Deployment

Pushing to `main` builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

## Adding components

```bash
bunx shadcn@latest add button
```
