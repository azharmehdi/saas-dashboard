# Architecture

TaskPilot is a frontend-only project management SaaS built with the Next.js App
Router. The application is intentionally static and uses typed mock data so the
UI can be developed without a backend dependency.

## Routing

Routes live in `app`:

- `/` renders the product entry page.
- `/login` renders the sign-in form.
- `/register` renders the workspace creation form.
- `/dashboard` renders the project portfolio dashboard.

Route paths are centralized in `lib/routes.ts` to avoid hardcoded hrefs across
components.

## Shared Application Data

App-level copy, metadata inputs, and product constants live in
`lib/constants.ts`. Mock project and activity data lives in `data/projects.ts`
and is typed by `types/project.ts`.

## UI Composition

Reusable primitives are kept in `components/ui`, while route shells and layout
helpers are kept in `components/layout`.

Feature-specific UI lives under `features`:

- `features/auth` contains auth-related forms.
- `features/dashboard` contains dashboard summary widgets.
- `features/projects` contains project and task-board views.

## Styling

Tailwind CSS v4 is used through `app/globals.css`. Global design tokens are
declared as CSS custom properties and exposed to Tailwind through `@theme`.

## Client Boundaries

Most components are server components by default. Client components are used
only where React hooks are needed, such as `features/dashboard/metrics-grid.tsx`
and `hooks/use-project-metrics.ts`.
