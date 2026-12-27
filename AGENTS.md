# AGENTS.md

Guidance for coding agents working in this repository. `CLAUDE.md` links here.

The site is being rebuilt from scratch. `docs/stack.md` describes the stack;
read it before adding a dependency.

## Working here

- Use pnpm. Node 26 is required (`.node-version`).
- Run `pnpm validate` before committing, then `pnpm test:e2e` for anything a
  visitor can see. The browser tests build the sample content in
  `tests/content/`, so they don't depend on what is published.
- Start the dev server in the background: `pnpm astro dev --background`. Manage
  it with `astro dev stop`, `astro dev status` and `astro dev logs`.
- Write the failing test first. Unit tests live in a `__tests__` folder next to
  the code they cover; browser tests live in `tests/`.
- Commits follow Conventional Commits.

## Code

- Import from `src/` with the `@/` alias. Siblings stay relative.
- Components are `.astro` files, one per design system component. Browser code
  goes in typed modules under `src/scripts/`, because ESLint's type-aware rules
  do not reach inline scripts. No UI framework (ADR 0001).
- The site's name, address, page sizes and layout widths are in `src/config.ts`.
  Colours and sizes stay in `src/styles/tokens.css`; a unit test keeps the
  widths and the browser bar colours that both need in step.
- A script that has to run before the first paint goes in `src/scripts/inline/`
  and through `src/utils/inline-script.ts`. Everything else is a normal module.
- Read collections through `src/utils/collections.ts`, which filters drafts,
  never through `getCollection` directly. ESLint enforces this.
- Content lives in `content/`, not `src/`. Posts are `.mdx`, so their images can
  zoom; Notes can be `.md`.
- To add or change a book on the Reading page, follow
  `.claude/skills/add-book/SKILL.md`. `content/books.ts` is the only list of books;
  the design's mockup is a copy of it.
- Use the words in `CONTEXT.md` in code and content.

## Styling

- Plain CSS, no Tailwind (ADR 0002).
- Colours, sizes, spaces and radii come from `src/styles/tokens.css`. Token
  names match the design system.
- Colour tokens are `light-dark()` pairs. A new one goes into
  `src/styles/__tests__/contrast.test.ts` too.
- The system theme applies unless the visitor picks one, which sets `data-theme`
  on `<html>`. The design system itself starts light; following the system is a
  deliberate difference.

## Docs

| Location            | Tracked | Holds                                         |
| ------------------- | ------- | --------------------------------------------- |
| `CONTEXT.md`        | yes     | Vocabulary                                    |
| `docs/stack.md`     | yes     | The stack and the reasons for it              |
| `docs/adr/`         | yes     | Decisions that would otherwise look like bugs |
| `docs/superpowers/` | no      | Session specs and plans                       |
| `docs/internal/`    | no      | Working trackers and scratch notes            |

Never commit the untracked folders. If something in them turns out to be a
lasting decision, write an ADR.

## References

- [Astro docs](https://docs.astro.build)
- [Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/)
