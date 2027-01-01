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
			<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center">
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
			</div>
		</LandingSection>
	);
}
