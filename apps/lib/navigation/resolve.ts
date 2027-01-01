import { companyPages, developerPages, resourcePages, solutions } from "@/lib/content/pages";
import { legalDocuments } from "@/lib/content/legal";
import { destinationList, getDestination } from "./destinations";
import type { NavigationDestination, ResolvedDestination } from "./types";

/**
 * Static route availability, checked at test/build time. No runtime filesystem
 * access is used, so static export stays safe.
 */
const BASE_INTERNAL_PATHS = [
	"/",
	"/products",
	"/solutions",
	"/developers",
	"/resources",
	"/company",
	"/open-source",
	"/contact-sales",
	"/legal/terms",
	...legalDocuments.map((document) => `/legal/${document.slug}`),
	...solutions.map((solution) => solution.path),
	...developerPages.map((page) => page.path),
	...resourcePages.map((page) => page.path),
	...companyPages.map((page) => page.path),
];

/** Existing pages plus every internal canonical page generated from the registry. */
export const AVAILABLE_INTERNAL_PATHS = new Set([
	...BASE_INTERNAL_PATHS,
	...destinationList
		.map((destination) => destination.canonicalPath?.split("#")[0])
		.filter((path): path is string => Boolean(path && path.startsWith("/"))),
]);

export function isExternalUrl(href: string): boolean {
	return /^(https?:\/\/|mailto:)/.test(href);
}

export function isAvailableInternalPath(href: string): boolean {
	if (isExternalUrl(href)) return false;
	const [path] = href.split(/[?#]/);
	return path ? AVAILABLE_INTERNAL_PATHS.has(path) : false;
}

export function resolveDestination(
	destination: NavigationDestination,
): ResolvedDestination | null {
	if (destination.status === "unavailable") return null;
	const candidates = [
		destination.canonicalPath,
		destination.documentationUrl ?? destination.fallbackHref,
		destination.fallbackHref,
	].filter((candidate): candidate is string => Boolean(candidate));

	for (const href of candidates) {
		if (isExternalUrl(href)) return { ...destination, href, external: true };
		if (isAvailableInternalPath(href)) return { ...destination, href, external: false };
	}
	return null;
}

export function resolveDestinationById(id: string): ResolvedDestination | null {
	return resolveDestination(getDestination(id));
}

export function destinationHref(id: string): string {
	const resolved = resolveDestinationById(id);
	if (!resolved) {
		throw new Error(`Navigation destination has no usable destination: ${id}`);
	}
	return resolved.href;
}

export function destinationLink(id: string): {
	label: string;
	description?: string;
	href: string;
	external: boolean;
} {
	const resolved = resolveDestinationById(id);
	if (!resolved) {
		throw new Error(`Navigation destination has no usable destination: ${id}`);
	}
	return {
		label: resolved.label,
		description: resolved.description,
		href: resolved.href,
		external: resolved.external,
	};
}
