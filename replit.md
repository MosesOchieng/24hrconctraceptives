# 24Hour

24Hour is a privacy-first sexual health and cycle companion that connects personal insights with nearby essential products.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- Website UI: `artifacts/mockup-sandbox/src/App.tsx` and `artifacts/mockup-sandbox/src/index.css`
- API routes: `artifacts/api-server/src/routes/`
- API contract: `lib/api-spec/openapi.yaml`
- Database schema: `lib/db/src/schema/`

## Architecture decisions

- The website is currently a frontend-first experience; check-in interactions are intentionally local until account and persistence flows are implemented.
- Predictions use cautious, educational language and are not medical advice.
- The product is designed to be inclusive of cycle tracking, sexual health, pregnancy planning, and partner support.

## Product

The current website provides a cycle overview, gentle insight card, quick health logging, and a nearby 24Hour machine locator preview. The API currently exposes a health check and is ready to grow behind the UI.

## User preferences

Use the existing pnpm workspace and artifact structure. Avoid migrating stacks or replacing the API/database foundation.

## Gotchas

- The mockup website's Vite config requires `PORT` and `BASE_PATH` at build/dev time.
- On Render, use `BASE_PATH=/` and publish `artifacts/mockup-sandbox/dist`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
