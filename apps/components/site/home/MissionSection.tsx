import { Link } from "@company/react";
import { missionSection } from "@/lib/content/home";
import { LandingHeading, LandingSection, SectionBg } from "./landing/primitives";

export function MissionSection() {
	return (
		<LandingSection
			id="mission"
			ariaLabelledBy="mission-title"
			bg={<SectionBg reverse />}
			className="py-20 sm:py-24"
		>
			<div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
				<LandingHeading
					label={missionSection.label}
					accent={missionSection.accent}
					title={<span id="mission-title">{missionSection.title}</span>}
				/>
				<div className="flex flex-col items-start gap-5">
					{missionSection.paragraphs.map((paragraph) => (
						<p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
							{paragraph}
						</p>
					))}
					<ul className="grid w-full gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-2">
						{missionSection.points.map((point, index) => (
							<li key={point.title} className="flex gap-3">
								<span className="mt-0.5 font-mono text-[11px] text-primary">
									{String(index + 1).padStart(2, "0")}
								</span>
								<div>
									<h3 className="text-sm font-semibold text-foreground">{point.title}</h3>
									<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
										{point.description}
									</p>
								</div>
							</li>
						))}
					</ul>
					<Link
						href={missionSection.cta.href}
						variant="plain"
						className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary no-underline underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{missionSection.cta.label}
						<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
					</Link>
				</div>
			</div>
		</LandingSection>
	);
}
