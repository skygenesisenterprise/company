import { Link } from "@company/react";
import { ProductMark } from "@/components/site/products/ProductMark";
import { SiteFrame } from "@/components/site/SiteFrame";
import { homeHero } from "@/lib/content/home";
import { getProductBySlug } from "@/lib/content/products";

export function HeroSection() {
	const featuredProduct = getProductBySlug(homeHero.featured.productId);

	return (
		<section className="relative overflow-hidden border-b border-border lg:min-h-[700px]">
			<div aria-hidden="true" className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_55%_50%_at_50%_18%,rgba(99,102,241,0.13),transparent_72%)]"
			/>
			<div
				aria-hidden="true"
				className="lp-grid pointer-events-none absolute inset-x-0 top-0 h-[620px] opacity-40"
			/>
			<SiteFrame className="relative flex min-h-[560px] flex-col items-center justify-center gap-5 pb-16 pt-16 text-center sm:pb-20 sm:pt-20 lg:min-h-[700px] lg:pb-16 lg:pt-20">
				<a
					href={homeHero.eyebrowLink.href}
					className="lp-fu group inline-flex h-8 items-center gap-2 rounded-full border border-border bg-card/40 py-1 pl-1 pr-3 text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<span className="rounded-full bg-foreground px-2 py-0.5 text-[11px] font-medium text-background">
						{homeHero.eyebrow}
					</span>
					<span className="whitespace-nowrap">{homeHero.eyebrowLink.label}</span>
					<span aria-hidden="true" className="text-sm transition-transform duration-200 group-hover:translate-x-0.5">
						→
					</span>
				</a>

				<h1
					className="lp-fu mx-auto max-w-4xl text-balance font-sans text-[40px] font-medium leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[56px] lg:text-[64px]"
					style={{ animationDelay: "80ms" }}
				>
					{homeHero.title}
					<br />
					{homeHero.highlight}
				</h1>

				<p
					className="lp-fu mx-auto max-w-[660px] text-balance text-base leading-[1.6] text-muted-foreground sm:text-[18px] lg:text-[19px]"
					style={{ animationDelay: "160ms" }}
				>
					{homeHero.description}
				</p>

				<div
					className="lp-fu mt-1 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
					style={{ animationDelay: "240ms" }}
				>
					<Link
						href={homeHero.primaryCta.href}
						variant="plain"
						className="group inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
					>
						{homeHero.primaryCta.label}
						<span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
							→
						</span>
					</Link>
					<Link
						href={homeHero.secondaryCta.href}
						variant="plain"
						className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-card/30 px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
					>
						{homeHero.secondaryCta.label}
					</Link>
				</div>

				{featuredProduct ? (
					<Link
						href={homeHero.featured.href}
						variant="plain"
						className="lp-fu group mt-2 flex w-full max-w-[520px] items-center gap-3 rounded-xl border border-border bg-card/50 p-3 text-left no-underline! transition-colors hover:border-foreground/25 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						style={{ animationDelay: "320ms" }}
					>
						<ProductMark
							product={featuredProduct}
							className="size-10 rounded-lg border border-border bg-background/70 p-1.5"
						/>
						<span className="min-w-0 flex-1">
							<span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
								{homeHero.featured.label}
							</span>
							<span className="mt-1 block text-sm font-medium leading-snug text-foreground">
								{homeHero.featured.text}
							</span>
						</span>
						<span
							aria-hidden="true"
							className="flex-none pr-1 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
						>
							→
						</span>
					</Link>
				) : null}
			</SiteFrame>
		</section>
	);
}
