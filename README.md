# ap-gautham.github.io

Personal website of Gautham Adamane Pallathadka. Built with [Astro](https://astro.build),
Tailwind and daisyUI; deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`
on every push to `main`.

**See [HOW-TO-UPDATE.pdf](HOW-TO-UPDATE.pdf) for the short guide to editing, previewing and
publishing.** The LaTeX source for that guide is in `docs/`.

## Quick start

```bash
npm install     # once
npm run dev     # http://localhost:4321
npm run build   # check it compiles before pushing
```

## Layout

| Path | What it holds |
| --- | --- |
| `src/pages/` | One file per page; the filename becomes the URL |
| `src/data/publications.ts` | The publication list |
| `src/components/` | Sidebar, header, footer, publication row |
| `src/styles/global.css` | Shared styling |
| `tailwind.config.cjs` | Site colours (the `paper` theme) |
| `public/` | Images, PDFs and anything else served as-is |

Originally based on the [Astrofy](https://github.com/manuelernestog/astrofy) template (MIT).
