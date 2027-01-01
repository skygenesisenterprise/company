import { Link } from "@company/react";
import clsx from "clsx";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import type { Metadata } from "next";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteFrame } from "@/components/site/SiteFrame";
import { LandingHeading, LandingSection, SectionBg, Eyebrow } from "@/components/site/home/landing/primitives";
import {
	categoryLabel,
	getRelatedProducts,
} from "@/lib/content/products";
import type {
	ProductAvailability,
	ProductDefinition,
	ProductRepository,
} from "@/lib/content/products/types";
import { SITE_URL } from "@/lib/domain/queries";
import { ProductIcon } from "./ProductIcon";
import { ProductNavigation } from "./ProductNavigation";

const SECTION_SCROLL = "scroll-mt-32";

export const AVAILABILITY_LABELS: Record<
	ProductAvailability,
	{ label: string; description: string }
> = {
	available: { label: "Available", description: "Publicly available project. Check its repository or website for current usage guidance." },
	beta: { label: "Beta", description: "Available for testing while the project continues to change." },
	preview: { label: "Preview", description: "Early preview. Features and behaviour may change." },
	"in-development": { label: "In development", description: "Actively developed project. Check the repository for the current state." },
	research: { label: "Research", description: "Research-stage project. No production readiness is claimed." },
	planned: { label: "Planned", description: "Planned project. No release date is committed." },
};

export function repositoryHref(repository: ProductRepository) {
	return `https://github.com/${repository.owner}/${repository.name}`;
}

export function primaryRepository(product: ProductDefinition) {
	return (
		product.repositories?.find((repository) => repository.primary) ??
		product.repositories?.[0]
	);
}

export function ProductBreadcrumb({ product }: { product: ProductDefinition }) {
	return (
		<nav aria-label="Breadcrumb" className="border-b border-border bg-background">
			<SiteFrame>
				<ol className="flex flex-wrap items-center gap-x-2 gap-y-1 py-3 text-xs text-muted-foreground">
					<li>
						<Link href="/products" variant="plain" className="text-muted-foreground no-underline hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
							Products
						</Link>
					</li>
					<li aria-hidden="true">/</li>
					<li>
						<Link
							href={`/products?category=${product.category}`}
							variant="plain"
							className="text-muted-foreground no-underline hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							{categoryLabel(product.category)}
						</Link>
					</li>
					<li aria-hidden="true">/</li>
					<li aria-current="page" className="font-medium text-foreground">
						{product.name}
					</li>
				</ol>
			</SiteFrame>
		</nav>
	);
}

function ProductHero({ product }: { product: ProductDefinition }) {
	const repo = primaryRepository(product);
	const availability = AVAILABILITY_LABELS[product.availability];
	return (
		<section
			id="overview"
			aria-labelledby="product-title"
			className={clsx("relative overflow-hidden border-b border-border", SECTION_SCROLL)}
		>
			<div aria-hidden="true" className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
			<SiteFrame className="relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:py-20">
				<div className="flex min-w-0 flex-col items-start gap-5">
					<p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
						<span className="text-primary">{categoryLabel(product.category)}</span>
						<span className="mx-2 text-muted-foreground/40">/</span>
						{availability.label}
					</p>
					<h1
						id="product-title"
						className="text-balance font-sans text-[38px] font-medium leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[50px] lg:text-[58px]"
					>
						{product.heroTitle}
					</h1>
					<p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-[18px]">
						{product.heroDescription}
					</p>
					<div className="mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
						{product.websiteUrl ? (
							<Link
								href={product.websiteUrl}
								variant="plain"
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								Visit website
								<ExternalLink aria-hidden="true" className="size-3.5" />
							</Link>
						) : null}
						{repo ? (
							<Link
								href={repositoryHref(repo)}
								variant="plain"
								target="_blank"
								rel="noopener noreferrer"
								className={clsx(
									"inline-flex h-11 items-center justify-center gap-1.5 rounded-lg px-5 text-sm font-medium no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
									product.websiteUrl
										? "border border-border text-foreground hover:border-foreground/25 hover:bg-muted"
										: "bg-foreground font-semibold text-background hover:bg-foreground/85",
								)}
							>
								<Github aria-hidden="true" className="size-3.5" />
								Explore GitHub
							</Link>
						) : null}
						{product.documentationUrl ? (
							<Link
								href={product.documentationUrl}
								variant="plain"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-border px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								Documentation
								<ExternalLink aria-hidden="true" className="size-3.5" />
							</Link>
						) : null}
					</div>
				</div>

				<div className="min-w-0 rounded-xl border border-border bg-card p-4 shadow-[0_32px_100px_-48px_rgba(0,0,0,0.9)] sm:p-5">
					<div className="flex items-center justify-between gap-3 border-b border-border pb-3">
						<div className="flex items-center gap-2.5">
							<span className="grid size-8 place-items-center rounded-md border border-border bg-background text-foreground">
								<ProductIcon name={product.icon} className="size-4" />
							</span>
							<div>
								<p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
									Sky Genesis Enterprise
								</p>
								<p className="text-sm font-medium text-foreground">{product.name}</p>
							</div>
						</div>
						<span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
							{availability.label}
						</span>
					</div>
					{product.capabilities.length > 0 ? (
						<ol className="mt-3 flex flex-col gap-2">
							{product.capabilities.slice(0, 4).map((capability, index) => (
								<li key={capability.id} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
									<span className="grid size-7 shrink-0 place-items-center rounded-md border border-border font-mono text-[10px] text-primary">
										{String(index + 1).padStart(2, "0")}
									</span>
									<div className="min-w-0">
										<p className="text-sm font-medium text-foreground">{capability.title}</p>
										<p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{capability.description}</p>
									</div>
								</li>
							))}
						</ol>
					) : null}
					<p className="mt-3 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
						{product.shortDescription}
					</p>
				</div>
			</SiteFrame>
		</section>
	);
}

