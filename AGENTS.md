# AGENTS.md

Guidelines for coding agents working in this repository.

## Project Overview

- **Site:** `hachimi2333.top` — a minimalist personal site and blog.
- **Framework:** Astro 7 (`output: "static"`, `trailingSlash: "always"`, `build.format: "directory"`).
- **Markdown:** Astro 7's default Rust-based **Sätteri** processor (`@astrojs/markdown-satteri` + `satteri`). Do not introduce `unified`/`remark`/`rehype` plugins unless migrating the processor intentionally.
- **Deployment Target:** Cloudflare Workers Static Assets via `wrangler.jsonc` (assets-only, no `@astrojs/cloudflare` adapter, no `main` Worker script).
- **Package Manager:** `npm`.

## Key Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local Astro dev server
npm run check        # Run TypeScript and Astro template diagnostics (astro check)
npm run format       # Format files with Prettier (includes prettier-plugin-astro)
npm run format:check # Verify formatting without modifying files
npm run build        # Build static site into dist/
npm run preview      # Preview dist/ with Astro
npm run cf:dev       # Build and preview locally via Wrangler Workers runtime
```

## Directory Structure

```text
.
├── src/
│   ├── components/         # Reusable Astro UI components (PostItem.astro)
│   ├── content/posts/      # Markdown blog posts (*.md); filename = URL slug
│   ├── layouts/            # Page layouts (BaseLayout.astro)
│   ├── lib/
│   │   ├── posts.ts        # Collection queries, sorting, date formatting, year grouping
│   │   ├── satteri-plugins.ts # Sätteri HAST plugin (external links, lazy images)
│   │   └── site.ts         # Site-wide constants
│   ├── pages/              # File-based routes (/, /blog/, /posts/[slug]/, /404.html)
│   ├── styles/global.css   # Global CSS and light/dark theme variables
│   └── content.config.ts   # Content Collections schema (glob loader + astro/zod)
├── astro.config.mjs        # Astro configuration
├── wrangler.jsonc          # Cloudflare Workers Static Assets configuration
├── tsconfig.json           # Extends astro/tsconfigs/strict
├── .editorconfig           # Editor indentation and newline rules
└── .prettierrc.mjs         # Prettier configuration
```

## Conventions & Constraints

- **Astro 7 APIs:**
  - Define collections in `src/content.config.ts` using `glob` from `astro/loaders` and `z` from `astro/zod`.
  - Use `entry.id` (not `entry.slug`) and `render(entry)` from `astro:content`.
- **TypeScript:** Keep `astro check` passing with 0 errors, warnings, and hints. TypeScript is pinned to `^6` for `@astrojs/check` peer compatibility—do not upgrade to TypeScript 7 until `@astrojs/check` supports it.
- **Formatting:** Follow `.editorconfig` and `.prettierrc.mjs` (2-space indent, single quotes, semicolons, trailing commas, LF line endings, 100-char print width). Do not auto-format `src/content/posts/`.
- **UI & i18n/Theme:**
  - Preserve the existing minimalist UI unless explicitly asked to change it.
  - Default language is Chinese (`zh-CN`), default theme is light; toggle buttons switch `data-lang` and `data-theme` on `<html>` and persist to `localStorage`.
  - Keep user-facing static text bilingual with matching `data-zh` and `data-en` attributes.
  - Use root-absolute internal links with trailing slashes (`/`, `/blog/`, `/posts/<slug>/`).
- **Markdown & Code Blocks:**
  - Leave fenced code blocks on Astro's default rendering unless requested otherwise.
  - `src/lib/satteri-plugins.ts` adds `target="_blank" rel="noopener noreferrer"` to external `http(s)` links and `loading="lazy" decoding="async"` to images.
- **Posts Frontmatter (`src/content/posts/*.md`):**
  - Required: `title`, `published` (`YYYY-MM-DD`).
  - Optional: `title_en`, `description`, `image`, `category`, `tags` (string array), `draft` (boolean, defaults to `false`).
  - Draft posts are excluded from builds in `src/lib/posts.ts`.
- **File Headers:** Include `// Copyright (c) 2026 Hachimi2333` in new code/config files where comments are supported.
- **Git & Deployment:**
  - Follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`).
  - Keep commits atomic: each commit should represent one cohesive, self-contained logical change.
  - Never commit, push, or deploy to Cloudflare unless explicitly requested by the user.

## Verification

Before finishing code changes, run:

```bash
npm run check
npm run format:check
npm run build
```

For routing, 404 handling, or asset configuration changes, also verify locally with `npm run cf:dev`.
