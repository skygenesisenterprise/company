import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { SITE_NAME, SITE_URL } from "@/lib/domain/queries";
import { getMegaMenus } from "@/lib/content/navigation";
import { getDestinationByPath } from "@/lib/navigation/destinations";
import { isAvailableInternalPath, isExternalUrl } from "@/lib/navigation/resolve";
import {
	categoryLabel,
	getProductByPath,
	getProductBySlug,
	getProductCategories,
	getRelatedProducts,
	productDefinitions,
	validateProductRegistry,
} from "./index";

const REQUIRED_SLUGS = [
	"notploy",
	"zenthcloud",
	"nocker",
	"oblivionos",
	"aether-office",
	"giteria",
	"guilderia",
	"edl",
	"vaelix-bank",
	"arkana-telecom",
	"mitsogishi",
	"ulis",
	"kami-sama",
	"romgames",
	"etheria-times",
	"astron-collection",
];

const REQUIRED_REPOSITORIES: Record<string, string> = {
	notploy: "notploy",
	zenthcloud: "zenthcloud",
	nocker: "nocker",
	oblivionos: "oblivionos",
	"aether-office": "aether-office",
	giteria: "giteria",
	guilderia: "guilderia",
	edl: "edl-lang",
	"vaelix-bank": "vaelixbank",
	"arkana-telecom": "arkana-telecom",
	mitsogishi: "mitsogishi",
	ulis: "ulis",
	"kami-sama": "kami-sama",
	romgames: "romgames",
	"etheria-times": "etheriatimes",
	"astron-collection": "astron-collection",
};

describe("product registry", () => {
	it("contains all 16 official product routes", () => {
		expect(productDefinitions).toHaveLength(16);
		for (const slug of REQUIRED_SLUGS) {
			const product = getProductBySlug(slug);
			expect(product, slug).toBeDefined();
			expect(product?.canonicalPath).toBe(`/products/${slug}`);
			expect(getProductByPath(`/products/${slug}`)?.id).toBe(product?.id);
		}
		expect(getProductBySlug("unknown-product")).toBeUndefined();
	});

	it("uses unique ids, slugs, paths and SEO metadata", () => {
		expect(validateProductRegistry()).toEqual([]);
		const ids = new Set(productDefinitions.map((product) => product.id));
		const paths = new Set(productDefinitions.map((product) => product.canonicalPath));
		const titles = new Set(productDefinitions.map((product) => product.seo.title));
		expect(ids.size).toBe(16);
		expect(paths.size).toBe(16);
		expect(titles.size).toBe(16);
		for (const product of productDefinitions) {
			expect(product.seo.description.length).toBeGreaterThan(20);
			expect(product.seo.title).not.toMatch(/\|\s*company$/i);
			expect(product.availabilityNote.length).toBeGreaterThan(10);
			expect(product.published).toBe(true);
		}
	});

	it("keeps the four official corporate categories", () => {
		expect(getProductCategories().map((entry) => entry.name)).toEqual([
			"Cloud & Infrastructure",
			"Software & Development",
			"Business & Services",
			"Media & Entertainment",
		]);
		const categories = new Set(getProductCategories().map((entry) => entry.id));
		for (const product of productDefinitions) {
			expect(categories.has(product.category)).toBe(true);
			expect(categoryLabel(product.category).length).toBeGreaterThan(0);
		}
	});

	it("maps each product to its approved official repository", () => {
		for (const product of productDefinitions) {
			const primary = product.repositories?.find((repository) => repository.primary);
			expect(primary, product.slug).toBeDefined();
			expect(primary?.owner).toBe("skygenesisenterprise");
			expect(primary?.name).toBe(REQUIRED_REPOSITORIES[product.slug]);
		}
	});

	it("resolves related products without self-reference or unknown ids", () => {
		for (const product of productDefinitions) {
			const related = getRelatedProducts(product);
			expect(related.length).toBeGreaterThanOrEqual(2);
			expect(related.some((entry) => entry.id === product.id)).toBe(false);
			expect(new Set(related.map((entry) => entry.id)).size).toBe(related.length);
		}
	});

	it("exposes verified external URLs only", () => {
		expect(getProductBySlug("notploy")?.websiteUrl).toBe("https://notploy.com");
		expect(getProductBySlug("notploy")?.documentationUrl).toBe("https://docs.notploy.com");
		for (const product of productDefinitions) {
			for (const url of [product.websiteUrl, product.documentationUrl].filter(Boolean)) {
				expect(isExternalUrl(url!)).toBe(true);
			}
		}
	});
});

describe("navigation and route integration", () => {
	it("connects the 4x4 product mega-menu to registry pages", () => {
		const productsMenu = getMegaMenus().find((menu) => menu.id === "products");
		expect(productsMenu).toBeDefined();
		expect(productsMenu?.columns).toHaveLength(4);
		for (const column of productsMenu?.columns ?? []) {
			expect(column.items).toHaveLength(4);
		}
		const items = productsMenu?.columns.flatMap((column) => column.items) ?? [];
		expect(items).toHaveLength(16);
		for (const item of items) {
			expect(getProductByPath(item.href), item.href).toBeDefined();
			expect(getDestinationByPath(item.href), item.href).toBeDefined();
			expect(isAvailableInternalPath(item.href), item.href).toBe(true);
		}
		expect(items.map((item) => item.label)).toEqual([
			"Notploy", "ZenthCloud", "Nocker", "OblivionOS",
			"Aether Office", "Giteria", "Guilderia", "EDL",
			"Vaelix Bank", "Arkana Telecom", "Mitsogishi", "Ulis",
			"Kami-Sama", "RomGames", "Etheria Times", "Astron Collection",
		]);
	});

	it("publishes every product route in the sitemap", () => {
		const paths = new Set(sitemap().map((entry) => entry.url));
		for (const product of productDefinitions) {
			expect(paths.has(`${SITE_URL}${product.canonicalPath}`), product.slug).toBe(true);
		}
		expect(paths.has(`${SITE_URL}/open-source`)).toBe(true);
		expect(paths.has(`${SITE_URL}/solutions`)).toBe(true);
		expect(paths.has(`${SITE_URL}/company/about`)).toBe(true);
		expect(paths.has(`${SITE_URL}/contact-sales`)).toBe(true);
		expect(paths.has(`${SITE_URL}/pricing`)).toBe(false);
		expect(paths.has(`${SITE_URL}/templates`)).toBe(false);
		expect(SITE_URL).toBe("https://skygenesisenterprise.com");
		expect(SITE_NAME).toBe("Sky Genesis Enterprise");
	});
});
