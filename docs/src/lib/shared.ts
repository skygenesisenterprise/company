export const appName = "company";
export const baseUrl = "https://docs.company.com";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";
export const gaId = "G-HZ71HG38HN";

export const siteTitle = "company Documentation";
export const siteDescription =
	"Official documentation for company: install the platform, deploy applications, and manage servers.";

/** Global title template: `{page} | company Documentation` */
export function pageTitle(title?: string) {
	return title ? `${title} | ${siteTitle}` : siteTitle;
}

export function getPageImage(page: { slugs: string[] }) {
	const segments = [...page.slugs, "image.png"];

	return {
		segments,
		url: `${docsImageRoute}/${segments.join("/")}`,
	};
}
