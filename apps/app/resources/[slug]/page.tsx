import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, LinkList, Section } from "@/components/site/Sections";
import { PageHeader } from "@/components/site/PageHeader";
import { resourceBySlug, resourcePages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/domain/queries";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
	return resourcePages.map((page) => ({
		slug: page.path.split("/").pop() ?? "",
	}));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const page = resourceBySlug.get(slug);
	if (!page) return { title: "Page not found", robots: { index: false } };
	return pageMetadata({ title: page.title, description: page.description, path: page.path });
}

export default async function ResourceDetailPage({ params }: PageProps) {
	const { slug } = await params;
	const page = resourceBySlug.get(slug);
	if (!page) notFound();

	return (
		<>
			<PageHeader
				eyebrow={page.eyebrow}
				title={page.title}
				description={page.description}
				breadcrumbs={[
					{ name: "Resources", path: "/resources" },
					{ name: page.title, path: page.path },
				]}
			/>
			<Section>
				<div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)]">
					<div className="space-y-8">
						<p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{page.intro}</p>
						{page.sections.map((section) => (
							<div key={section.heading}>
								<h2 className="font-display text-xl tracking-tight">{section.heading}</h2>
								<p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{section.body}</p>
							</div>
						))}
					</div>
					{page.related && page.related.length > 0 && (
						<div>
							<h2 className="mb-3 text-sm font-semibold">Related</h2>
							<LinkList links={page.related} />
						</div>
					)}
				</div>
			</Section>
			<CtaBand
				title="Still looking for an answer?"
				description="Tell us the product and your question. We route it to the right team."
				primary={{ href: "/company/contact", label: "Contact" }}
				secondary={{ href: "/resources", label: "All resources" }}
			/>
		</>
	);
}
