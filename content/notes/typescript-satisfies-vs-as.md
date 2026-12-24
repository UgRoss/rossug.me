---
title: '`satisfies` vs `as` in TypeScript'
tag: typescript
date: 2026-09-14
description: 'satisfies checks the shape without widening or discarding the literal type.'
---

`satisfies` validates a value against a type without changing the inferred
type the way `as` (a cast) or a type annotation would — you keep the
narrower literal type. Placeholder note.
