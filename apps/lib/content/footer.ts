import { links } from "./site";

/**
 * Central, strongly typed footer configuration.
 * Every destination is defined once and validated by tests. Disabled links
 * and empty groups stay in this file for future features, then get filtered
 * before anything renders.
 */

export type FooterTone = "operational" | "warning" | "critical" | "neutral";

export type FooterLink = {
	label: string;
	href: string;
	external?: boolean;
	badge?: string;
	enabled?: boolean;
};

export type FooterGroup = {
	title: string;
	links: FooterLink[];
};

export type FooterColumn = {
	groups: FooterGroup[];
};

export type FooterSocialLink = {
	name: string;
	href?: string;
	icon: "github" | "discord" | "x" | "twitch" | "slack";
};

export type FooterStatusValue =
	| "operational"
	| "degraded_performance"
	| "partial_outage"
	| "major_outage"
	| "under_maintenance"
	| "unknown";

export const footerBrand = {
	name: "Sky Genesis Enterprise",
	description:
		"Building open technologies for a more independent digital future.",
} as const;

export const footerSocials: FooterSocialLink[] = [
	{ name: "GitHub", href: links.githubOrg, icon: "github" },
	{ name: "Discord", href: links.discord, icon: "discord" },
];

export const footerColumns: FooterColumn[] = [
	{
		groups: [
			{
				title: "Products",
				links: [
					{ label: "Notploy", href: "/products/notploy" },
					{ label: "Aether Office", href: "/products/aether-office" },
					{ label: "ZenthCloud", href: "/products/zenthcloud" },
					{ label: "Giteria", href: "/products/giteria" },
					{ label: "Nocker", href: "/products/nocker" },
					{ label: "View all products", href: "/products" },
				],
			},
		],
	},
	{
		groups: [
			{
				title: "Developers",
				links: [
					{ label: "Documentation", href: "/developers/documentation" },
					{ label: "GitHub", href: links.githubOrg, external: true },
					{ label: "Open Source", href: "/open-source" },
					{ label: "Developer Tools", href: "/developers/cli-tools" },
					{ label: "Contributing", href: "/developers/contributing" },
				],
			},
		],
	},
	{
		groups: [
			{
				title: "Resources",
				links: [
					{ label: "Blog", href: "/resources/blog" },
					{ label: "Support", href: "/resources/help" },
					{ label: "Community", href: "/resources/community" },
					{ label: "System Status", href: "/resources/status" },
					{ label: "Security", href: "/resources/security" },
				],
			},
		],
	},
	{
		groups: [
			{
				title: "Company",
				links: [
					{ label: "About", href: "/company/about" },
					{ label: "Mission", href: "/company/mission" },
					{ label: "Values", href: "/company/values" },
					{ label: "Careers", href: "/company/careers" },
					{ label: "Contact", href: "/company/contact" },
				],
			},
		],
	},
];

export const footerLegalLinks: FooterLink[] = [
	{ label: "Legal Notice", href: "/legal/legal-notice" },
	{ label: "Terms of Service", href: "/legal/terms" },
	{ label: "Privacy Policy", href: "/legal/privacy" },
	{ label: "Cookie Policy", href: "/legal/cookies" },
	{ label: "Acceptable Use", href: "/legal/acceptable-use" },
];

export const footerLegal = {
	copyrightHolder: "Sky Genesis Enterprise",
} as const;

export const footerStatus = {
	pageUrl: links.status,
	endpoint: "https://status.skygenesisenterprise.com/api/v1/pages/company/status",
	fallbackLabel: "System Status",
} as const;

const STATUS_META: Record<FooterStatusValue, { label: string; tone: FooterTone }> = {
	operational: { label: "All systems operational", tone: "operational" },
	degraded_performance: { label: "Degraded performance", tone: "warning" },
	partial_outage: { label: "Partial outage", tone: "critical" },
	major_outage: { label: "Major outage", tone: "critical" },
	under_maintenance: { label: "Maintenance", tone: "warning" },
	unknown: { label: footerStatus.fallbackLabel, tone: "neutral" },
};

export function getStatusMeta(status?: string | null): { label: string; tone: FooterTone } {
	if (status && status in STATUS_META) return STATUS_META[status as FooterStatusValue];
	return STATUS_META.unknown;
}

/** Validate a semantic version string from release metadata. */
export function parseReleaseVersion(value: unknown): string | null {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	if (!/^v?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(trimmed)) return null;
	return trimmed.replace(/^v/, "");
}

export function formatFooterRelease(version: string | null): string {
	return version ? `v${version} ↗` : "Latest release ↗";
}

export const footerRelease = {
	latestUrl: `${links.notployRepo}/releases/latest`,
	label: "Latest release",
	applicationPackagePath: "apps/package.json",
} as const;

/** Remove disabled links and links with no valid destination. */
export function filterFooterLinks(linksToFilter: FooterLink[]): FooterLink[] {
	return linksToFilter.filter(
		(item) =>
			item.enabled !== false &&
			item.label.trim().length > 0 &&
			item.href.trim().length > 0 &&
			item.href.trim() !== "#",
	);
}

/** Remove disabled links, empty groups and empty columns before rendering. */
export function getVisibleFooterColumns(
	columns: FooterColumn[] = footerColumns,
): FooterColumn[] {
	return columns
		.map((column) => ({
			groups: column.groups
				.map((group) => ({
					title: group.title,
					links: filterFooterLinks(group.links),
				}))
				.filter((group) => group.title.trim().length > 0 && group.links.length > 0),
		}))
		.filter((column) => column.groups.length > 0);
}

/** Flatten the visible groups in the order used by the mobile accordion. */
export function getVisibleFooterGroups(
	columns: FooterColumn[] = footerColumns,
): FooterGroup[] {
	return getVisibleFooterColumns(columns).flatMap((column) => column.groups);
}

/** Every visible destination, for route validation in tests. */
export function collectFooterLinks(
	columns: FooterColumn[] = footerColumns,
): FooterLink[] {
	const groups = getVisibleFooterGroups(columns);
	return [
		...groups.flatMap((group) => group.links),
		...footerLegalLinks,
		...footerSocials
			.filter((social): social is FooterSocialLink & { href: string } => Boolean(social.href))
			.map((social) => ({ label: social.name, href: social.href, external: true })),
	];
}
