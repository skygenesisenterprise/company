import { getProductBySlug } from "./products";
import { openSourceSection } from "./home";
import { links } from "./site";

/**
 * Server-side GitHub activity for the corporate homepage.
 *
 * Uses only public GitHub API endpoints. Optional `GITHUB_TOKEN` stays on the
 * server. The homepage never depends on GitHub availability: failures return
 * curated repository links without metrics or placeholder numbers.
 */

export interface OpenSourceRepositoryView {
	repo: string;
	productName: string;
	productHref: string;
	href: string;
	description: string;
	language: string | null;
	stars: number | null;
	license: string | null;
}

export interface OpenSourceMetricsView {
	publicRepositories: number;
	totalStars: number | null;
}

export interface OpenSourceActivity {
	repositories: OpenSourceRepositoryView[];
	metrics: OpenSourceMetricsView | null;
}

type GitHubOrg = {
	public_repos?: unknown;
};

type GitHubRepo = {
	name?: unknown;
	description?: unknown;
	language?: unknown;
	stargazers_count?: unknown;
	license?: { spdx_id?: unknown } | null;
};

const API_ROOT = "https://api.github.com";
const REQUEST_TIMEOUT_MS = 3500;
const ORG = "skygenesisenterprise";

async function githubJson<T>(path: string): Promise<T | null> {
	const headers: Record<string, string> = {
		Accept: "application/vnd.github+json",
		"User-Agent": "skygenesisenterprise-company-website",
	};
	const token = process.env.GITHUB_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;

	try {
		const response = await fetch(`${API_ROOT}${path}`, {
			headers,
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
			cache: "force-cache",
		});
		if (!response.ok) return null;
		return (await response.json()) as T;
	} catch {
		return null;
	}
}

function formatFallbackDescription(repo: string, productSlug: string): string {
	const product = getProductBySlug(productSlug);
	if (repo === "aether-meet") return "Aether Meet is the meeting and video collaboration project in the Aether Office family.";
	if (repo === "aether-identity") return "Aether Identity is an open identity and access management project in the Aether family.";
	return product?.description ?? `${repo} is a public project from the Sky Genesis Enterprise organisation.`;
}

export async function getOpenSourceActivity(): Promise<OpenSourceActivity> {
	const [org, repoList] = await Promise.all([
		githubJson<GitHubOrg>(`/orgs/${ORG}`),
		githubJson<GitHubRepo[]>(`/orgs/${ORG}/repos?per_page=100&sort=updated`),
	]);

	const repos = Array.isArray(repoList) ? repoList : [];
	const reposByName = new Map<string, GitHubRepo>();
	for (const repo of repos) {
		if (typeof repo.name === "string") reposByName.set(repo.name, repo);
	}

	const publicRepositories =
		typeof org?.public_repos === "number" && Number.isFinite(org.public_repos)
			? org.public_repos
			: null;

	let metrics: OpenSourceMetricsView | null = null;
	if (publicRepositories !== null) {
		const completeSample = repos.length >= publicRepositories;
		const knownStars = repos.filter((repo) => typeof repo.stargazers_count === "number");
		const totalStars = completeSample
			? knownStars.reduce((total, repo) => total + (repo.stargazers_count as number), 0)
			: null;
		metrics = { publicRepositories, totalStars };
	}

	const repositories: OpenSourceRepositoryView[] = openSourceSection.featuredRepositories.map(
		({ repo, productSlug }) => {
			const product = getProductBySlug(productSlug);
			const data = reposByName.get(repo);
			const description =
				typeof data?.description === "string" && data.description.trim().length > 0
					? data.description.trim()
					: formatFallbackDescription(repo, productSlug);
			const license =
				data?.license && typeof data.license.spdx_id === "string" && data.license.spdx_id !== "NOASSERTION"
					? data.license.spdx_id
					: null;
			return {
				repo,
				productName: product?.name ?? "Sky Genesis Enterprise",
				productHref: product?.canonicalPath ?? "/open-source",
				href: `${links.githubOrg}/${repo}`,
				description,
				language: typeof data?.language === "string" ? data.language : null,
				stars: typeof data?.stargazers_count === "number" ? data.stargazers_count : null,
				license,
			};
		},
	);

	return { repositories, metrics };
}
