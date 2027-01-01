import type { DemoService, EnvironmentId, ServiceStatus, ServiceType } from "./types";

export const DEMO_SERVICES: DemoService[] = [
	{
		id: "company-proxy",
		name: "company-proxy",
		type: "proxy",
		technology: "Traefik",
		runtime: "Docker container",
		environmentId: "production",
		serverId: "production-01",
		status: "running",
		port: 443,
		image: "traefik:v3",
		cpu: 4,
		memory: 184,
		lastDeployment: "2d ago",
		description: "Reverse proxy for domains, TLS certificates and internal routing.",
	},
	{
		id: "company-web",
		name: "company-web",
		type: "application",
		technology: "Next.js",
		runtime: "Node.js",
		environmentId: "production",
		serverId: "production-01",
		status: "running",
		domain: "skygenesisenterprise.com",
		port: 3000,
		image: "ghcr.io/skygenesisenterprise/company-web:2f4c1a9",
		cpu: 22,
		memory: 612,
		lastDeployment: "12m ago",
		description: "Corporate website for Sky Genesis Enterprise, built with Next.js and deployed with Docker.",
	},
	{
		id: "company-api",
		name: "company-api",
		type: "application",
		technology: "Go",
		runtime: "Go binary",
		environmentId: "production",
		serverId: "production-02",
		status: "running",
		domain: "api.skygenesisenterprise.com",
		port: 8080,
		image: "ghcr.io/skygenesisenterprise/company-api:7b91c44",
		cpu: 31,
		memory: 420,
		lastDeployment: "12m ago",
		description: "Contact and content API for the corporate website.",
	},
	{
		id: "company-worker",
		name: "company-worker",
		type: "worker",
		technology: "Go",
		runtime: "Go binary",
		environmentId: "production",
		serverId: "production-02",
		status: "building",
		image: "ghcr.io/skygenesisenterprise/company-worker:8c02d31",
		cpu: 18,
		memory: 286,
		lastDeployment: "building now",
		description: "Background worker for contact notifications and scheduled content tasks.",
	},
	{
		id: "company-postgres",
		name: "company-postgres",
		type: "database",
		technology: "PostgreSQL 17",
		runtime: "Docker container",
		environmentId: "production",
		serverId: "production-01",
		status: "running",
		image: "postgres:17-alpine",
		cpu: 9,
		memory: 752,
		lastDeployment: "11d ago",
		description: "Primary relational database with a persistent volume and daily backup.",
	},
	{
		id: "company-cache",
		name: "company-cache",
		type: "database",
		technology: "Valkey 8",
		runtime: "Docker container",
		environmentId: "production",
		serverId: "production-01",
		status: "running",
		image: "valkey/valkey:8-alpine",
		cpu: 3,
		memory: 142,
		lastDeployment: "11d ago",
		description: "In-memory cache and short-lived session store.",
	},
	{
		id: "company-queue",
		name: "company-queue",
		type: "database",
		technology: "RabbitMQ 4",
		runtime: "Docker container",
		environmentId: "production",
		serverId: "production-02",
		status: "running",
		image: "rabbitmq:4-management-alpine",
		cpu: 6,
		memory: 318,
		lastDeployment: "5d ago",
		description: "Message broker between the API and background workers.",
	},
	{
		id: "company-storage",
		name: "company-storage",
		type: "storage",
		technology: "Docker volume",
		runtime: "Persistent volume",
		environmentId: "production",
		serverId: "production-01",
		status: "running",
		image: "company-uploads volume",
		cpu: 1,
		memory: 64,
		lastDeployment: "11d ago",
		description: "Persistent volume for generated assets and build cache.",
	},
	{
		id: "stg-company-web",
		name: "company-web",
		type: "application",
		technology: "Next.js",
		runtime: "Node.js",
		environmentId: "staging",
		serverId: "staging-01",
		status: "running",
		domain: "staging.skygenesisenterprise.com",
		port: 3000,
		image: "ghcr.io/skygenesisenterprise/company-web:9a1f0c2",
		cpu: 8,
		memory: 304,
		lastDeployment: "38m ago",
		description: "Staging web application for release validation.",
	},
	{
		id: "stg-company-api",
		name: "company-api",
		type: "application",
		technology: "Go",
		runtime: "Go binary",
		environmentId: "staging",
		serverId: "staging-01",
		status: "running",
		domain: "staging-api.skygenesisenterprise.com",
		port: 8080,
		image: "ghcr.io/skygenesisenterprise/company-api:1e77b90",
		cpu: 12,
		memory: 248,
		lastDeployment: "38m ago",
		description: "Staging API for the feat/notifications branch.",
	},
	{
		id: "stg-company-postgres",
		name: "company-postgres",
		type: "database",
		technology: "PostgreSQL 17",
		runtime: "Docker container",
		environmentId: "staging",
		serverId: "staging-01",
		status: "running",
		image: "postgres:17-alpine",
		cpu: 3,
		memory: 196,
		lastDeployment: "9d ago",
		description: "Staging database with isolated sample data.",
	},
	{
		id: "stg-company-cache",
		name: "company-cache",
		type: "database",
		technology: "Valkey 8",
		runtime: "Docker container",
		environmentId: "staging",
		serverId: "staging-01",
		status: "running",
		image: "valkey/valkey:8-alpine",
		cpu: 1,
		memory: 72,
		lastDeployment: "9d ago",
		description: "Staging cache for the API.",
	},
	{
		id: "dev-company-web",
		name: "company-web",
		type: "application",
		technology: "Next.js",
		runtime: "Node.js",
		environmentId: "development",
		serverId: "development-01",
		status: "running",
		domain: "dev.skygenesisenterprise.com",
		port: 3000,
		image: "ghcr.io/skygenesisenterprise/company-web:dev",
		cpu: 5,
		memory: 212,
		lastDeployment: "3h ago",
		description: "Development web application for local feature work.",
	},
	{
		id: "dev-company-api",
		name: "company-api",
		type: "application",
		technology: "Go",
		runtime: "Go binary",
		environmentId: "development",
		serverId: "development-01",
		status: "running",
		domain: "dev-api.skygenesisenterprise.com",
		port: 8080,
		image: "ghcr.io/skygenesisenterprise/company-api:dev",
		cpu: 7,
		memory: 164,
		lastDeployment: "3h ago",
		description: "Development API with hot reload.",
	},
];

export function getServicesForEnvironment(environmentId: EnvironmentId): DemoService[] {
	return DEMO_SERVICES.filter((service) => service.environmentId === environmentId);
}

export function getServiceByKey(environmentId: EnvironmentId, name: string): DemoService | undefined {
	return DEMO_SERVICES.find(
		(service) => service.environmentId === environmentId && service.name === name,
	);
}

export function getDefaultServiceId(environmentId: EnvironmentId): string {
	return getServicesForEnvironment(environmentId)[0]?.id ?? DEMO_SERVICES[0].id;
}

export function statusLabel(status: ServiceStatus): string {
	switch (status) {
		case "running":
			return "Running";
		case "building":
			return "Building";
		case "deploying":
			return "Deploying";
		case "stopped":
			return "Stopped";
		case "failed":
			return "Failed";
	}
}

export function typeLabel(type: ServiceType): string {
	switch (type) {
		case "application":
			return "Application";
		case "compose":
			return "Docker Compose";
		case "database":
			return "Database";
		case "worker":
			return "Background worker";
		case "proxy":
			return "Reverse proxy";
		case "storage":
			return "Persistent storage";
	}
}
