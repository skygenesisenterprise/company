import { Link } from "@company/react";
import { europeSection } from "@/lib/content/home";
import { LandingHeading, LandingSection, SectionBg } from "./landing/primitives";

export function EuropeanIdentitySection() {
	return (
		<LandingSection
			id="europe"
			ariaLabelledBy="europe-title"
			bg={<SectionBg pattern="dots" accent={europeSection.accent} />}
			className="py-20 sm:py-24"
		>
			<div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
				<div className="flex flex-col gap-6">
					<LandingHeading
						label={europeSection.label}
						accent={europeSection.accent}
						title={<span id="europe-title">{europeSection.title}</span>}
					/>
					<div className="flex flex-col gap-5">
						{europeSection.paragraphs.map((paragraph) => (
							<p key={paragraph} className="text-base leading-relaxed text-muted-foreground sm:text-lg">
								{paragraph}
							</p>
						))}
						<p className="border-l border-border pl-4 text-sm leading-relaxed text-muted-foreground">
							{europeSection.note}
						</p>
					</div>
					<Link
						href={europeSection.cta.href}
						variant="plain"
						className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary no-underline underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{europeSection.cta.label}
						<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
					</Link>
				</div>

				<figure className="relative overflow-hidden rounded-xl border border-border bg-card/25 p-4 sm:p-6">
					<div aria-hidden="true" className="lp-grid pointer-events-none absolute inset-0 opacity-30" />
					<div className="relative mx-auto w-full max-w-[520px]">
						<img
							src="/illustrations/europe.svg"
							alt={europeSection.mapAlt}
							width={720}
							height={800}
							loading="lazy"
							className="h-auto w-full"
						/>
					</div>
					<figcaption className="relative mt-3 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
						{europeSection.mapCaption}
					</figcaption>
				</figure>
			</div>
		</LandingSection>
	);
}
