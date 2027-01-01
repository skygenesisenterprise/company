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
			<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
				<div className="flex flex-col gap-5">
					<LandingHeading
						label={peopleSection.label}
						accent={peopleSection.accent}
						title={<span id="people-title">{peopleSection.title}</span>}
						description={peopleSection.statement}
					/>
					<p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
						{peopleSection.description}
					</p>
				</div>
				<ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border self-center">
					{peopleSection.values.map((value, index) => (
						<li
							key={value}
							className="flex items-baseline gap-2.5 bg-background px-4 py-3 text-sm text-muted-foreground"
						>
							<span className="font-mono text-[10px] text-primary">
								{String(index + 1).padStart(2, "0")}
							</span>
							{value}
						</li>
					))}
				</ul>
			</div>
		</LandingSection>
	);
}
