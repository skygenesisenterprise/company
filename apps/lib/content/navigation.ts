import { getNavigationProducts, productDefinitions } from "./products";
import type { ProductDefinition } from "./products/types";
import { links } from "./site";

export type NavigationIcon =
	| "book"
	| "code"
	| "compass"
	| "cube"
	| "database"
	| "globe"
	| "lifebuoy"
	| "lock"
	| "rocket"
	| "server"
	| "terminal"
	| "users";

export interface NavigationItem {
	label: string;
	description?: string;
	href: string;
	external?: boolean;
	icon?: NavigationIcon;
}

export interface NavigationColumn {
	heading: string;
	items: NavigationItem[];
}

export interface NavigationFeaturedItem {
	title: string;
	description: string;
	actionLabel?: string;
	href: string;
	external?: boolean;
	status?: "available" | "planned";
}

export interface NavigationLinkItem {
	label: string;
	href: string;
	external?: boolean;
}

export interface NavigationMenu {
	kind: "menu";
	id: string;
	label: string;
	columns: NavigationColumn[];
	aside?: NavigationColumn;
	primary: NavigationLinkItem;
	footer?: NavigationFeaturedItem[];
	routes: string[];
}

export interface NavigationLinkEntry {
	kind: "link";
	label: string;
	href: string;
	external?: boolean;
}

export type NavigationEntry = NavigationMenu | NavigationLinkEntry;

export function isExternalHref(href: string): boolean {
	return /^(https?:\/\/|mailto:)/.test(href);
}

function item(
	label: string,
	href: string,
	description?: string,
	extra?: { external?: boolean; icon?: NavigationIcon },
): NavigationItem {
	return {
		label,
		href,
		...(description ? { description } : {}),
		...(extra?.external ? { external: true } : {}),
		...(extra?.icon ? { icon: extra.icon } : {}),
	};
}

const productColumns: NavigationColumn[] = [
	{
		heading: "Cloud & Infrastructure",
		items: [],
	},
	{
		heading: "Software & Development",
		items: [],
	},
	{
		heading: "Business & Services",
		items: [],
	},
	{
		heading: "Media & Entertainment",
		items: [],
	},
];

const productsByCategory: Record<ProductDefinition["category"], ProductDefinition[]> = {
	"cloud-infrastructure": [],
	"software-development": [],
	"business-services": [],
	"media-entertainment": [],
};
for (const product of getNavigationProducts()) {
	productsByCategory[product.category].push(product);
}
const columnCategory = [
	"cloud-infrastructure",
	"software-development",
	"business-services",
	"media-entertainment",
] as const;
columnCategory.forEach((category, index) => {
	productColumns[index].items = productsByCategory[category].map((product) =>
		item(product.name, product.canonicalPath, product.shortDescription),
	);
});

const productsMenu: NavigationMenu = {
	kind: "menu",
	id: "products",
	label: "Products",
	routes: ["/products"],
	columns: productColumns,
	primary: item("View all products", "/products"),
	footer: [
		{
			title: "Open source",
			description: "Explore the public Sky Genesis Enterprise repositories.",
			href: "/open-source",
			status: "available",
		},
		{
			title: "Product updates",
			description: "Read product and project release notes.",
			href: "/resources/release-notes",
			status: "available",
		},
	],
};

const solutionsMenu: NavigationMenu = {
	kind: "menu",
	id: "solutions",
	label: "Solutions",
	routes: ["/solutions"],
	columns: [
		{
			heading: "By Organization",
			items: [
				item("Startups", "/solutions/startups", "Build on an open foundation from the start."),
				item("Small Business", "/solutions/small-business", "Practical technology without lock-in."),
				item("Enterprise", "/solutions/enterprise", "Interoperable systems and infrastructure control."),
				item("Public Sector", "/solutions/public-sector", "Digital independence for public institutions."),
			],
		},
		{
			heading: "By Industry",
			items: [
				item("Education", "/solutions/education", "Open tools for learning and research."),
				item("Government", "/solutions/government", "Sovereign infrastructure and open standards."),
				item("Financial Services", "/solutions/financial-services", "Control over data and infrastructure."),
				item("Technology", "/solutions/technology", "Open platforms for technology teams."),
			],
		},
		{
			heading: "By Use Case",
			items: [
				item("Cloud Infrastructure", "/solutions/cloud-infrastructure", "Deploy and operate cloud infrastructure."),
				item("Digital Workplace", "/solutions/digital-workplace", "Collaboration with open technologies."),
				item("Application Deployment", "/solutions/application-deployment", "Deploy applications and Compose stacks."),
				item("Identity & Security", "/solutions/identity-security", "Privacy, security and digital sovereignty."),
			],
		},
		{
			heading: "By Deployment",
			items: [
				item("Self-hosted", "/solutions/self-hosted", "Run software on infrastructure you control."),
				item("Managed Cloud", "/solutions/managed-cloud", "Cloud infrastructure operated with you."),
				item("Private Cloud", "/solutions/private-cloud", "Dedicated, isolated cloud environments."),
				item("Hybrid Cloud", "/solutions/hybrid-cloud", "Connect self-hosted and cloud systems."),
			],
		},
	],
	primary: item("Explore all solutions", "/solutions"),
};

