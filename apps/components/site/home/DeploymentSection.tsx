import { Link } from "@company/react";
import { ProductMark } from "@/components/site/products/ProductMark";
import { SiteFrame } from "@/components/site/SiteFrame";
import { activityAreas } from "@/lib/content/home";
import { productDefinitions } from "@/lib/content/products";
import { EcosystemIllustration } from "./EcosystemIllustrations";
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
					description="We develop technologies across infrastructure, software, business services and digital experiences."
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
									className="group flex h-full flex-col no-underline! transition-colors hover:bg-card"
								>
									<div className="border-b border-border bg-card/25 px-5 py-4">
										<EcosystemIllustration category={area.id} />
									</div>
									<div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
										<div className="flex items-start justify-between gap-4">
											<div>
												<Eyebrow index={area.index} label={area.title} accent="#60a5fa" />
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
										<ul className="mt-auto grid grid-cols-2 gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
											{products.map((product) => (
												<li key={product.id} className="flex min-w-0 items-center gap-2">
													<ProductMark product={product} className="size-5 text-[8px]" />
													<span className="truncate">{product.name}</span>
												</li>
											))}
										</ul>
										<span className="pt-1 text-xs font-medium text-primary underline-offset-4 group-hover:underline">
											Explore {area.title} →
										</span>
									</div>
								</Link>
							</li>
						);
					})}
				</ul>
			</div>
		</LandingSection>
	);
}
