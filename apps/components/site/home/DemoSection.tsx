import { Link } from "@company/react";
import { PlatformDemo } from "@/components/site/demos/PlatformDemo";
import { SiteFrame } from "@/components/site/SiteFrame";
import { featuredProductSection } from "@/lib/content/home";
import { LandingHeading } from "./landing/primitives";

export function DemoSection() {
	return (
		<section
			id="demo"
			aria-label="Featured product: Notploy"
			className="relative scroll-mt-20 border-b border-border py-16 sm:py-20"
		>
			<SiteFrame className="flex flex-col gap-10">
				<div className="flex flex-col items-center gap-4">
					<LandingHeading
						center
						label={featuredProductSection.label}
						accent={featuredProductSection.accent}
						title={featuredProductSection.title}
						description={featuredProductSection.description}
					/>
					<p className="text-sm font-medium text-foreground">{featuredProductSection.statement}</p>
				</div>
				<PlatformDemo />
				<div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
					<Link
						href={featuredProductSection.productHref}
						variant="plain"
						className="group inline-flex h-11 items-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{featuredProductSection.productLabel}
						<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
					</Link>
					<Link
						href={featuredProductSection.websiteHref}
						variant="plain"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{featuredProductSection.websiteLabel} ↗
					</Link>
					<Link
						href={featuredProductSection.githubHref}
						variant="plain"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{featuredProductSection.githubLabel} ↗
					</Link>
				</div>
			</SiteFrame>
		</section>
	);
}
