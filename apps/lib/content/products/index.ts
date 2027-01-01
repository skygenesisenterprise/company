import { categoryLabel, getProductCategory, productCategories } from "./categories";
import { officialProducts } from "./official";
import type { ProductCategory, ProductDefinition } from "./types";

export const productDefinitions: readonly ProductDefinition[] = officialProducts;

export const productBySlug = new Map(
	productDefinitions.map((product) => [product.slug, product]),
);

export const productByPath = new Map(
	productDefinitions.map((product) => [product.canonicalPath, product]),
);

export function getProductBySlug(slug: string): ProductDefinition | undefined {
	return productBySlug.get(slug);
}

export function getProductByPath(path: string): ProductDefinition | undefined {
	return productByPath.get(path);
}

export function getProductsByCategory(
	category: ProductCategory | "all",
): readonly ProductDefinition[] {
	if (category === "all") return productDefinitions.filter((product) => product.published);
	return productDefinitions.filter(
		(product) => product.published && product.category === category,
	);
}

export function getNavigationProducts(): readonly ProductDefinition[] {
	return [...productDefinitions]
		.filter((product) => product.published)
		.sort(
			(a, b) =>
				(a.navigationOrder ?? Number.MAX_SAFE_INTEGER) -
					(b.navigationOrder ?? Number.MAX_SAFE_INTEGER) ||
				a.name.localeCompare(b.name),
		);
}

export function getRelatedProducts(product: ProductDefinition): ProductDefinition[] {
	const result: ProductDefinition[] = [];
	for (const id of product.relatedProducts) {
		const related = productDefinitions.find(
			(candidate) =>
				(candidate.id === id || candidate.slug === id) &&
				candidate.id !== product.id &&
				candidate.published,
		);
		if (related && !result.some((entry) => entry.id === related.id)) {
			result.push(related);
		}
	}
	return result;
}

export function getProductCategories() {
	return productCategories;
}

export function validateProductRegistry(
	products: readonly ProductDefinition[] = productDefinitions,
): string[] {
	const errors: string[] = [];
	const ids = new Set<string>();
	const slugs = new Set<string>();
	const paths = new Set<string>();
	const categoryIds = new Set(productCategories.map((entry) => entry.id));

	for (const product of products) {
		if (ids.has(product.id)) errors.push(`Duplicate product id: ${product.id}`);
		if (slugs.has(product.slug)) errors.push(`Duplicate product slug: ${product.slug}`);
		if (paths.has(product.canonicalPath)) {
			errors.push(`Duplicate canonical path: ${product.canonicalPath}`);
		}
		ids.add(product.id);
		slugs.add(product.slug);
		paths.add(product.canonicalPath);

		if (!categoryIds.has(product.category)) {
			errors.push(`${product.id}: unknown category ${product.category}`);
		}
		if (product.canonicalPath !== `/products/${product.slug}`) {
			errors.push(`${product.id}: canonical path must be /products/${product.slug}`);
		}
		for (const relatedId of product.relatedProducts) {
			if (!products.some((candidate) => candidate.id === relatedId || candidate.slug === relatedId)) {
				errors.push(`${product.id}: unknown related product ${relatedId}`);
			}
			if (relatedId === product.id || relatedId === product.slug) {
				errors.push(`${product.id}: related product must not reference itself`);
			}
		}
		for (const repository of product.repositories ?? []) {
			if (repository.owner !== "skygenesisenterprise") {
				errors.push(`${product.id}: repository must belong to skygenesisenterprise`);
			}
		}
		for (const url of [product.websiteUrl, product.documentationUrl].filter(Boolean)) {
			if (!url?.startsWith("https://")) {
				errors.push(`${product.id}: external URL must use https`);
			}
		}
	}

	return errors;
}

export { categoryLabel, getProductCategory, productCategories };
export type {
	ProductAvailability,
	ProductCapability,
	ProductCategory,
	ProductCategoryDefinition,
	ProductDefinition,
	ProductDemo,
	ProductFaqItem,
	ProductModule,
	ProductRepository,
	ProductWorkflowStep,
} from "./types";