const developersMenu: NavigationMenu = {
	kind: "menu",
	id: "developers",
	label: "Developers",
	routes: ["/developers", "/open-source"],
	columns: [
		{
			heading: "Get Started",
			items: [
				item("Documentation", "/developers/documentation", "Guides for Sky Genesis Enterprise projects.", { icon: "book" }),
				item("Quickstart Guides", "/developers/quickstart", "Start with a project in a few steps."),
				item("Tutorials", "/developers/tutorials", "Step-by-step technical walkthroughs."),
				item("Examples", "/developers/examples", "Examples and starter projects."),
			],
		},
		{
			heading: "Development",
			items: [
				item("API Reference", "/developers/api-reference", "Public API documentation and conventions."),
				item("SDKs", "/developers/sdks", "Client libraries and development packages."),
				item("CLI Tools", "/developers/cli-tools", "Command-line tools from our projects.", { icon: "terminal" }),
				item("Integrations", "/developers/integrations", "Git, containers, automation and more."),
			],
		},
		{
			heading: "Open Source",
			items: [
				item("GitHub", links.githubOrg, "The Sky Genesis Enterprise organisation.", { external: true }),
				item("Contributing", "/developers/contributing", "How to contribute to our projects.", { icon: "code" }),
				item("Open Source Projects", "/open-source", "Explore public repositories and projects."),
				item("Developer Community", "/developers/community", "Meet other developers and contributors.", { icon: "users" }),
			],
		},
		{
			heading: "Technologies",
			items: [
				item("EDL", "/products/edl", "Programming language project."),
				item("GINPA", "/developers/ginpa", "Open technology project from SGE."),
				item("Nocker", "/products/nocker", "Container technology."),
				item("Giteria", "/products/giteria", "Software development platform."),
			],
		},
	],
	primary: item("Developer resources", "/developers"),
};

const resourcesMenu: NavigationMenu = {
	kind: "menu",
	id: "resources",
	label: "Resources",
	routes: ["/resources", "/open-source"],
	columns: [
		{
			heading: "Learn",
			items: [
				item("Blog", "/resources/blog", "Engineering and company notes.", { icon: "book" }),
				item("Guides", "/resources/guides", "Practical technical guides."),
				item("Tutorials", "/resources/tutorials", "Walkthroughs for our projects."),
				item("Release Notes", "/resources/release-notes", "Project updates and changes."),
			],
		},
		{
			heading: "Support",
			items: [
				item("Help Center", "/resources/help", "Find answers and support routes.", { icon: "lifebuoy" }),
				item("Contact Support", "/company/contact", "Reach the right team."),
				item("System Status", "/resources/status", "Check the status page destination."),
				item("Release Notes", "/resources/release-notes", "Recent updates."),
			],
		},
		{
			heading: "Community",
			items: [
				item("Community Forum", "/resources/community", "Community channels and discussions.", { icon: "users" }),
				item("Discord", links.discord, "Chat with the community.", { external: true }),
				item("Product Roadmap", "/resources/roadmap", "Follow planned work in the open."),
			],
		},
		{
			heading: "Trust",
			items: [
				item("Trust Center", "/resources/trust-center", "Security, privacy and transparency.", { icon: "lock" }),
				item("Security", "/resources/security", "Security policy and reporting."),
				item("Privacy", "/legal/privacy", "How we handle personal data."),
				item("Compliance", "/resources/compliance", "Standards and compliance status."),
			],
		},
	],
	primary: item("Explore all resources", "/resources"),
};

