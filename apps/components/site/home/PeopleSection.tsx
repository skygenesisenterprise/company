import { peopleSection } from "@/lib/content/home";
import { LandingHeading, LandingSection, SectionBg } from "./landing/primitives";

export function PeopleSection() {
	return (
		<LandingSection
			id="people"
			ariaLabelledBy="people-title"
			bg={<SectionBg reverse />}
			className="py-20 sm:py-24"
		>
			<div className="flex flex-col gap-10">
				<LandingHeading
					label={peopleSection.label}
					accent={peopleSection.accent}
					title={<span id="people-title">{peopleSection.title}</span>}
					description={peopleSection.statement}
				/>
				<ul className="flex flex-wrap gap-2">
					{peopleSection.values.map((value) => (
						<li
							key={value}
							className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground"
						>
							{value}
						</li>
					))}
				</ul>
			</div>
		</LandingSection>
	);
}
