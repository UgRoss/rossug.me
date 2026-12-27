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
description and the feeds.
_Avoid_: Excerpt

**Intro**:
The personal introduction at the top of the home page.
_Avoid_: Bio, About

**Collage**:
The picture at the top of the home page: travel photos, a Stamp for each hobby
and a torn note.
_Avoid_: Photo cards, hero

**Stamp**:
A small engraved postage stamp that stands for one hobby. The Collage has all of
them and the Uses page has the keyboard. Purely decorative.
_Avoid_: Sticker

**Uses**:
The page listing hardware, software and how they are set up. Its heading reads
"Setup"; everywhere else it is Uses.
_Avoid_: Gear

**Reading**:
The page listing every finished Book by year.

**Book**:
A book Ross has finished, with one category and usually a rating.

**Shelf**:
The pile at the top of Reading: the four latest Books, each with a small line
drawing of what it is about. Purely decorative.
_Avoid_: Pile, stack

**Card**:
The image shown when a page is shared, drawn from its title at build time.
_Avoid_: OG image, thumbnail

**Draft**:
A Post or Note with `draft: true` in its frontmatter. Drafts render in
`astro dev` and in Cloudflare's branch previews, with a label. They are left out of
production builds, so they never reach pages, listings, the feeds or the sitemap.