const companyMenu: NavigationMenu = {
	kind: "menu",
	id: "company",
	label: "Company",
	routes: ["/company", "/open-source"],
	columns: [
		{
			heading: "About",
			items: [
				item("About SGE", "/company/about", "Who we are and what we build."),
				item("Our Mission", "/company/mission", "Technology should give you control."),
				item("Our Values", "/company/values", "The convictions behind our work."),
				item("Digital Sovereignty", "/company/sovereignty", "European roots and digital independence."),
			],
		},
		{
			heading: "Organization",
			items: [
				item("Leadership", "/company/leadership", "How Sky Genesis Enterprise is organised."),
				item("Careers", "/company/careers", "People and open opportunities."),
				item("Research & Innovation", "/company/innovation", "Long-term engineering and research."),
				item("Sustainability", "/company/sustainability", "Responsible, long-term technology."),
			],
		},
		{
			heading: "Connect",
			items: [
				item("Contact Us", "/company/contact", "General, technical and partnership inquiries."),
				item("Partners", "/company/partners", "Collaboration and partnership routes."),
				item("Newsroom", "/company/newsroom", "Company announcements."),
				item("Brand Assets", "/company/brand-assets", "Name, wordmark and usage guidance."),
			],
		},
		{
			heading: "Legal",
			items: [
				item("Legal Notice", "/legal/legal-notice", "Publisher and legal information."),
				item("Terms of Service", "/legal/terms", "Website and service terms."),
				item("Privacy Policy", "/legal/privacy", "Personal data and privacy."),
				item("Cookie Policy", "/legal/cookies", "Cookie and storage information."),
			],
		},
	],
	primary: item("About Sky Genesis Enterprise", "/company/about"),
};

export const mainNavigation: NavigationEntry[] = [
	productsMenu,
	solutionsMenu,
	developersMenu,
	resourcesMenu,
	companyMenu,
];

export const headerActions = {
	github: { href: links.githubOrg, label: "GitHub", external: true },
	contactSales: { href: "/contact-sales", label: "Contact sales", external: false },
} as const;

export const mobileUtilityActions: NavigationItem[] = [
	item("GitHub", links.githubOrg, "Sky Genesis Enterprise on GitHub", { external: true }),
	item("Open Source", "/open-source", "Explore our public repositories."),
	item("Contact", "/company/contact", "Contact Sky Genesis Enterprise."),
];

const ROUTE_SECTION: Record<string, string> = {
	"/open-source": "developers",
	"/contact-sales": "company",
};

export function getActiveMenuId(pathname: string): string | null {
	const section = ROUTE_SECTION[pathname];
	if (section) return section;
	const menu = getMegaMenus().find((entry) =>
		entry.routes.some((route) => pathname === route || pathname.startsWith(`${route}/`)),
	);
	return menu?.id ?? null;
}

export function isNavigationLinkActive(href: string, pathname: string): boolean {
	if (isExternalHref(href) || href.includes("#")) return false;
	return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

/** Every destination exposed by the navigation, for validation in tests. */
export function collectNavigationLinks(): { label: string; href: string; external?: boolean }[] {
	const found: { label: string; href: string; external?: boolean }[] = [];
	for (const entry of mainNavigation) {
		if (entry.kind === "link") {
			found.push({
				label: entry.label,
				href: entry.href,
				external: entry.external ?? isExternalHref(entry.href),
			});
			continue;
		}
		for (const col of entry.columns) found.push(...col.items);
		if (entry.aside) found.push(...entry.aside.items);
		found.push(entry.primary);
		for (const featured of entry.footer ?? []) {
			found.push({
				label: featured.title,
				href: featured.href,
				external: featured.external ?? isExternalHref(featured.href),
			});
		}
	}
	found.push(
		{ label: headerActions.github.label, href: headerActions.github.href, external: true },
		{ label: headerActions.contactSales.label, href: headerActions.contactSales.href },
		...mobileUtilityActions,
	);
	return found;
}

export function getMegaMenus(): NavigationMenu[] {
	return mainNavigation.filter((entry): entry is NavigationMenu => entry.kind === "menu");
}

export function getMenuDestinations(menu: NavigationMenu): NavigationItem[] {
	const items: NavigationItem[] = [];
	for (const col of menu.columns) items.push(...col.items);
	if (menu.aside) items.push(...menu.aside.items);
	for (const featured of menu.footer ?? []) {
		items.push({
			label: featured.title,
			description: featured.description,
			href: featured.href,
			external: featured.external ?? isExternalHref(featured.href),
		});
	}
	return items;
}

export const navigationProductCount = productDefinitions.length;
