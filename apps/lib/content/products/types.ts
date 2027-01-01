export type ProductCategory =
	| "cloud-infrastructure"
	| "software-development"
	| "business-services"
	| "media-entertainment";

export type ProductAvailability =
	| "available"
	| "beta"
	| "preview"
	| "in-development"
	| "research"
	| "planned";

export interface ProductCapability {
	id: string;
	title: string;
	description: string;
	icon: string;
	documentationUrl?: string;
}

export interface ProductWorkflowStep {
	title: string;
	description: string;
}

export interface ProductFaqItem {
	question: string;
	answer: string;
}

export interface ProductRepository {
	owner: string;
	name: string;
	primary?: boolean;
	role?: string;
}

export interface ProductModule {
	id: string;
	name: string;
	description: string;
	repository?: string;
}

export interface ProductDemo {
	title: string;
	description: string;
}

export interface ProductDefinition {
	id: string;
	slug: string;
	name: string;
	category: ProductCategory;
	canonicalPath: string;
	shortDescription: string;
	description: string;
	icon: string;
	/** Optional approved product mark served from this website's public directory. */
	logoSrc?: string;
	heroTitle: string;
	heroDescription: string;
	capabilities: readonly ProductCapability[];
	workflow?: readonly ProductWorkflowStep[];
	demos?: readonly ProductDemo[];
	useCases?: readonly string[];
	integrations?: readonly string[];
	faq?: readonly ProductFaqItem[];
	availability: ProductAvailability;
	availabilityNote: string;
	documentationUrl?: string;
	websiteUrl?: string;
	repositories?: readonly ProductRepository[];
	modules?: readonly ProductModule[];
	demoId?: string;
	relatedProducts: readonly string[];
	searchAliases: readonly string[];
	seo: { title: string; description: string };
	published: boolean;
	featured?: boolean;
	navigationOrder?: number;
}

export interface ProductCategoryDefinition {
	id: ProductCategory;
	name: string;
	description: string;
}