function ProductCapabilities({ product }: { product: ProductDefinition }) {
	if (product.capabilities.length === 0) return null;
	return (
		<LandingSection
			id="capabilities"
			ariaLabelledBy="capabilities-title"
			bg={<SectionBg />}
			className={clsx("py-20 sm:py-24", SECTION_SCROLL)}
		>
			<div className="flex flex-col gap-10">
				<LandingHeading
					label="Capabilities"
					accent="#818cf8"
					title={<span id="capabilities-title">What this project covers.</span>}
					description={product.description}
				/>
				<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
					{product.capabilities.map((capability) => (
						<li key={capability.id} className="flex flex-col gap-2 bg-background p-5 sm:p-6">
							<span className="mb-1 grid size-9 place-items-center rounded-lg border border-border bg-card/40 text-foreground">
								<ProductIcon name={capability.icon} className="size-4" />
							</span>
							<h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">
								{capability.title}
							</h3>
							<p className="text-sm leading-relaxed text-muted-foreground">
								{capability.description}
							</p>
						</li>
					))}
				</ul>
			</div>
		</LandingSection>
	);
}

function ProductModules({ product }: { product: ProductDefinition }) {
	if (!product.modules || product.modules.length === 0) return null;
	return (
		<LandingSection
			id="ecosystem"
			ariaLabelledBy="ecosystem-title"
			className={clsx("py-20 sm:py-24", SECTION_SCROLL)}
		>
			<div className="flex flex-col gap-10">
				<LandingHeading
					label="Ecosystem"
					accent="#60a5fa"
					title={<span id="ecosystem-title">Inside the {product.name} ecosystem.</span>}
					description="Projects and components associated with this product family. Their stage of development can vary."
				/>
				<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
					{product.modules.map((module) => (
						<li key={module.id} className="flex flex-col gap-1.5 bg-background p-5">
							<h3 className="text-sm font-semibold text-foreground">{module.name}</h3>
							<p className="text-sm leading-relaxed text-muted-foreground">{module.description}</p>
						</li>
					))}
				</ul>
			</div>
		</LandingSection>
	);
}

