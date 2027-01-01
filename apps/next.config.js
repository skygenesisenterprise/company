// Static export target for GitHub Pages. The Docker image builds the standalone
// server output, so API routes (contact, OG image) stay available there while
// the Pages build is plain HTML.
const path = require("node:path");

const isStaticExport = process.env.NEXT_OUTPUT === "export";
const basePath = process.env.NEXT_BASE_PATH ?? "";

// The monorepo has a single pnpm workspace at the repository root, so the
// standalone trace root is the repository root (parent of apps/).
const tracingRoot = path.join(__dirname, "..");

/** @type {import('next').NextConfig} */
const nextConfig = {
	output: isStaticExport ? "export" : "standalone",
	basePath,
	trailingSlash: isStaticExport,
	...(isStaticExport
		? {}
		: {
				outputFileTracingRoot: tracingRoot,
				outputFileTracingIncludes: {
					"/**": [
						// Relative to `dir` (apps/): Next resolves includes with
						// path.join(dir, file), so absolute paths would be mangled.
						"../node_modules/.pnpm/@swc+helpers@*/node_modules/@swc/helpers/**",
					],
				},
				async redirects() {
					/**
					 * Retired routes from the previous (PaaS) information architecture.
					 * Every public URL keeps a destination in the new catalogue.
					 * Static exports cannot serve redirects; see docs/operations/deployment.md.
					 */
					return [
						{ source: "/self", destination: "/products", permanent: true },
						{ source: "/products/security", destination: "/products", permanent: true },
						{ source: "/products/email-hosting", destination: "/products", permanent: true },
						{ source: "/platform", destination: "/products", permanent: true },
						{ source: "/capabilities", destination: "/products", permanent: true },
						{ source: "/use-cases", destination: "/solutions", permanent: true },
						{ source: "/enterprise", destination: "/solutions/enterprise", permanent: true },
						{ source: "/contact", destination: "/company/contact", permanent: true },
						{ source: "/partners", destination: "/company/partners", permanent: true },
						{ source: "/jobs", destination: "/company/careers", permanent: true },
						{ source: "/trust", destination: "/company/about", permanent: true },
						{ source: "/privacy", destination: "/legal/privacy", permanent: true },
						{ source: "/terms", destination: "/legal/terms", permanent: true },
						{ source: "/terms-of-service", destination: "/legal/terms", permanent: true },
						{ source: "/industries", destination: "/solutions", permanent: true },
						{ source: "/industries/:slug", destination: "/solutions/enterprise", permanent: true },
						{ source: "/features", destination: "/products", permanent: true },
						{ source: "/features/:slug", destination: "/products", permanent: true },
						{ source: "/comparison", destination: "/products", permanent: true },
						{ source: "/integrations", destination: "/developers/api", permanent: true },
						{ source: "/community", destination: "/company/contact", permanent: true },
						{ source: "/deploy-ai", destination: "/solutions", permanent: true },
						{ source: "/sandbox-software", destination: "/solutions/technology", permanent: true },
						{ source: "/self-hosted-paas", destination: "/products", permanent: true },
						{ source: "/lp/deployment-platform", destination: "/products", permanent: true },
						{ source: "/dokploy-vs-:slug", destination: "/products", permanent: true },
						{ source: "/pricing", destination: "/products", permanent: true },
						{ source: "/templates", destination: "/products", permanent: true },
						{ source: "/templates/:path*", destination: "/products", permanent: true },
						{ source: "/infrastructure", destination: "/products", permanent: true },
						{ source: "/infrastructure/:slug", destination: "/products", permanent: true },
						{ source: "/cloud", destination: "/products/zenthcloud", permanent: true },
						{ source: "/self-hosted", destination: "/products", permanent: true },
						{ source: "/get-started", destination: "/products", permanent: true },
					];
				},
			}),
	images: {
		...(isStaticExport ? { unoptimized: true } : {}),
	},
};

module.exports = nextConfig;
