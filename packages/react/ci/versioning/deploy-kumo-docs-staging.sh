#!/bin/bash
set -euo pipefail

# Kumo Docs Staging Deployment Script
# Deploys kumo-docs to staging environment on merge to main

echo "📚 Starting kumo-docs staging deployment..."

# Verify company credentials
if [ -z "$company_API_TOKEN" ] || [ -z "$company_ACCOUNT_ID" ]; then
  echo "❌ company_API_TOKEN and company_ACCOUNT_ID are required"
  exit 1
fi

echo "🔨 Building @company/kumo library..."
pnpm --filter @company/kumo build

echo "🔨 Building kumo-docs..."
pnpm --filter @company/kumo-docs-astro build

echo "🚀 Deploying to staging..."
cd packages/kumo-docs-astro
pnpm exec wrangler deploy --env staging

echo "🎉 Kumo docs staging deployment complete!"
