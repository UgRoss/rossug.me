# Stack

A fully static Astro site in strict TypeScript, checked by GitHub Actions and
hosted on Cloudflare Workers static assets. Everything is free at this size.
Exact versions are in `package.json`.

| Layer         | Choice                                         | Why                                                         |
| ------------- | ---------------------------------------------- | ----------------------------------------------------------- |
| Framework     | Astro 7, static output, no adapter             | Content plus a few small behaviours; nothing needs a server |
| Language      | TypeScript 6, strictest preset                 | [ADR 0003](adr/0003-stay-on-typescript-6.md)                |
| Runtime       | Node 26 LTS, pnpm 12                           | Current LTS                                                 |
| Content       | Content collections, Zod, MDX                  | A wrong tag or missing date fails the build                 |
| Code blocks   | Shiki, built into Astro                        | Highlighted at build time with the design's colours         |
| Styling       | Plain CSS                                      | [ADR 0002](adr/0002-plain-css-instead-of-tailwind.md)       |
| Behaviour     | Small TypeScript modules                       | [ADR 0001](adr/0001-no-ui-framework.md)                     |
| Fonts         | Astro Fonts API, `npm` provider, `@fontsource` | Self-hosted and pinned; the build calls no font service     |
| Images        | `astro:assets`                                 | Responsive WebP at build time                               |
| Link previews | satori and sharp                               | A card per Post and Note, drawn at build time               |
| Notes search  | match-sorter                                   | Ranked results in under 4 KB; the old site used it too      |
| Hosting       | Cloudflare Workers static assets               | Free, unlimited static requests; recommended over Pages     |

## Scripts that run before the page is drawn

The theme, the Notes search and the page numbers depend on the address or on
stored choices. As ordinary modules they would run after the first paint, and
the lists would jump. `src/scripts/inline/` holds those entry
points, and the one that times the Collage. `src/utils/inline-script.ts` bundles each one with esbuild, and the page or
layout that uses it adds the hash to the security policy, because Astro does not
hash `is:inline` scripts itself.

Changes of page and theme fade with the browser's own view transitions
(`global.css`, `fade.ts`), and the Collage's pieces arrive one by one once
their images are there. None of it runs for visitors who ask for less motion.
Images in Posts are links to a large version, which `image-zoom.ts` opens in the
browser's own `<dialog>`. `medium-zoom` does the same without keyboard support,
and adds a stylesheet that the security policy blocks.

Astro's `<ClientRouter />` does not work with the security policy.

## Quality

| Check         | Tool                                                         |
| ------------- | ------------------------------------------------------------ |
| Formatting    | Prettier, with the Astro plugin                              |
| Linting       | ESLint: typescript-eslint strict, Astro, a11y, perfectionist |
| CSS           | Stylelint                                                    |
| Types         | `astro check`                                                |
| Unit tests    | Vitest, for pure logic and token contrast                    |
| Browser tests | Playwright and axe in Chromium and WebKit, on sample content |
| Dead code     | Knip                                                         |
| Links         | linkinator, internal links only                              |

`pnpm validate` runs all of these except the browser tests, which are
`pnpm test:e2e`. Lefthook formats and lints staged files before each commit.

## CI and deployment

`.github/workflows/ci.yml` runs `pnpm validate`, the browser tests and a
Cloudflare dry run on every push to any branch. When a browser test fails, its
trace is attached to the run for a week. Actions are pinned to
commit SHAs and the workflow only has read access.

Cloudflare's Git integration is connected to this repository. It builds
every branch for the `rossug-me` Worker, using `wrangler.jsonc`: `main` goes
live, the rest become previews that also show
drafts, label them, and ask search engines to stay out. `public/_headers` sets the
caching and security headers. The site is
not on the `rossug.me` domain yet.

That build does not wait for GitHub Actions, so a rule on `main` has to require
the `validate` check. Without it, a failing change could still be merged and
deployed.

## Security

- **Dependencies:** `pnpm-workspace.yaml` refuses versions published in the last
  7 days, versions whose proof of origin got weaker, and install scripts that
  are not listed. CI and Cloudflare install under the same rules. Dependabot
  waits 7 days too.
- **Pages:** Astro writes a content security policy into every page, with a hash
  for each inline script. A new third-party script, image host or embed has to
  be allowed in `astro.config.ts` first. Astro warns that Shiki does not work
  with it; allowing style attributes takes care of that.
- **Headers:** `public/_headers` covers what a page can't set for itself.

## Not used, on purpose

- **React and Tailwind:** see the decision records.
- **Biome or Oxlint:** Biome still calls its Astro support experimental.
- **Cloudflare Pages:** Workers is what Cloudflare recommends for new projects.
- **Lighthouse CI, visual regression tests, coverage thresholds:** more noise
  than signal while the design is still moving.
