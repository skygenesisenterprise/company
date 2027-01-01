import Link from "next/link";
import { ProductMark } from "@/components/site/products/ProductMark";
import { SiteFrame } from "@/components/site/SiteFrame";
import { Marquee } from "@/components/site/shared/Marquee";
import { ecosystemSection } from "@/lib/content/home";
import { getNavigationProducts, productDefinitions } from "@/lib/content/products";

const PRODUCTS = getNavigationProducts().filter((product) => product.featured);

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
						className="text-balance text-sm font-medium tracking-[-0.01em] text-muted-foreground"
					>
						{ecosystemSection.heading}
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
					ariaLabel={`Sky Genesis Enterprise product ecosystem — ${productDefinitions.length} product families`}
					controlsLabel="product identities"
					className="[--gap:42px] sm:[--gap:64px]"
				>
					{PRODUCTS.map((product) => (
						<Link
							key={product.id}
							href={product.canonicalPath}
							className="group inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.015em] text-muted-foreground no-underline transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						>
							<ProductMark product={product} />
							<span>{product.name}</span>
						</Link>
					))}
				</Marquee>

				<div className="flex justify-center">
					<Link
						href="/products"
						className="text-xs font-medium text-muted-foreground no-underline underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{ecosystemSection.linkLabel} →
					</Link>
				</div>
			</SiteFrame>
		</section>
	);
}
