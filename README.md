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

## More

- [CONTEXT.md](CONTEXT.md): vocabulary
- [docs/adr/](docs/adr): decision records
- [AGENTS.md](AGENTS.md): conventions, also read by coding agents
