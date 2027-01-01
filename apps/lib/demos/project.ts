import type { DemoEnvironment, EnvironmentId } from "./types";

export const DEMO_ENVIRONMENTS: DemoEnvironment[] = [
	{ id: "production", label: "Production", short: "prod" },
	{ id: "staging", label: "Staging", short: "stg" },
	{ id: "development", label: "Development", short: "dev" },
];

export const demoProject = {
	organisation: "Sky Genesis Enterprise",
	project: "Company Website",
	slug: "company",
	repository: "skygenesisenterprise/company",
	domain: "skygenesisenterprise.com",
	environment: "Production",
	framework: "Next.js",
	deployment: "Docker",
	gitProvider: "GitHub",
	label: "Interactive demo",
	note: "Illustrative data for the Sky Genesis Enterprise corporate website scenario. All services and metrics are simulated; no real infrastructure, credentials or production logs are used.",
} as const;

export function getEnvironment(id: EnvironmentId): DemoEnvironment {
	return DEMO_ENVIRONMENTS.find((environment) => environment.id === id) ?? DEMO_ENVIRONMENTS[0];
}
