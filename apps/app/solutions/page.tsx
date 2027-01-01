import { CtaBand, Section } from "@/components/site/Sections";
import { PageHeader } from "@/components/site/PageHeader";
import { getMegaMenus } from "@/lib/content/navigation";
import { pageMetadata } from "@/lib/domain/queries";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
	title: "Solutions",
	description:
		"Sky Genesis Enterprise solutions by organisation, industry, use case and deployment model.",
	path: "/solutions",
});

export default function SolutionsPage() {
	const solutions = getMegaMenus().find((menu) => menu.id === "solutions");
	if (!solutions) return null;

	return (
		<>
			<PageHeader
				eyebrow="Solutions"
				title="Find the right fit for your organisation."
				description="Explore Sky Genesis Enterprise approaches by organisation, industry, use case and deployment model."
				breadcrumbs={[{ name: "Solutions", path: "/solutions" }]}
			/>

			{solutions.columns.map((column) => (
				<Section key={column.heading} title={column.heading}>
					<ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
						{column.items.map((item) => (
							<li key={`${column.heading}-${item.href}`} className="bg-background">
								<Link
									href={item.href}
									className="group flex h-full flex-col p-5 no-underline transition-colors hover:bg-muted/40"
								>
									<h3 className="text-base font-semibold text-foreground group-hover:text-primary">
										{item.label}
									</h3>
									{item.description ? (
										<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									) : null}
								</Link>
							</li>
						))}
					</ul>
				</Section>
			))}

			<CtaBand
				title="Discuss your context"
				description="Tell us about your organisation and what you want to achieve."
				primary={{ href: "/contact-sales", label: "Contact sales" }}
				secondary={{ href: "/products", label: "Explore products" }}
			/>
		</>
	);
}
