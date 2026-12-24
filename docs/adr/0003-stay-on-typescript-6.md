# Stay on TypeScript 6

**Status: accepted (2026-12-24)**

TypeScript 7 is out, but it shipped without the compiler API that Astro's
checker and typescript-eslint depend on. `@astrojs/check` accepts TypeScript 5
and 6, and typescript-eslint requires a version below 6.1.

Dependabot is told to skip TypeScript major versions. Remove that rule and
upgrade once both packages widen their peer ranges.
