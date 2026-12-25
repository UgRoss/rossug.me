# rossug.me

Rostyslav "Ross" Ugryniuk's personal site: long-form posts, short day-to-day
learnings and an introduction, built as a static Astro site.

## Language

**Post**:
A long-form, dated piece of writing. Always has a Description, and has any
number of Tags, all of them shown.
_Avoid_: Article, blog entry, blog

**Note**:
A short "today I learned" entry capturing one quick discovery. Has exactly one
Tag.
_Avoid_: TIL, TIL item

**Tag**:
A lowercase label such as `css` or `git`. A Note has exactly one, which is what
the notes search filters by. A Post can have several.
_Avoid_: Category, topic

**Description**:
A short summary written separately from the body. It feeds the page's meta
description and the posts feed.
_Avoid_: Excerpt

**Intro**:
The personal introduction at the top of the home page.
_Avoid_: Bio, About

**Collage**:
The picture at the top of the home page: travel photos, a Stamp for each hobby
and a torn note.
_Avoid_: Photo cards, hero

**Stamp**:
A small engraved postage stamp in the Collage that stands for one hobby. Purely
decorative.
_Avoid_: Sticker

**Uses**:
The page listing hardware, software and how they are set up.
_Avoid_: Setup, gear

**Colophon**:
The page crediting the typefaces, photos and influences behind the site.

**Card**:
The image shown when a page is shared, drawn from its title at build time.
_Avoid_: OG image, thumbnail

**Draft**:
A Post or Note with `draft: true` in its frontmatter. Drafts render in
`astro dev` and in Cloudflare's branch previews, with a label. They are left out of
production builds, so they never reach pages, listings, the feeds or the sitemap.
