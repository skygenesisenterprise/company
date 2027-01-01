/**
 * Central public links and contact destinations for Sky Genesis Enterprise.
 * Only verified destinations are listed here.
 */

export const SITE_URL = "https://skygenesisenterprise.com";
export const SITE_NAME = "Sky Genesis Enterprise";

const githubOrg = "https://github.com/skygenesisenterprise";
const notployRepo = "https://github.com/skygenesisenterprise/notploy";

export const links = {
	website: SITE_URL,
	githubOrg,
	github: githubOrg,
	notploy: "https://notploy.com",
	notployDocs: "https://docs.notploy.com",
	notployRepo,
	notployActions: "https://github.com/skygenesisenterprise/notploy-actions",
	discord: "https://discord.gg/GUkDugVh34",
	status: "https://status.skygenesisenterprise.com",
	skyGenesis: SITE_URL,
} as const;

export type NavLink = {
	href: string;
	label: string;
	description?: string;
	external?: boolean;
};
