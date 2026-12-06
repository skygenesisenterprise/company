<div align="center">

<h1>Sky Genesis Enterprise</h1>

<p><strong>The open-source platform and public surface for the Sky Genesis Enterprise technology group.</strong></p>

<p>Website, API control plane, deployment engine and React component library. One pnpm workspace, one Docker stack, and shared packages that keep the platform consistent.</p>

<p>
  <a href="https://github.com/skygenesisenterprise/company">Repository</a> ·
  <a href="https://github.com/skygenesisenterprise/company/issues">Issues</a> ·
  <a href="https://github.com/skygenesisenterprise/company/discussions">Discussions</a> ·
  <a href="https://skygenesisenterprise.com">Sky Genesis Enterprise</a>
</p>

<p>
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache--2.0-4c9aff"></a>
  <a href="https://nodejs.org"><img alt="Node.js 24" src="https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white"></a>
  <a href="https://pnpm.io"><img alt="pnpm 12" src="https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white"></a>
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black"></a>
  <a href="https://discord.gg/GUkDugVh34"><img alt="Discord" src="https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white"></a>
</p>

</div>

---

Sky Genesis Enterprise is an independent technology group building software,
platforms and infrastructure, and operating them where that is useful. This
repository is the group's product surface: the public website, the API host, the
shared deployment engine and the React component library, in one pnpm workspace
with a Docker Compose stack for the runtime.

Run the website locally for content and UI work, start the API for the control
plane, or bring up the full stack with Docker. The website and API share the
same workspace and packages, while the server engine keeps deployment logic in
`@company/server` instead of duplicating it across applications.

## ✨ Highlights

- **One workspace, one toolchain.** The website, API, server engine and React
  components share the same TypeScript, React and package-management workflow,
  so a change to a shared package is visible to every application.
- **Deployment engine as a package.** `@company/server` owns the services,
  Drizzle schema, Docker and Traefik integration, setup routines, backups and
  runtime utilities. Applications mount it; they do not reimplement it.
- **Sessions stay first-party.** The website rewrites `/api/*` to the internal
  API, so Better Auth cookies are issued on the origin the browser actually
  visits and the client never holds database or Redis credentials.
- **One image, role-based runtime.** The `client` and `api` services build the
  same image. The entrypoint selects the role, and only the API holds database
  and Redis credentials, applies migrations and owns backend startup.
- **Content separated from components.** Homepage copy and structure live in
  `apps/company/lib/content`, so editorial changes do not require layout edits.
- **Designed for operators.** The stack ships with PostgreSQL, Redis, Traefik,
  health checks, migrations, backups and Make targets for day-to-day operation.

## 📦 What's inside

| Product | What it does | Where |
| --- | --- | --- |
| **Public website** | Next.js 16 marketing and product surface, content-driven sections, light-only public theme | [`apps/company`](apps/company) |
| **API / control plane** | Hono host, tRPC/OpenAPI routes, Better Auth sessions, WebSockets and Redis-backed runtime work | [`apps/api`](apps/api) |
| **Server engine** | Deployment services, Drizzle schema, Docker/Traefik integration, setup, backups, monitoring and gateway errors | [`packages/server`](packages/server) |
| **OpenAPI bridge** | Generates and serves an OpenAPI document from the tRPC router | [`packages/trpc-openapi`](packages/trpc-openapi) |
| **React components** | Accessible component library, documentation tooling and registry used by Company surfaces | [`packages/node`](packages/node) |
| **Runtime and operations** | Docker image, Compose stack, entrypoint roles, Make targets and install helpers | [`Dockerfile`](Dockerfile), [`docker-compose.yml`](docker-compose.yml), [`Makefile`](Makefile) |

## 🧱 Project support structure

The repository is organized as **support layers**. Each layer has one job and
depends only on the layer beneath it. This keeps the website, API and reusable
packages releasable without turning the workspace into one coupled application.

```mermaid
flowchart TB
  subgraph Interfaces["Interfaces"]
    WEB["Website (apps/company)"]
    API["API host (apps/api)"]
  end

  subgraph Platform["Platform domain"]
    SERVER["packages/server"]
    TRPC["packages/trpc-openapi"]
    REACT["packages/node (@company/react)"]
  end

  subgraph Runtime["Runtime support"]
    POSTGRES[("PostgreSQL")]
    REDIS[("Redis")]
    DOCKER["Docker Engine"]
    TRAEFIK["Traefik edge"]
  end

  WEB --> REACT
  WEB --> API
  API --> SERVER
  API --> TRPC
  SERVER --> POSTGRES
  API --> REDIS
  SERVER --> DOCKER
  TRAEFIK --> WEB
  TRAEFIK --> API
```

