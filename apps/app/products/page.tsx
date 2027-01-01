import { Link } from "@company/react";
import type { Metadata } from "next";
import { SiteFrame } from "@/components/site/SiteFrame";
import { ProductCatalogue, type CatalogueItem } from "@/components/site/products/ProductCatalogue";
import { Eyebrow } from "@/components/site/home/landing/primitives";
import {
	categoryLabel,
	productDefinitions,
} from "@/lib/content/products";
import { pageMetadata } from "@/lib/domain/queries";

export const metadata: Metadata = pageMetadata({
	title: "Products",
	description:
		"Explore the Sky Genesis Enterprise ecosystem: cloud infrastructure, software and development, business services, and media and entertainment.",
	path: "/products",
});

export default function ProductsPage() {
	const items: CatalogueItem[] = productDefinitions
		.filter((product) => product.published)
		.map((product) => ({
			id: product.id,
			name: product.name,
			category: product.category,
			categoryName: categoryLabel(product.category),
			href: product.canonicalPath,
			shortDescription: product.shortDescription,
			icon: product.icon,
			logoSrc: product.logoSrc,
			searchAliases: product.searchAliases,
		}));

	return (
		<div className="relative overflow-hidden bg-background text-foreground">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-y-0 left-1/2 z-[3] hidden w-full max-w-[1536px] -translate-x-1/2 border-x border-dashed border-border/70 xl:block"
			/>
			<section className="relative overflow-hidden border-b border-border">
				<div aria-hidden="true" className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
				<SiteFrame className="relative flex flex-col items-center gap-5 py-12 text-center sm:py-16 lg:py-20">
					<Eyebrow label="Sky Genesis Enterprise products" accent="#818cf8" />
					<h1 className="lp-fu mx-auto max-w-4xl text-balance font-sans text-[40px] font-medium leading-[1.07] tracking-[-0.04em] text-foreground sm:text-[54px] lg:text-[62px]">
						Our products.
					</h1>
					<p className="lp-fu mx-auto max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-[18px]">
						Explore the technologies, platforms and services being developed across the Sky Genesis Enterprise ecosystem.
					</p>
					<div className="lp-fu mt-1 flex flex-col items-center gap-3 sm:flex-row">
						<Link
							href="/products/notploy"
							variant="plain"
							className="group inline-flex h-11 items-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							Discover Notploy
							<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
						</Link>
						<Link
							href="/company/about"
							variant="plain"
							className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							About Sky Genesis Enterprise
						</Link>
					</div>
				</SiteFrame>
			</section>

			<ProductCatalogue items={items} />

			<section className="lp-cta relative overflow-hidden py-20 sm:py-24">
				<SiteFrame className="relative z-[2] mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
					<h2 className="text-balance font-sans text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-5xl sm:leading-[1.04]">
						One ecosystem. Multiple possibilities.
					</h2>
					<p className="max-w-xl text-balance text-base leading-relaxed text-muted-foreground">
						Discover how Sky Genesis Enterprise technologies can fit your organisation, industry or deployment model.
					</p>
					<div className="mt-1 flex flex-col items-center gap-3 sm:flex-row">
						<Link
							href="/solutions"
							variant="plain"
							className="group inline-flex h-11 items-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							Explore solutions
							<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
						</Link>
						<Link
							href="/contact-sales"
							variant="plain"
							className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							Contact sales
						</Link>
					</div>
				</SiteFrame>
			</section>
		</div>
	);
}
