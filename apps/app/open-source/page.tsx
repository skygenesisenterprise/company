import { Link } from "@company/react";
import type { Metadata } from "next";
import { CtaBand, Section } from "@/components/site/Sections";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFrame } from "@/components/site/SiteFrame";
import { productDefinitions } from "@/lib/content/products";
import { links } from "@/lib/content/site";
import { pageMetadata } from "@/lib/domain/queries";

export const metadata: Metadata = pageMetadata({
	title: "Open Source",
	description:
		"Built in the open: explore Sky Genesis Enterprise repositories, projects and contribution routes on GitHub.",
	path: "/open-source",
});

export default function OpenSourcePage() {
	const withRepositories = productDefinitions.filter(
		(product) => product.published && product.repositories && product.repositories.length > 0,
	);

	return (
		<>
			<PageHeader
				eyebrow="Open source"
				title="Built in the open."
				description="We believe great technology grows through transparency, collaboration and shared knowledge."
				breadcrumbs={[{ name: "Open source", path: "/open-source" }]}
				actions={
					<>
						<Link
							href={links.githubOrg}
							variant="plain"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-foreground px-4 text-sm font-semibold text-background no-underline transition-colors hover:bg-foreground/85"
						>
							Sky Genesis Enterprise on GitHub ↗
						</Link>
						<Link
							href="/developers/contributing"
							variant="plain"
							className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/25 hover:bg-muted"
						>
							How to contribute
						</Link>
					</>
				}
			/>

			<Section title="Selected public projects">
				<ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
					{withRepositories.map((product) => (
						<li key={product.id} className="bg-background p-5 sm:p-6">
							<h2 className="text-base font-semibold text-foreground">{product.name}</h2>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{product.shortDescription}
							</p>
							<ul className="mt-3 space-y-1.5 font-mono text-xs text-muted-foreground">
								{product.repositories?.map((repository) => (
									<li key={repository.name}>
										<a
											href={`https://github.com/${repository.owner}/${repository.name}`}
											target="_blank"
											rel="noopener noreferrer"
											className="text-primary underline-offset-4 hover:underline"
										>
											{repository.owner}/{repository.name} ↗
										</a>
									</li>
								))}
							</ul>
							<Link
								href={product.canonicalPath}
								variant="plain"
								className="mt-4 inline-flex text-sm font-medium text-foreground no-underline underline-offset-4 hover:underline"
							>
								View product →
							</Link>
						</li>
					))}
				</ul>
			</Section>

			<SiteFrame>
				<CtaBand
					title="Contribute or follow our work"
					description="Open issues, join discussions and contribute through the Sky Genesis Enterprise GitHub organisation."
					primary={{ href: links.githubOrg, label: "Explore GitHub", external: true }}
					secondary={{ href: "/products/notploy", label: "Discover Notploy" }}
				/>
			</SiteFrame>
		</>
	);
}
