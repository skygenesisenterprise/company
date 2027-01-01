import { Link } from "@company/react";
import { SiteFrame } from "@/components/site/SiteFrame";
import { homeHero } from "@/lib/content/home";

export function HeroSection() {
	return (
		<section className="relative overflow-hidden border-b border-border">
			<div aria-hidden="true" className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
			<SiteFrame className="relative flex flex-col items-center gap-5 pb-16 pt-16 text-center sm:pb-20 sm:pt-20 lg:pb-[96px] lg:pt-[108px]">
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
			</SiteFrame>
		</section>
	);
}