| Layer | Location | Owns | Depends on |
| --- | --- | --- | --- |
| **Interfaces** | `apps/company`, `apps/api` | Pages, HTTP surfaces, auth callbacks, WebSocket entrypoints | Platform domain packages |
| **Platform domain** | `packages/server`, `packages/trpc-openapi`, `packages/node` | Deployment logic, schema, API contracts, reusable UI | Runtime libraries only |
| **Runtime support** | `docker-compose.yml`, `Dockerfile`, `entrypoint.sh`, `Makefile` | Containers, startup roles, health checks, local/prod operation | Docker, PostgreSQL, Redis, Traefik |
| **Support tooling** | `scripts/`, `.github/`, `docker/` | Checks, automation, install helpers, CI support | Repository tools |

### Repository map

```text
company/
├── apps/
│   ├── company/                  # @company/website — Next.js public website (port 3000)
│   └── api/                      # @company/api — Hono API / control plane (port 4000)
├── packages/
│   ├── server/                   # @company/server — deployment engine, Drizzle schema, setup
│   ├── trpc-openapi/             # @company/trpc-openapi — tRPC to OpenAPI bridge
│   ├── node/                     # @company/react and related component tooling
│   └── github/                   # GitHub-related integration helpers
├── docker/                       # Deployment-tooling install helpers
├── scripts/                      # Repository and docs tooling
├── .github/                      # CI workflows, templates and support files
├── Dockerfile                    # Multi-target image (dev / platform roles)
├── entrypoint.sh                 # Runtime role selection: api | client | migrate | status
├── docker-compose.yml            # Stack: postgres, redis, traefik, client, api
├── Makefile                      # Thin wrapper over pnpm, Docker and scripts
├── .env.example                  # Environment template
├── package.json                  # Workspace scripts and package manager pin
├── pnpm-workspace.yaml           # Workspace and dependency catalog
└── pnpm-lock.yaml                # Root lockfile
```

### Dependency rules

1. Applications consume packages; packages never import applications.
2. Applications do not import each other. Shared behaviour belongs in a package.
3. The website talks to the backend through the `/api/*` rewrite and public API
   URL; it never opens a database or Redis connection.
4. Only the `api` role holds database and Redis credentials, applies migrations
   and owns backend startup. The `client` role serves the UI.
5. Secrets stay at the edge; they are provided through environment variables or
   secret files and must never be committed.
6. PostgreSQL and Redis remain on the internal Docker network; only the intended
   service ports are published.

### Data ownership

| Store | Owner | Contents |
| --- | --- | --- |
| PostgreSQL | `apps/api` / `packages/server` | Control-plane data: organizations, projects, environments, services, deployments, servers, domains and audit state |
| Redis | `apps/api` | Cache, BullMQ queues and coordination |
| `company-config` volume | API runtime / Traefik integration | Generated dynamic routing and edge configuration |
| Application volumes | Managed workloads | Data belonging to deployed applications and databases |

## 🖥️ Platform

| Path | Package | Role |
| --- | --- | --- |
| `apps/company` | `@company/website` | Public website: Next.js 16 App Router, Tailwind CSS v4, `@company/react` tokens, content in `lib/content` |
| `apps/api` | `@company/api` | API host: Hono on Node 24, tRPC/OpenAPI, Better Auth, WebSockets, Redis-backed workers |

| Package | Role |
| --- | --- |
| `@company/server` | Domain services, Drizzle schema and connection, Docker/Traefik setup, backups, monitoring and utilities |
| `@company/trpc-openapi` | tRPC ↔ OpenAPI adapter used by the API |
| `@company/react` | Accessible React component library and design-system tooling |

The root Compose stack runs five services: `postgres`, `redis`, `traefik`,
`client` and `api`. The client and API build the same image; only the API role
receives credentials and runs migrations.

## 🧰 Technology

| Area | Stack |
| --- | --- |
| Website | TypeScript 7, Next.js 16, React 19, Tailwind CSS 4 |
| API | Node.js 24, Hono, tRPC 11, OpenAPI, Better Auth, Zod |
| Data | PostgreSQL 16, Redis 7, Drizzle ORM, BullMQ |
| Deployment | Docker, Docker Compose, Traefik, Docker Engine / Swarm integration |
| UI system | `@company/react`, semantic tokens, accessible primitives |
| Quality | Biome, TypeScript, Vitest / package-level test runners, Changesets |

