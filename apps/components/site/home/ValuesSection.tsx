import { Link } from "@company/react";
import { valuesSection } from "@/lib/content/home";
import { LandingHeading, LandingSection } from "./landing/primitives";

export function ValuesSection() {
	return (
		<LandingSection
			id="values"
			ariaLabelledBy="values-title"
			className="py-20 sm:py-24"
		>
			<div className="flex flex-col gap-10">
				<div className="flex flex-wrap items-end justify-between gap-6">
					<LandingHeading
						label={valuesSection.label}
						accent={valuesSection.accent}
						title={<span id="values-title">{valuesSection.title}</span>}
					/>
					<Link
						href={valuesSection.cta.href}
						variant="plain"
						className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted"
					>
						{valuesSection.cta.label}
						<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
					</Link>
				</div>
				<ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
					{valuesSection.items.map((value) => (
						<li key={value.number} className="flex flex-col gap-2 bg-background p-6">
							<span className="font-mono text-[11px] text-primary">{value.number}</span>
							<h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">
								{value.title}
							</h3>
							<p className="text-sm leading-relaxed text-muted-foreground">
								{value.description}
							</p>
							<ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-3 text-[11px] text-muted-foreground/80">
								{value.examples.map((example) => (
									<li key={example}>{example}</li>
								))}
							</ul>
						</li>
					))}
				</ol>
			</div>
		</LandingSection>
	);
}
