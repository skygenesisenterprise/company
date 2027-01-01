import { Link } from "@company/react";
import { SiteFrame } from "@/components/site/SiteFrame";
import { activityAreas } from "@/lib/content/home";
import { productDefinitions } from "@/lib/content/products";
import { Eyebrow, LandingHeading, LandingSection, SectionBg } from "./landing/primitives";

export function DeploymentSection() {
	return (
		<LandingSection
			id="activity-areas"
			ariaLabelledBy="activity-areas-title"
			bg={<SectionBg />}
			className="py-20 sm:py-24"
		>
			<div className="flex flex-col gap-10">
				<LandingHeading
					label="Our ecosystem"
					accent="#60a5fa"
					title={
						<span id="activity-areas-title">
							One ecosystem.
							<br />
							Multiple possibilities.
						</span>
					}
					description="Four areas where Sky Genesis Enterprise builds open technologies, software and digital services."
				/>

				<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
					{activityAreas.map((area) => {
						const products = productDefinitions.filter(
							(product) => product.published && product.category === area.id,
						);
						return (
							<li key={area.id} className="bg-background">
								<Link
									href={`/products?category=${area.id}`}
									variant="plain"
									className="group flex h-full flex-col gap-4 p-6 no-underline! transition-colors hover:bg-card sm:p-8"
								>
									<div className="flex items-start justify-between gap-4">
										<div>
											<Eyebrow label={area.title} accent="#60a5fa" />
											<h3 className="mt-3 font-sans text-2xl font-medium tracking-[-0.03em] text-foreground group-hover:text-primary">
												{area.title}
											</h3>
										</div>
										<span
											aria-hidden="true"
											className="mt-1 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
										>
											→
										</span>
									</div>
									<p className="text-sm leading-relaxed text-muted-foreground">
										{area.description}
									</p>
									<ul className="mt-auto flex flex-wrap gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
										{products.map((product) => (
											<li
												key={product.id}
												className="rounded-md border border-border px-2.5 py-1"
											>
												{product.name}
											</li>
										))}
									</ul>
								</Link>
							</li>
						);
					})}
				</ul>
			</div>
		</LandingSection>
	);
}
