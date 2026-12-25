# rossug.me

Personal site of Rostyslav "Ross" Ugryniuk: posts, short notes and a uses page.
A static [Astro](https://astro.build) site. The rebuild is in progress; the
stack and the reasons for it are in [docs/stack.md](docs/stack.md).

## Getting started

Requires Node 26 and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev        # http://localhost:4321
```

| Command             | What it does                             |
| ------------------- | ---------------------------------------- |
| `pnpm dev`          | Start the dev server                     |
| `pnpm build`        | Build the site into `dist/`              |
| `pnpm preview`      | Serve the built site                     |
| `pnpm validate`     | Run every check except the browser tests |
| `pnpm test:e2e`     | Build the sample content and test it     |
| `pnpm test`         | Unit tests (`pnpm test:watch` to watch)  |
| `pnpm lint:fix`     | Fix what ESLint and Stylelint can        |
| `pnpm format`       | Format with Prettier                     |
| `pnpm deploy:check` | Dry-run the Cloudflare deployment        |

The browser tests need two browsers once:
`pnpm exec playwright install chromium webkit`.

## Writing

Content lives in `content/`. The file name becomes the address, and a name that
starts with `_` is ignored.

| Field         | Posts (`posts/*.mdx`)              | Notes (`notes/*.md` or `.mdx`) |
| ------------- | ---------------------------------- | ------------------------------ |
| `title`       | Required                           | Required                       |
| `date`        | Required, `YYYY-MM-DD`             | Required, `YYYY-MM-DD`         |
| `description` | Required                           | Optional                       |
| `tags`, `tag` | `tags`: an optional list           | `tag`: exactly one             |
| `image`       | Optional, for link previews        | Not used                       |
| `draft`       | `true` hides it from the live site | The same                       |

Drafts show in `pnpm dev` and in Cloudflare's branch previews.

The home page's text is `content/intro.mdx`, its photos and greetings are in
`content/home.ts`. The Uses page has its photos and lists in `content/uses.ts`
and the text below them in `content/uses.mdx`.

## Design

`design: 8`, the last entry of the design system's changelog that the site
follows. Built differently on purpose: the pager shows a page count, and tables
have borders.

## More

- [CONTEXT.md](CONTEXT.md): vocabulary
- [docs/adr/](docs/adr): decision records
- [AGENTS.md](AGENTS.md): conventions, also read by coding agents
