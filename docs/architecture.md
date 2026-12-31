# Architecture notes

## Current slice

The first version is intentionally a small Next.js App Router application:

- `app/layout.tsx` owns document metadata and global CSS.
- `app/page.tsx` owns the current static landing-page composition.
- `app/globals.css` owns the starter design tokens, responsive layout, focus treatment, and reduced-motion behavior.

No domain, database, authentication, or billing modules exist yet. Introduce them when the first real use case establishes their responsibilities.

## Boundary rules for future features

1. Keep user-facing route composition in the App Router.
2. Validate input at the server boundary; client validation is for UX, not trust.
3. Put domain behavior in feature-owned modules rather than route handlers.
4. Isolate external providers behind small adapters where swapping or mocking matters.
5. Keep secrets server-only and never expose them through public environment variables.
6. Prefer explicit loading, empty, error, and success states to silent fallbacks.

## First decision record

**Decision:** start with Next.js App Router, React, TypeScript, and plain CSS tokens.

**Why:** the first increment needs a maintainable full-stack entry point and responsive design without adding a component library or styling runtime before product requirements exist.

**Revisit when:** the UI grows enough to justify shared components, theming, or a more formal design-system package.

**Not decided yet:** database/ORM, authentication provider, billing provider, email provider, and deployment platform.
