# Plain CSS instead of Tailwind

**Status: accepted (2026-12-24)**

The design system is delivered as CSS: named tokens plus component styles,
including a complete `.prose`. Using Tailwind would mean translating it into
utilities and keeping the two in step. The typography plugin also uses the
class name `.prose`, so its rules would mostly be overridden.

- Tokens live in `src/styles/tokens.css` under the design system's own names.
- Shared styles live in `src/styles/global.css`.
- Component styles live in the component's scoped `<style>` block.
- Stylelint rejects hex colours outside `tokens.css`.
