import Link from "next/link";
import { SiteFrame } from "@/components/site/SiteFrame";
import { Marquee } from "@/components/site/shared/Marquee";
import { ecosystemSection } from "@/lib/content/home";
import { getNavigationProducts, productDefinitions } from "@/lib/content/products";

const FEATURED_NAMES = [
	"Notploy",
	"Aether Office",
	"Giteria",
	"Guilderia",
	"Nocker",
	"ZenthCloud",
	"OblivionOS",
	"Astron Collection",
];

const PRODUCTS = getNavigationProducts().filter((product) =>
	FEATURED_NAMES.includes(product.name),
);

export function TechnologySection() {
	return (
		<section
			id="ecosystem"
			aria-labelledby="ecosystem-strip-title"
			className="relative w-full overflow-hidden border-b border-border bg-background py-4 sm:py-5"
		>
			<SiteFrame className="flex flex-col gap-3">
				<div className="flex justify-center text-center">
					<h2
						id="ecosystem-strip-title"
						className="text-balance text-xs font-medium tracking-[-0.01em] text-muted-foreground"
					>
						{ecosystemSection.supporting}
					</h2>
				</div>

				<Marquee
					direction="left"
					speed={30}
					gap={56}
					pauseOnHover
					pauseOnFocus
					showControls
					fadeEdges
					alwaysAnimate
					ariaLabel="Sky Genesis Enterprise product ecosystem"
					controlsLabel="product identities"
					className="[--gap:46px] sm:[--gap:70px]"
				>
					{PRODUCTS.map((product) => (
						<Link
							key={product.id}
							href={product.canonicalPath}
							className="inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.02em] text-muted-foreground no-underline transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							<span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
							<span>{product.name}</span>
						</Link>
					))}
				</Marquee>

				<div className="flex justify-center">
					<Link
						href="/products"
						className="text-xs font-medium text-muted-foreground no-underline underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						Explore all {productDefinitions.length} product families →
					</Link>
				</div>
			</SiteFrame>
		</section>
	);
}
