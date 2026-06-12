# Interview Q/A

## 1. Why use the Next.js App Router?

The App Router provides file-based routing, nested layouts, route-level
metadata, and server components by default. It is a good fit for SaaS apps
because each product area can own its route segment and loading or metadata
behavior.

## 2. What is the difference between server and client components?

Server components render on the server and can reduce client JavaScript. Client
components opt into browser execution with `"use client"` and are needed for
hooks, event handlers, browser APIs, or interactive state.

## 3. Why centralize route constants?

Centralizing routes in `lib/routes.ts` prevents scattered string literals like
`"/dashboard"` across the codebase. If a path changes later, navigation can be
updated from one place.

## 4. How does TypeScript help this project?

TypeScript documents data contracts and catches mismatches before runtime. In
this app, `types/project.ts` ensures mock projects, tasks, statuses, and activity
items stay consistent across dashboard components.

## 5. Why use `as const` for app and route constants?

`as const` preserves literal values instead of widening them to generic strings.
That lets TypeScript infer precise route and config types while keeping the
runtime code simple.

## 6. Why use Tailwind CSS?

Tailwind makes layout and styling fast while keeping styles close to the markup.
For this app, it also pairs well with small reusable components like `Button`,
`Panel`, `Badge`, and `Container`.

## 7. How are global design tokens handled?

Global tokens live in `app/globals.css` as CSS custom properties. Tailwind v4
exposes them through `@theme`, so classes like `bg-background` and `text-muted`
map back to the shared palette.

## 8. Why split folders into `components`, `features`, `lib`, `types`, and `data`?

The split keeps responsibilities clear. Shared UI goes in `components`, product
areas go in `features`, reusable helpers go in `lib`, TypeScript contracts go in
`types`, and mock data goes in `data`.

## 9. Where should a new dashboard widget go?

A dashboard-specific widget should go in `features/dashboard`. If it becomes a
generic primitive, move the reusable base into `components/ui` and keep the
dashboard composition in `features/dashboard`.

## 10. Why avoid a backend in this version?

The current goal is a frontend-only project management SaaS scaffold. Keeping
data local makes it easier to validate routing, layout, styling, and TypeScript
structure before adding auth, persistence, or APIs.
