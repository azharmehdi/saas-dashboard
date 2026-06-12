# Decisions

## Frontend-only first

The app uses local mock data instead of a backend, database, or auth provider.
This keeps the project focused on structure, routing, styling, and UI quality.

## Centralized route constants

Routes are exported from `lib/routes.ts` so navigation links can be changed in
one place. This also makes link usage more discoverable during reviews.

## Centralized app constants

Product name, description, tagline, and metadata inputs are exported from
`lib/constants.ts`. This avoids repeated string literals across layout, pages,
and components.

## Server components by default

The App Router supports server components by default, so the app keeps
components server-rendered unless browser-only behavior is required.

## Small UI primitives

Buttons, badges, panels, inputs, and the shared container are small primitives.
They are intentionally simple and composed by feature components instead of
embedding product logic inside UI building blocks.

## Tailwind with CSS variables

The palette is defined once in `app/globals.css` using CSS custom properties.
Tailwind classes then consume those tokens, keeping styling consistent without a
large theme layer.

## No external UI kit

The project avoids adding a component library at this stage. The current scope
is small enough that handcrafted primitives are faster to reason about and
easier to adjust.

## Documentation beside code

Architecture and decision records live in `docs` so future contributors can
understand both the current structure and the reasoning behind it.
