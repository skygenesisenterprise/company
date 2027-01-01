/**
 * Optional editorial content for the homepage.
 *
 * Sections stay hidden until validated content exists in these arrays. This
 * keeps future company news, videos and behind-the-scenes updates maintainable
 * without adding a CMS, a database or empty placeholder cards.
 */

export interface NewsEntry {
	id: string;
	title: string;
	description: string;
	publishedAt: string;
	category: string;
	href: string;
	image?: string;
}

export interface LifeEntry {
	id: string;
	title: string;
	description: string;
	href: string;
	kind: "video" | "article" | "event";
	publishedAt?: string;
}

/** Add only published and validated corporate articles. Maximum three render. */
export const newsEntries: readonly NewsEntry[] = [];

/** Add only validated videos, articles or events. No placeholder entries. */
export const lifeEntries: readonly LifeEntry[] = [];

/** Set when an official Sky Genesis Enterprise YouTube channel is verified. */
export const youtubeChannelUrl: string | null = null;

export function getHomepageNews(limit = 3): readonly NewsEntry[] {
	return [...newsEntries]
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
		.slice(0, limit);
}