function ProductWorkflow({ product }: { product: ProductDefinition }) {
	if (!product.workflow || product.workflow.length === 0) return null;
	return (
		<LandingSection
			id="how-it-works"
			ariaLabelledBy="workflow-title"
			bg={<SectionBg reverse />}
			className={clsx("py-20 sm:py-24", SECTION_SCROLL)}
		>
			<div className="flex flex-col gap-10">
				<LandingHeading
					label="How it works"
					accent="#60a5fa"
					title={<span id="workflow-title">From setup to everyday use.</span>}
					description={`A clear view of the ${product.name} workflow.`}
				/>
				<ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{product.workflow.map((step, index) => (
						<li key={step.title} className="relative rounded-xl border border-border bg-background p-5">
							<span className="font-mono text-[11px] text-primary">{String(index + 1).padStart(2, "0")}</span>
							<h3 className="mt-3 text-base font-semibold tracking-[-0.01em] text-foreground">{step.title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
						</li>
					))}
				</ol>
			</div>
		</LandingSection>
	);
}

function ProductUseCases({ product }: { product: ProductDefinition }) {
	const useCases = product.useCases ?? [];
	const integrations = product.integrations ?? [];
	if (useCases.length === 0 && integrations.length === 0) return null;
	return (
		<LandingSection
			id="use-cases"
			ariaLabelledBy="use-cases-title"
			bg={<SectionBg />}
			className={clsx("py-20 sm:py-24", SECTION_SCROLL)}
		>
			<div className="flex flex-col gap-10">
				<LandingHeading
					label="Use cases"
					accent="#34d399"
					title={<span id="use-cases-title">Where it fits.</span>}
					description={`Common contexts for ${product.name}.`}
				/>
				{useCases.length > 0 ? (
					<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
						{useCases.map((useCase) => (
							<li key={useCase} className="bg-background p-5 text-sm leading-relaxed text-muted-foreground sm:p-6">
								{useCase}
							</li>
						))}
					</ul>
				) : null}
				{integrations.length > 0 ? (
					<div>
						<h3 className="text-base font-semibold text-foreground">Related technologies</h3>
						<ul className="mt-3 flex flex-wrap gap-2">
							{integrations.map((integration) => (
								<li key={integration} className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">
									{integration}
								</li>
							))}
						</ul>
					</div>
				) : null}
			</div>
		</LandingSection>
	);
}

function ProductOpenSource({ product }: { product: ProductDefinition }) {
	const repositories = product.repositories ?? [];
	if (repositories.length === 0) return null;
	return (
		<LandingSection
			id="open-source"
			ariaLabelledBy="open-source-product-title"
			className={clsx("py-16 sm:py-20", SECTION_SCROLL)}
		>
			<div className="flex flex-col gap-6">
				<LandingHeading
					label="Open source"
					accent="#f472b6"
					title={<span id="open-source-product-title">Built in the open.</span>}
					description="Source code, issues and development history are published in the Sky Genesis Enterprise GitHub organisation."
				/>
				<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
					{repositories.map((repository) => (
						<li key={repository.name} className="bg-background p-5">
							<p className="font-mono text-xs text-muted-foreground">
								{repository.owner}/{repository.name}
							</p>
							{repository.role ? (
								<p className="mt-2 text-sm text-foreground">{repository.role}</p>
							) : null}
							<a
								href={repositoryHref(repository)}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
							>
								View repository
								<ExternalLink aria-hidden="true" className="size-3.5" />
							</a>
						</li>
					))}
				</ul>
			</div>
		</LandingSection>
	);
}

function ProductAvailability({ product }: { product: ProductDefinition }) {
	const availability = AVAILABILITY_LABELS[product.availability];
	return (
		<LandingSection
			id="availability"
			ariaLabelledBy="availability-title"
			bg={<SectionBg reverse />}
			className={clsx("py-16 sm:py-20", SECTION_SCROLL)}
		>
			<div className="flex flex-col gap-6">
				<LandingHeading
					label="Status"
					accent="var(--foreground)"
					title={<span id="availability-title">{availability.label}</span>}
					description={product.availabilityNote}
				/>
				<p className="text-sm leading-relaxed text-muted-foreground">{availability.description}</p>
			</div>
		</LandingSection>
	);
}

function RelatedProducts({ product }: { product: ProductDefinition }) {
	const related = getRelatedProducts(product);
	if (related.length === 0) return null;
	return (
		<LandingSection
			ariaLabelledBy="related-title"
			className="py-20 sm:py-24"
		>
			<div className="flex flex-col gap-8">
				<LandingHeading
					label="Related products"
					accent="#fb923c"
					title={<span id="related-title">Explore the wider ecosystem.</span>}
					description="Other Sky Genesis Enterprise products connected to this family."
				/>
				<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{related.map((entry) => (
						<li key={entry.id}>
							<Link
								href={entry.canonicalPath}
								variant="plain"
								className="group flex h-full flex-col gap-2 rounded-xl border border-border bg-background p-5 no-underline! transition-colors hover:border-foreground/20 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								<div className="flex items-center justify-between gap-3">
									<span className="grid size-8 place-items-center rounded-md border border-border bg-card/40 text-foreground">
										<ProductIcon name={entry.icon} className="size-4" />
									</span>
									<ArrowRight aria-hidden="true" className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
								</div>
								<h3 className="mt-1 text-base font-semibold text-foreground group-hover:text-primary">
									{entry.name}
								</h3>
								<p className="text-sm leading-relaxed text-muted-foreground">
									{entry.shortDescription}
								</p>
							</Link>
						</li>
					))}
				</ul>
			</div>
		</LandingSection>
	);
}

function ProductFAQSection({ product }: { product: ProductDefinition }) {
	if (!product.faq || product.faq.length === 0) return null;
	return (
		<LandingSection
			id="faq"
			ariaLabelledBy="product-faq-title"
			className={clsx("py-20 sm:py-24", SECTION_SCROLL)}
		>
			<div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<LandingHeading
					label="FAQ"
					accent="#818cf8"
					title={<span id="product-faq-title">{product.name} questions, answered plainly.</span>}
					description="Practical details about this Sky Genesis Enterprise project."
				/>
				<Accordion type="single" collapsible className="w-full border-t border-border">
					{product.faq.map((item, index) => (
						<AccordionItem key={item.question} value={`${index}`} className="border-border">
							<AccordionTrigger className="py-4 text-left text-base font-medium text-foreground hover:no-underline [&>svg]:text-muted-foreground">
								{item.question}
							</AccordionTrigger>
							<AccordionContent className="pb-4 pr-8 text-sm leading-relaxed text-muted-foreground">
								{item.answer}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</LandingSection>
	);
}

function ProductCTA({ product }: { product: ProductDefinition }) {
	const repo = primaryRepository(product);
	return (
		<section className="lp-cta relative overflow-hidden border-t border-border py-20 sm:py-24">
			<SiteFrame className="relative z-[2] mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
				<Eyebrow label="Sky Genesis Enterprise" accent="#818cf8" />
				<h2 className="text-balance font-sans text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-5xl sm:leading-[1.04]">
					Explore {product.name}.
				</h2>
				<p className="max-w-2xl text-balance text-base leading-relaxed text-muted-foreground">
					Follow the project in the open or return to the complete Sky Genesis Enterprise product catalogue.
				</p>
				<div className="mt-1 flex flex-col items-center gap-3 sm:flex-row">
					{product.websiteUrl ? (
						<Link
							href={product.websiteUrl}
							variant="plain"
							target="_blank"
							rel="noopener noreferrer"
							className="group inline-flex h-11 items-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							Visit {product.name}
							<ExternalLink aria-hidden="true" className="size-3.5" />
						</Link>
					) : repo ? (
						<Link
							href={repositoryHref(repo)}
							variant="plain"
							target="_blank"
							rel="noopener noreferrer"
							className="group inline-flex h-11 items-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							Explore GitHub
							<ExternalLink aria-hidden="true" className="size-3.5" />
						</Link>
					) : null}
					<Link
						href="/products"
						variant="plain"
						className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						View all products
					</Link>
				</div>
			</SiteFrame>
		</section>
	);
}

export function ProductPage({ product }: { product: ProductDefinition }) {
	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products` },
			{
				"@type": "ListItem",
				position: 2,
				name: categoryLabel(product.category),
				item: `${SITE_URL}/products?category=${product.category}`,
			},
			{
				"@type": "ListItem",
				position: 3,
				name: product.name,
				item: `${SITE_URL}${product.canonicalPath}`,
			},
		],
	};

	const navSections = [
		{ id: "overview", label: "Overview" },
		...(product.capabilities.length > 0 ? [{ id: "capabilities", label: "Capabilities" }] : []),
		...(product.modules?.length ? [{ id: "ecosystem", label: "Ecosystem" }] : []),
		...(product.workflow?.length ? [{ id: "how-it-works", label: "How it works" }] : []),
		...((product.useCases?.length || product.integrations?.length)
			? [{ id: "use-cases", label: "Use cases" }]
			: []),
		...(product.faq?.length ? [{ id: "faq", label: "FAQ" }] : []),
	];

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
			/>
			<ProductBreadcrumb product={product} />
			<ProductNavigation sections={navSections} />
			<div className="relative overflow-hidden bg-background text-foreground">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-y-0 left-1/2 z-[3] hidden w-full max-w-[1536px] -translate-x-1/2 border-x border-dashed border-border/70 xl:block"
				/>
				<ProductHero product={product} />
				<ProductCapabilities product={product} />
				<ProductModules product={product} />
				<ProductWorkflow product={product} />
				<ProductUseCases product={product} />
				<ProductOpenSource product={product} />
				<ProductAvailability product={product} />
				<RelatedProducts product={product} />
				<ProductFAQSection product={product} />
				<ProductCTA product={product} />
			</div>
		</>
	);
}

export type ProductPageMetadata = Metadata;
