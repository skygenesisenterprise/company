import type { DemoDeployment, DeploymentStatus, EnvironmentId } from "./types";

export const DEPLOYMENT_STEPS = [
	"Receiving Git event",
	"Fetching repository",
	"Preparing build environment",
	"Building container image",
	"Publishing image",
	"Updating application containers",
	"Running health checks",
	"Updating routing",
	"Deployment completed",
] as const;

export const DEMO_DEPLOYMENTS: DemoDeployment[] = [
	{
		id: "dep-1042",
		serviceId: "company-web",
		serviceName: "company-web",
		commit: "2f4c1a9",
		branch: "main",
		environmentId: "production",
		status: "successful",
		duration: "1m 12s",
		buildMethod: "Docker",
		createdAt: "Today · 12:04",
		author: "Sky Genesis Enterprise",
	},
	{
		id: "dep-1041",
		serviceId: "company-api",
		serviceName: "company-api",
		commit: "7b91c44",
		branch: "main",
		environmentId: "production",
		status: "successful",
		duration: "48s",
		buildMethod: "Docker",
		createdAt: "Today · 12:04",
		author: "Sky Genesis Enterprise",
	},
	{
		id: "dep-1040",
		serviceId: "company-worker",
		serviceName: "company-worker",
		commit: "8c02d31",
		branch: "main",
		environmentId: "production",
		status: "building",
		duration: "running",
		buildMethod: "Docker",
		createdAt: "Today · 12:12",
		author: "Sky Genesis Enterprise",
	},
	{
		id: "dep-1039",
		serviceId: "stg-company-api",
		serviceName: "company-api",
		commit: "1e77b90",
		branch: "feat/notifications",
		environmentId: "staging",
		status: "successful",
		duration: "56s",
		buildMethod: "Docker",
		createdAt: "Today · 11:38",
		author: "Sky Genesis Enterprise",
	},
	{
		id: "dep-1038",
		serviceId: "stg-company-web",
		serviceName: "company-web",
		commit: "9a1f0c2",
		branch: "feat/notifications",
		environmentId: "staging",
		status: "successful",
		duration: "1m 04s",
		buildMethod: "Docker",
		createdAt: "Today · 11:38",
		author: "Sky Genesis Enterprise",
	},
	{
		id: "dep-1037",
		serviceId: "dev-company-api",
		serviceName: "company-api",
		commit: "d41a3e7",
		branch: "feat/notifications",
		environmentId: "development",
		status: "running",
		duration: "36s",
		buildMethod: "Docker",
		createdAt: "Today · 09:20",
		author: "Sky Genesis Enterprise",
	},
];

export function getDeploymentsForEnvironment(environmentId: EnvironmentId): DemoDeployment[] {
	return DEMO_DEPLOYMENTS.filter((deployment) => deployment.environmentId === environmentId);
}

export function deploymentStatusLabel(status: DeploymentStatus): string {
	switch (status) {
		case "queued":
			return "Queued";
		case "building":
			return "Building";
		case "deploying":
			return "Deploying";
		case "running":
			return "Running";
		case "successful":
			return "Successful";
		case "failed":
			return "Failed";
	}
}
