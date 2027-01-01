import { SiteFrame } from "@/components/site/SiteFrame";
import { getOpenSourceActivity } from "@/lib/content/github";
import { openSourceSection } from "@/lib/content/home";
import { links } from "@/lib/content/site";
import { Eyebrow, SectionBg } from "./landing/primitives";

function formatCount(value: number): string {
	return new Intl.NumberFormat("en-GB").format(value);
}

export async function OpenSourceSection() {
	const accent = openSourceSection.accent;
	const activity = await getOpenSourceActivity();

	return (
		<section
			id="open-source"
			aria-labelledby="open-source-title"
			className="relative scroll-mt-20 overflow-hidden border-t border-border py-24 sm:py-28"
		>
			<SectionBg pattern="hl" accent={accent} />
			<SiteFrame className="relative z-[1] flex flex-col gap-12">
				<div className="flex flex-wrap items-end justify-between gap-6">
					<div className="flex max-w-[640px] flex-col gap-5">
						<Eyebrow label={openSourceSection.label} accent={accent} />
						<h2
							id="open-source-title"
							className="text-balance font-sans text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[52px]"
						>
							{openSourceSection.title}
						</h2>
						<p className="text-lg leading-relaxed text-muted-foreground">
							{openSourceSection.description}
						</p>
					</div>
					<a
						href={links.githubOrg}
						target="_blank"
						rel="noreferrer"
						className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-muted"
					>
						{openSourceSection.github.label}
						<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">↗</span>
					</a>
				</div>

				{activity.metrics ? (
					<dl className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-border py-5">
						<div className="flex items-baseline gap-3">
							<dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
								{openSourceSection.metrics.publicRepositories}
							</dt>
							<dd className="font-display text-2xl font-medium tracking-[-0.03em] text-foreground">
								{formatCount(activity.metrics.publicRepositories)}
							</dd>
						</div>
						{activity.metrics.totalStars !== null ? (
							<div className="flex items-baseline gap-3">
								<dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
									{openSourceSection.metrics.totalStars}
								</dt>
								<dd className="font-display text-2xl font-medium tracking-[-0.03em] text-foreground">
									{formatCount(activity.metrics.totalStars)}
								</dd>
							</div>
						) : null}
						<p className="ml-auto max-w-md text-[11px] leading-relaxed text-muted-foreground">
							Public figures read from the GitHub organisation API at build time. Repository
							counts describe public projects, not finished products.
						</p>
					</dl>
				) : null}

				<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
					{activity.repositories.map((repository) => (
						<li key={repository.repo} className="flex flex-col gap-3 bg-background p-6">
							<div className="flex items-start justify-between gap-3">
								<div>
									<p className="font-mono text-[10px] uppercase tracking-[0.1em] text-primary">
										{repository.productName}
									</p>
									<h3 className="mt-1 font-mono text-sm font-semibold text-foreground">
										{repository.repo}
									</h3>
								</div>
								<a
									href={repository.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`View ${repository.repo} on GitHub`}
									className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								>
									<span aria-hidden="true">↗</span>
								</a>
							</div>
							<p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
								{repository.description}
							</p>
							<div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
								{repository.language ? <span>{repository.language}</span> : null}
								{repository.stars !== null ? (
									<span>{formatCount(repository.stars)} stars</span>
								) : null}
								{repository.license ? <span>{repository.license}</span> : null}
								<a
									href={repository.href}
									target="_blank"
									rel="noopener noreferrer"
									className="ml-auto text-foreground underline-offset-4 hover:underline"
								>
									GitHub ↗
								</a>
							</div>
						</li>
					))}
				</ul>

				<div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
					<a
						href={openSourceSection.ecosystem.href}
						className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary no-underline underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{openSourceSection.ecosystem.label}
						<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
					</a>
					<p className="text-[11px] text-muted-foreground">
						Featured repositories are linked directly on GitHub. No private repositories are counted.
					</p>
				</div>
			</SiteFrame>
		</section>
	);
}