## ⚡ Quick start

### Prerequisites

- **Node.js 24.4+** and **pnpm 12** (`packageManager` pins `pnpm@12.18.0`)
- **Docker Engine** with the Compose plugin for the full stack
- **PostgreSQL** and **Redis** only for running the API directly on the host
- **Make** for the Docker and operations shortcuts

### Run the website locally

```bash
git clone https://github.com/skygenesisenterprise/company.git
cd company
pnpm install
pnpm web:dev
```

The website is available at [http://localhost:3000](http://localhost:3000). It
renders from `apps/company/lib/content` and does not require a database.

### Run the API locally

```bash
pnpm --filter @company/api dev
```

The API listens on [http://localhost:4000](http://localhost:4000). It expects
`DATABASE_URL`, `REDIS_URL` and `BETTER_AUTH_SECRET`; it refuses to boot with a
missing, short or well-known secret.

### Run the full stack with Docker

```bash
make docker-env      # creates .env with generated secrets
make docker-up       # build and start the prod stack
```

`make docker-up` builds and starts the production profile (single image, `client` + `api` roles). The direct Compose equivalent is `docker compose --profile prod up -d --build`. The
services require a profile, so a plain `docker compose up` starts nothing.

| Service | URL / Port | Notes |
| --- | --- | --- |
| Website (`client`) | [http://localhost:3000](http://localhost:3000), [http://localhost:80](http://localhost:80) | Also reachable at `http://dash.company.localhost`; port 80 is configurable with `COMPANY_DASH_PORT` |
| API (`api`) | [http://localhost:4000](http://localhost:4000) | tRPC, OpenAPI, auth and WebSocket connections |
| Traefik | [http://localhost:80](http://localhost:80) | Edge router for the stack |
| PostgreSQL | internal only | Reachable on the `company-internal` network |
| Redis | internal only | Reachable on the `company-internal` network |

Useful operations:

```bash
make docker-ps
make docker-logs
make logs SERVICE=api
make docker-down
```

`make docker-down` stops the selected product and preserves volumes. Do not
remove volumes if your database or deployed workload data must survive a restart.

## 🛠️ Development

```bash
pnpm install
```

| Command | What it runs |
| --- | --- |
| `pnpm web:dev` | Website in development mode (port 3000) |
| `pnpm web:build` | Production build of the website |
| `pnpm --filter @company/api dev` | API in watch mode (port 4000) |
| `pnpm --filter @company/server build` | Build the server engine package |
| `pnpm --filter @company/react dev` | Start the component documentation site |
| `pnpm --filter @company/website test` | Run the website test suite |
| `pnpm typecheck` | Type-check every workspace package |
| `pnpm lint` | Lint the workspace with Biome |
| `pnpm format-and-lint:fix` | Apply automatic lint and format fixes |
| `pnpm changeset` | Record a changeset for a published package |

### Package-focused work

```bash
pnpm --filter @company/server build
pnpm --filter @company/trpc-openapi build
pnpm --filter @company/react check
```

Use the narrowest command that proves the change. For package changes, run the
package's own checks; for cross-cutting changes, run `pnpm typecheck`.

## 🚀 Deployment

### Docker image and roles

The root Dockerfile builds the platform image used by both application
containers. The runtime role is selected by `COMPANY_ROLE`:

| Role | Purpose |
| --- | --- |
| `client` | Runs the Next.js website |
| `api` | Runs the API, waits for PostgreSQL and applies migrations when enabled |
| `migrate` | Runs migrations as a one-shot job and exits |
| `healthcheck` | Probes the selected role for Docker health checks |

The Makefile uses a single image (`ghcr.io/skygenesisenterprise/company`) for both services/roles. `docker-up` runs the prod profile; `docker-dev` runs the dev profile with hot reload.

### Configuration

Start from [`.env.example`](.env.example) or generate a local file with
`make docker-env`.

| Variable | Purpose |
| --- | --- |
| `POSTGRES_PASSWORD` | PostgreSQL password used by the stack |
| `REDIS_PASSWORD` | Redis password used by the stack |
| `BETTER_AUTH_SECRET` | Auth/session secret; required and must not be weak or placeholder |
| `NEXT_PUBLIC_API_URL` | Browser-facing API origin used for WebSocket connections |
| `BETTER_AUTH_URL` / `BETTER_AUTH_TRUSTED_ORIGINS` | Auth origin and trusted browser origins |
| `COMPANY_PORT` / `COMPANY_DASH_PORT` | Published website ports (container listens on 3000) |
| `COMPANY_API_PORT` | Published API port (container listens on 4000) |

Secrets belong only in `.env` files or a deployment secret store. Never commit
credentials, tokens or customer data.

## 📈 Operations

- **Health checks** — `entrypoint.sh healthcheck` probes the active container
  role (`client`, `api` or status).
- **Structured logs** — `make docker-logs` follows the stack, or
  `make logs SERVICE=api` for one service.
- **Migrations** — applied by the `api` role at startup by default; run them as a
  one-shot job with `make migrate`.
- **Backups** — `make backup` creates a PostgreSQL dump and `make restore FILE=...`
  restores one.
- **Updates** — `make update` pulls the latest revision, refreshes images and
  restarts the selected product.
- **Diagnostics** — `make doctor` checks Docker, configuration, product selection
  and volumes.
- **Development stack** — `make docker-dev` runs the containerized dev
  profile with hot reload.

```bash
make help
make status
make doctor
make restart
```

## 📚 Documentation and support

| Resource | Link |
| --- | --- |
| Repository | [github.com/skygenesisenterprise/company](https://github.com/skygenesisenterprise/company) |
| Issues | [GitHub Issues](https://github.com/skygenesisenterprise/company/issues) |
| Discussions | [GitHub Discussions](https://github.com/skygenesisenterprise/company/discussions) |
| Security policy | [`SECURITY.md`](SECURITY.md) |
| Contribution guide | [`AGENTS.md`](AGENTS.md) / [`Governance.md`](Governance.md) |
| Code of conduct | [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) |
| Server package | [`packages/server/README.md`](packages/server/README.md) |
| React package | [`packages/node/README.md`](packages/node/README.md) |

### Common questions

| Question | Answer |
| --- | --- |
| Do I need Docker to work on the website? | No. `pnpm web:dev` runs the website locally from content files. Docker is needed for the full stack, PostgreSQL, Redis and Traefik. |
| Where does homepage content live? | In `apps/company/lib/content/`. Components read from those modules instead of hard-coding copy. |
| Why is the public site light-only? | The root layout pins the light design-system mode so the public site renders consistent token values regardless of OS theme. |
| Which Node and pnpm versions should I use? | Node `^24.4.0` and pnpm `12.18.0`, as declared by the root `package.json`. |
| Which package contains deployment logic? | `packages/server` (`@company/server`) contains the deployment services, schema, Docker/Traefik integration and backups. |

### Common checks

| Symptom | First place to look |
| --- | --- |
| `docker compose up` starts nothing | Compose services require a profile; use `make docker-up` (prod) or `make docker-dev` (dev). |
| The API refuses to start | Missing or weak `POSTGRES_PASSWORD`, `REDIS_PASSWORD`, or `BETTER_AUTH_SECRET` in `.env`. |
| The dashboard loads but auth/WebSockets fail | Check `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_URL` and `BETTER_AUTH_TRUSTED_ORIGINS`; the browser API URL is baked in at build time. |
| A port is already in use | Check `COMPANY_PORT`, `COMPANY_DASH_PORT`, `COMPANY_API_PORT`, 80, 443 and 8080. |
| A local API cannot connect to data services | Verify `DATABASE_URL` and `REDIS_URL` point to reachable PostgreSQL and Redis instances. |
| Package changes are not picked up | Rebuild the affected package (`pnpm --filter <pkg> build`) or restart the dev process. |

## 🤝 Contributing

Contributions are welcome. Read the [Code of Conduct](CODE_OF_CONDUCT.md) and
[Governance](Governance.md) before participating. Keep pull requests focused,
use Conventional Commits, and add a changeset for user-facing changes to a
published package.

```bash
pnpm lint
pnpm typecheck
pnpm --filter @company/website test
```

Please never paste credentials, tokens or customer data into an issue or pull
request.

## 🔒 Security

Do not report vulnerabilities in public issues. Follow the private reporting
instructions in [`SECURITY.md`](SECURITY.md).

## 📄 License

This repository is licensed under the [Apache License 2.0](LICENSE). Some
packages may carry their own license; check the relevant package before
redistributing it.

---

<div align="center">

Maintained by [Sky Genesis Enterprise](https://skygenesisenterprise.com).

</div>
