# syntax=docker/dockerfile:1

# Sky Genesis Enterprise website (apps/) — prod (`runner`) and dev (`dev`).
# Build context: repository root.
#
#   docker build -t sge-website .
#   docker run --rm -p 3000:80 sge-website
#   docker compose --profile prod up -d --build
#   docker compose --profile dev up --build

FROM node:24.4.0-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME/bin:$PNPM_HOME:$PATH"
ARG PNPM_VERSION=12.23.0
RUN npm install --global pnpm@${PNPM_VERSION}
WORKDIR /app

# ---------------------------------------------------------------------------
# Dependencies
# ---------------------------------------------------------------------------
FROM base AS deps
COPY . .
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile --filter=@company/website... --ignore-scripts

# ---------------------------------------------------------------------------
# Build (Next.js standalone output)
# ---------------------------------------------------------------------------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/node_modules ./apps/node_modules
COPY --from=deps /app/packages/react/packages/react/node_modules ./packages/react/packages/react/node_modules
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_OUTPUT=standalone

ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_OPENPANEL_CLIENT_ID
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_OPENPANEL_CLIENT_ID=$NEXT_PUBLIC_OPENPANEL_CLIENT_ID

# The website imports @company/react, whose dist/ is excluded from the build
# context by .dockerignore. Build its CSS and JS from source first.
RUN pnpm --filter=@company/react exec sh -c "tsx scripts/css-build.ts && node scripts/run-pack.mjs"
RUN pnpm --filter=@company/website run build

# ---------------------------------------------------------------------------
# Development (Next.js dev server, hot reload)
# ---------------------------------------------------------------------------
FROM base AS dev
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile --filter=@company/website... --ignore-scripts
RUN pnpm --filter=@company/react exec sh -c "tsx scripts/css-build.ts && node scripts/run-pack.mjs"

ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_OPENPANEL_CLIENT_ID
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_OPENPANEL_CLIENT_ID=$NEXT_PUBLIC_OPENPANEL_CLIENT_ID

WORKDIR /app/apps
EXPOSE 3000
ENV NODE_ENV=development
ENV NEXT_TELEMETRY_DISABLED=1
CMD ["sh", "-c", "pnpm --filter=@company/website exec next dev --hostname 0.0.0.0 --port ${PORT:-3000}"]

# ---------------------------------------------------------------------------
# Runtime (Next.js standalone server + nginx + supervisor)
# ---------------------------------------------------------------------------
FROM node:24.4.0-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates nginx supervisor \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system --gid 1001 nodejs \
    && useradd --system --uid 1001 --gid nodejs nextjs \
    && rm -f /etc/nginx/sites-enabled/default

# Preserve the standalone workspace layout so server.js resolves its traced
# node_modules from the workspace root. .next/static and public are not traced.
COPY --from=builder --chown=nextjs:nodejs /app/apps/.next/standalone/ ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/.next/static ./apps/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/public ./apps/public

COPY apps/nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=0755 entrypoint.sh /usr/local/bin/entrypoint.sh

WORKDIR /app/apps
EXPOSE 80 3000
ENV PORT=80

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||80)+'/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
