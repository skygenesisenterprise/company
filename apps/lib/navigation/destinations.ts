import { getNavigationProducts, productDefinitions } from "@/lib/content/products";
import type { NavigationDestination } from "./types";

const visible = { header: true, footer: true, search: true, sitemap: false };

function route(
	id: string,
	type: NavigationDestination["type"],
	label: string,
	description: string,
	path: string,
): NavigationDestination {
	return {
		id,
		type,
		label,
		description,
		canonicalPath: path,
		status: "available",
		visibility: { ...visible, sitemap: true },
	};
}

const productDestinations: NavigationDestination[] = productDefinitions
	.filter((product) => product.published)
	.map((product) => ({
		id: product.id,
		type: "product",
		label: product.name,
		description: product.shortDescription,
		canonicalPath: product.canonicalPath,
		status: "available",
		visibility: visible,
	}));

const productOrder = new Map(
	getNavigationProducts().map((product, index) => [product.id, index]),
);

export const destinationList: NavigationDestination[] = [
	...productDestinations.sort(
		(a, b) =>
			(productOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
			(productOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER),
	),
	route("products-overview", "product", "View all products", "Explore every Sky Genesis Enterprise product family.", "/products"),
	route("solutions-overview", "solution", "Explore all solutions", "Find the SGE approach for your organisation, industry and use case.", "/solutions"),
	route("developers-overview", "developer", "Developers", "Documentation, tools and open-source projects.", "/developers"),
	route("resources-overview", "resource", "Resources", "Guides, support, community and trust information.", "/resources"),
	route("company-overview", "company", "Company", "About Sky Genesis Enterprise, its mission and values.", "/company"),
	route("about", "company", "About SGE", "Who we are and what we build.", "/company/about"),
	route("mission", "company", "Our Mission", "Technology should give you control.", "/company/mission"),
	route("values", "company", "Our Values", "What we believe in.", "/company/values"),
	route("sovereignty", "company", "Digital Sovereignty", "European roots and digital independence.", "/company/sovereignty"),
	route("open-source", "resource", "Open Source", "Built in the open.", "/open-source"),
	route("contact", "company", "Contact", "Reach the right team.", "/company/contact"),
	route("contact-sales", "company", "Contact sales", "Discuss products, partnerships and commercial questions.", "/contact-sales"),
	route("legal", "company", "Legal", "Terms and policies.", "/legal/terms"),
];

export const destinations: Record<string, NavigationDestination> =
	Object.fromEntries(destinationList.map((destination) => [destination.id, destination]));

export function getDestination(id: string): NavigationDestination {
	const destination = destinations[id];
	if (!destination) throw new Error(`Unknown navigation destination: ${id}`);
	return destination;
}

export function getDestinationByPath(path: string): NavigationDestination | undefined {
	return destinationList.find(
		(destination) =>
			destination.canonicalPath === path && destination.status !== "unavailable",
	);
}
