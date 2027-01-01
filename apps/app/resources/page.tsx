import { CtaBand, Section } from "@/components/site/Sections";
import { PageHeader } from "@/components/site/PageHeader";
import { resourcePages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/domain/queries";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
	title: "Resources",
	description:
		"Sky Genesis Enterprise resources: blog, guides, tutorials, release notes, support, community, trust and security information.",
	path: "/resources",
});

export default function ResourcesPage() {
	return (
		<>
			<PageHeader
				eyebrow="Resources"
				title="Learn, get support and follow our work."
				description="Guides, updates and the channels where you can reach Sky Genesis Enterprise."
				breadcrumbs={[{ name: "Resources", path: "/resources" }]}
			/>

			<Section title="Explore resources">
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{resourcePages.map((page) => (
						<Link
							key={page.path}
							href={page.path}
							className="flex h-full flex-col border border-border p-6 hover:bg-muted/50"
						>
							<h2 className="font-display text-lg">{page.title}</h2>
							<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
								{page.description}
							</p>
							<span className="mt-4 text-sm font-medium text-primary">Open →</span>
						</Link>
					))}
				</div>
			</Section>

			<CtaBand
				title="Cannot find an answer?"
				description="Send your question and we will route it to the right team."
				primary={{ href: "/company/contact", label: "Contact us" }}
				secondary={{ href: "/resources/help", label: "Help Center" }}
			/>
		</>
	);
}
