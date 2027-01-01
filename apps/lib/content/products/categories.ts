import type { ProductCategoryDefinition } from "./types";

export const productCategories: readonly ProductCategoryDefinition[] = [
	{
		id: "cloud-infrastructure",
		name: "Cloud & Infrastructure",
		description:
			"Build, deploy and operate modern infrastructure.",
	},
	{
		id: "software-development",
		name: "Software & Development",
		description:
			"Create, communicate and collaborate with open technologies.",
	},
	{
		id: "business-services",
		name: "Business & Services",
		description:
			"Explore new approaches to digital services and business tools.",
	},
	{
		id: "media-entertainment",
		name: "Media & Entertainment",
		description:
			"Discover new ways to connect, create and share.",
	},
];

export function getProductCategory(id: string) {
	return productCategories.find((category) => category.id === id);
}

export function categoryLabel(id: string): string {
	return getProductCategory(id)?.name ?? id;
}
