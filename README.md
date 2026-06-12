# TaskPilot

TaskPilot is a frontend-only project management SaaS app built with the Next.js
App Router. It includes a polished marketing entry page, login and registration
screens, and a dashboard backed by typed mock project data.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- Prettier

## Setup Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm run format:check
```

Open `http://localhost:3000` after starting the development server.

## Current Status

- Routes are available at `/`, `/login`, `/register`, and `/dashboard`.
- UI is frontend-only and uses local mock data from `data/projects.ts`.
- No backend, database, authentication provider, or deployment pipeline is wired.

## Docs

- `docs/ARCHITECTURE.md`
- `docs/DECISIONS.md`
- `docs/INTERVIEW_QA.md`
