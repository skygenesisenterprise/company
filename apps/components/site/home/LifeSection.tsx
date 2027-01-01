import { SiteFrame } from "@/components/site/SiteFrame";
import { lifeEntries, youtubeChannelUrl } from "@/lib/content/updates";
import { Eyebrow } from "./landing/primitives";

/**
 * Conditional "Life at Sky Genesis Enterprise" section.
 * Hidden unless verified videos, articles or events exist.
 */
export function LifeSection() {
	if (lifeEntries.length === 0) return null;

	return (
		<section
			id="life"
			aria-labelledby="life-title"
			className="relative border-t border-border py-20 sm:py-24"
		>
			<SiteFrame className="flex flex-col gap-10">
				<Eyebrow label="Life at SGE" accent="#f472b6" />
				<h2
					id="life-title"
					className="text-balance font-sans text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl"
				>
					Life at Sky Genesis Enterprise.
				</h2>
				<ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					{lifeEntries.map((entry) => (
						<li key={entry.id} className="rounded-xl border border-border bg-background p-6">
							<p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
								{entry.kind}
								{entry.publishedAt ? ` · ${entry.publishedAt}` : ""}
							</p>
							<h3 className="mt-2 text-lg font-semibold text-foreground">{entry.title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>
							<a
								href={entry.href}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-4 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
							>
								Open ↗
							</a>
						</li>
					))}
				</ul>
				{youtubeChannelUrl ? (
					<a
						href={youtubeChannelUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-fit text-sm font-medium text-foreground underline-offset-4 hover:underline"
					>
						Visit the official YouTube channel ↗
					</a>
				) : null}
			</SiteFrame>
		</section>
	);
}
