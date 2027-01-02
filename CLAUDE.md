# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager and runtime are **bun**; Node is not needed (`bunx --bun` in the scripts makes Astro run on bun). On NixOS, enter `nix-shell` first so that sharp finds libstdc++.

| Command | Purpose |
| --- | --- |
| `bun install` | Install dependencies |
| `bun dev` | Run dev server at `localhost:4321` |
| `bun run build` | Static build to `./dist/` (requires Contentful env vars) |
| `bun preview` | Preview the production build locally |
| `bun astro check` | Type-check Astro + TypeScript (no separate lint/test setup) |

There is no test suite, linter, or formatter configured.

## Environment

Build/runtime requires three Contentful variables, copied from `.env.template` to `.env`:

```
CONTENTFUL_SPACE
CONTENTFUL_ACCESSTOKEN
CONTENTFUL_ENVIROMENT    # NOTE: misspelled "ENVIROMENT" on purpose — matches the
                         # GitHub Actions secret name and every read site in code.
                         # Do not "fix" the spelling without updating all call sites
                         # and the repo's GHA secret.
```

Without these, `bun run build` and `bun dev` will fail when rendering any page that calls Contentful.

## Architecture

Astro 5 **static site** (no SSR adapter) deployed to GitHub Pages.

### Content pipeline — Contentful, not Astro content collections

This is the most important thing to know: blog posts are **not** local Markdown files. They come from Contentful at build time.

- `src/pages/index.astro`, `src/pages/blog/index.astro`, and `src/pages/blog/[...slug].astro` each instantiate a `contentful.createClient(...)` inline in the frontmatter and call `client.getEntries()`. There is no shared client module.
- `src/pages/blog/[...slug].astro` is the dynamic blog post route. `getStaticPaths()` pulls every Contentful entry and uses `post.sys.id` as the slug, so blog URLs are `/blog/<contentful-entry-id>/`.
- Post body lives in the Contentful field `markdown` (with `content` as a legacy fallback). It is rendered to HTML with `marked` and injected via `set:html`. Per the recent commit (`236db9b Switch from Contentful rich text to markdown rendering`), the rich-text renderer was replaced — prefer the `markdown` field for new work.
- `src/components/BlogCard.astro` expects the Contentful entry shape (`post.sys.id`, `post.fields.title`, `post.fields.heroImage.fields.file.url`), not Astro's `CollectionEntry<'blog'>`.
- `src/pages/rss.xml.js` lists every Contentful post. `src/lib/excerpt.ts` turns the opening of a post into plain text for the feed and the share cards.
- `src/layouts/BlogPost.astro` shows the whole cover image, never cropped. Share cards use the same image, padded to 1200x630 by the Contentful Images API.

### Vestigial Astro-blog-template pieces

The project was scaffolded from `astro@latest --template blog`, and a few pieces of that template remain wired up but **do not match the Contentful pipeline**:

- `src/content.config.ts` declares a `blog` collection pointing at `src/content/blog/**/*.{md,mdx}`. That directory does not exist; the schema is unused at runtime.

When adding new blog functionality, follow the Contentful pattern in the existing pages rather than the Astro content-collection pattern from the template docs.

### Pages and components

The interface is in English. Posts come from Contentful and are mostly Japanese, so their titles and bodies carry `lang="ja"`.

- `src/pages/index.astro` — portfolio landing page; pulls the latest 3 Contentful posts. Works come from `src/data/projects.ts`, a selection of three per field.
- `src/scripts/floppy.ts` — the exploded floppy disk in the hero, drawn on a canvas. Sizes are real millimetres; the dimension lines live in the same plane as the disk, so they follow when the view turns. Scrolling closes the disk, brings out a 3.5-inch drive and pushes the disk into it. For this `#hero` is sticky inside `#stage`, which is one screen taller; no JavaScript gets the plain hero. Reduced motion keeps this, because the reader drives it by scrolling (nop's own laptop has animations off), but drops the drawing-in, the smoothing and the pointer turn.
- `src/pages/works/[name].astro` — one page per entry in `src/data/cases.ts`. They are drawn at the top of the landing page and left out of the list below it. Keep the text to what the repository shows.
- `src/components/WorkDrawing.astro` with `src/scripts/drawings.ts` — the SVG drawings of those works. The geometry and formulas are copied from the repositories (wheel angles, space vector PWM) and shared by the static drawing and its motion.
- `src/pages/gallery.astro` — every entry of `src/data/gallery.ts`, grouped by year, in colour. Files are plain 8:5 pictures in `src/assets/gallery-color/` (800x500 webp, 1280x800 for large ones, plus an `.mp4` of the same name for clips, with its first frame as the webp).
- `src/components/ColorDots.astro` — turns those into fine coloured dots in the browser, matched to the screen pixels. `LEVELS` sets the number of colours.
- `src/components/HalftoneVideo.astro` — plays a small grey clip (400x250, 15 fps, no sound) as a 1-bit halftone on a canvas. The poster must come from the first frame of the clip.
- `src/data/profile.ts` — About text, timeline and activities. Name the university and the companies listed there, but not the lab.
- `src/assets/icon.png` — the floppy icon in the hero, traced from `nop.png` (enlarge, blur slightly, threshold at 55%, trim). Smooth edges, not a halftone.
- `src/assets/gallery/` — black and white halftones, only for entries shown outside the gallery page (`top`, or `photos` in `cases.ts`). Made with ImageMagick: resize to 320x200 (400x250 for large ones), then `-colorspace Gray -normalize -ordered-dither o4x4`. Show them through a plain `<img class="halftone">`, because re-encoding blurs the dots, and never smaller than they are, because shrinking makes blotches.
- `src/pages/blog/index.astro` — full post list; renders `SearchBar` plus a list of `BlogCard`s.
- `src/components/SearchBar.astro` — **client-side only** title filtering, querying `#postsList .post-item`, `.blog-card-title` and `#noResults`. If you rename those, the search breaks.
- `src/components/Header.astro` is on every page and reads `NAV` from `src/consts.ts`. nop wants only Top, Gallery and Blog there. The contact links are in `Footer.astro`: `EMAIL` plus the same `LINKS` as in the hero.
- `src/styles/global.css` — design tokens plus the shared `.ruled` (lines drawn on scroll), `.invert` (black on hover) and `.halftone` classes.

### Design rules

White, black, grey and brown only, except for the pictures on the gallery page, which are in colour. Normal typefaces, no pixel fonts. No vanity numbers. Motion draws the content itself, never hides text, and has a finished state for reduced motion.

### Site config

- `astro.config.mjs` sets `site: 'https://nopp.dev'` and enables `mdx()` and `sitemap()` integrations.
- `public/og.png` (1200x630) is the picture shown when a page is shared. It is a screenshot of the hero, so renew it when the hero changes.
- `src/consts.ts` holds `SITE_TITLE` / `SITE_DESCRIPTION` (English).

### Deployment

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` (and via `workflow_dispatch`). Runs on bun; keep `bun-version` there in step with the local one. The three `CONTENTFUL_*` repository secrets are required for the build job to succeed.
