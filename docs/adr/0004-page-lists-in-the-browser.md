# Page lists in the browser

**Status: accepted (2026-12-25)**

Astro's `paginate()` builds a separate page for each part of a list (`/posts/2/`). Posts and
Notes don't use it. Each list page holds every row, and a small script shows one
page of them, kept in the address as `?page=2`.

Notes need every row in the page anyway, because the search covers all of them.
The previous version of this site paged its Notes in the browser for the same
reason. Posts work the same way so that there is one pager to maintain.

- Without JavaScript the whole list shows, with no pager.
- The script runs inline, right after the list, so nothing moves on screen.
- A row is a title, a tag and a date. If a list ever reaches several hundred
  entries, `paginate()` is worth another look for Posts.
