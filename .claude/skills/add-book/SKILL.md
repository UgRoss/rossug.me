---
name: add-book
description: Add a finished book to the Reading page and draw it for the shelf. Use when Ross has read a book, wants to change the reading list, or a test says a book on the shelf has no drawing.
argument-hint: title, author, rating
---

# Add a book

The Reading page is built from `content/books.ts`, latest book first. The list by
year and the shelf, which holds the first four, follow from it. The one thing
to make by hand is a small drawing for each book on the shelf.

## 1. Collect the details

- **title**, **author**: look up the exact spelling. Use the English title when
  the original is English. A book written in Ukrainian keeps its title and gets
  `lang: 'uk'`.
- **rating**: 1 to 5, from Ross. Ask if it is missing, and leave the field out if
  there is none. Never guess it.
- **year**: when it was finished. This year, unless told otherwise.
- **category**: the main one, from the `Category` type in `src/utils/books.ts`.
  Add a new one there only when none fits.

## 2. Add the entry

Put it at the top of `books` in `content/books.ts`. A book from an earlier year
goes above the other books of that year, which may be below the first four. Then it
needs no drawing, and you can go to step 4.

## 3. Draw it

Save `content/images/books/<short-title>.svg`, import it in `content/books.ts`
and set it as `drawing`. Copy the opening `<svg>` tag from a drawing that is
there already.

- **Subject:** one object the book is about, which someone who has read it would
  recognise. No people's faces, no text and no copy of the cover. Not the
  subject of another book on the shelf.
- **Style:** an outline, like the engraved stamps. Only `path`, `circle`, `ellipse`,
  `line` and `rect`, with no colours, fills or widths of their own.
- **Space:** stay between 2 and 30 in the 32 by 32 box, and fill most of it. A
  wide or tall subject should touch two sides.
- **Detail:** it is shown at 26px, so keep lines about 2.5 units apart and use no
  more than about ten strokes.

Run `pnpm books:preview` and look at the image it writes. It has every drawing
large, at its real size, and in both themes. Redraw until the new one reads at
the small size and looks as heavy as the others. Expect two or three rounds.

## 4. Check

1. `pnpm validate`. It fails when a book on the shelf has no drawing, when the
   years are out of order, or when a drawing breaks the style rules.
2. Look at `/reading/` in the dev server on a wide screen and at 390px, in both
   themes. A long title may wrap to two lines.
3. `pnpm test:e2e tests/reading.spec.ts`.

Show Ross the new drawing before committing. Leave the drawing and entry of the
book that left the shelf: the entry stays in the list, and the drawing is
needed again if a newer book is removed.
