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
			<div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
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
