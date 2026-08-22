# 24Hour

24Hour is a privacy-first sexual health and cycle companion for understanding your body, logging personal health signals, and finding essential products nearby.

The repository is a pnpm workspace containing:

- `artifacts/mockup-sandbox` — the responsive React + Vite website
- `artifacts/api-server` — the Express API service (`/api/healthz`)
- `lib/*` — shared API contracts and database packages

## Run locally

Make sure Node.js 20+ and pnpm are available, then install dependencies from the repository root:

```bash
pnpm install
```

Start the website:

```bash
PORT=8081 BASE_PATH=/__mockup pnpm --filter @workspace/mockup-sandbox run dev
```

Start the API in a second terminal:

```bash
PORT=5000 pnpm --filter @workspace/api-server run dev
```

The website will be available at `http://localhost:8081/__mockup/`. The API health check is available at `http://localhost:5000/api/healthz`.

## Deploy to Render

The website can be deployed as a single Render Web Service (recommended for the current frontend-first version), or as separate static frontend and API services.

### Option A: Single Render Web Service

This option displays the landing page at the Render service URL and keeps the API health check available at `/api/healthz`.

| Setting | Value |
| --- | --- |
| Service Type | Web Service |
| Root Directory | *(leave empty)* |
| Runtime | Node |
| Build Command | `pnpm install --frozen-lockfile && pnpm run build` |
| Start Command | `pnpm --filter @workspace/api-server run start` |
| Health Check Path | `/api/healthz` |

Render provides the `PORT` environment variable automatically. Open the service URL after deployment to see the 24Hour landing page.

### Option B: Separate Website (Render Static Site)

Create a **Static Site** connected to this GitHub repository:

| Setting | Value |
| --- | --- |
| Root Directory | *(leave empty)* |
| Build Command | `pnpm install --frozen-lockfile && pnpm run build` |
| Publish Directory | `artifacts/mockup-sandbox/dist` |

The website currently stores check-in interactions in browser state. Connect the API and database before treating personal health data as production-ready.

The Vite build uses `/` and port `5173` as defaults, so the workspace-wide build command works on Render without extra environment variables. If you deploy only the website, the scoped command below is also valid:

```bash
pnpm install --frozen-lockfile && PORT=10000 BASE_PATH=/ pnpm --filter @workspace/mockup-sandbox run build
```

### Separate API (Render Web Service)

Create a separate **Web Service** from the same repository:

| Setting | Value |
| --- | --- |
| Root Directory | *(leave empty)* |
| Runtime | Node |
| Build Command | `pnpm install --frozen-lockfile && pnpm --filter @workspace/api-server run build` |
| Start Command | `pnpm --filter @workspace/api-server run start` |
| Health Check Path | `/api/healthz` |

Render provides the `PORT` environment variable to the service. Add this environment variable in Render before enabling database-backed features:

```text
DATABASE_URL=<your PostgreSQL connection string>
```

Do not commit `.env` files or database credentials. Add secrets through Render's environment settings.

### GitHub auto-deploys

Once each Render service is connected to the repository, Render can automatically deploy every push to the selected branch. Use the repository's default branch (currently `main`) unless you have a separate release branch.

## Useful commands

```bash
pnpm run typecheck
pnpm run build
pnpm --filter @workspace/api-spec run codegen
pnpm --filter @workspace/db run push
```

`db push` is for development only. Review migrations and database access controls before using a production database.

## Product direction

The next product layer can add account-based cycle history, cautious fertility insights, private sexual activity logging, machine inventory, and location search behind the existing API contract.