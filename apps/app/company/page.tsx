import { CtaBand, Section } from "@/components/site/Sections";
import { PageHeader } from "@/components/site/PageHeader";
import { companyPages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/domain/queries";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
	title: "Company",
	description:
		"About Sky Genesis Enterprise: mission, values, digital sovereignty, research and innovation, careers, partners, contact and newsroom.",
	path: "/company",
});

export default function CompanyPage() {
	return (
		<>
			<PageHeader
				eyebrow="Company"
				title="Sky Genesis Enterprise"
				description="An emerging Belgian technology company developing open software, infrastructure and digital services. European roots. Global ambitions."
				breadcrumbs={[{ name: "Company", path: "/company" }]}
			/>

			<Section title="Company information">
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{companyPages.map((page) => (
						<Link
							key={page.path}
							href={page.path}
							className="flex h-full flex-col border border-border p-6 hover:bg-muted/50"
						>
							<h2 className="font-display text-lg">{page.title}</h2>
							<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
								{page.description}
							</p>
							<span className="mt-4 text-sm font-medium text-primary">Read →</span>
						</Link>
					))}
				</div>
			</Section>

			<Section title="What we stand for">
				<div className="grid gap-8 lg:grid-cols-2">
					<div className="border border-border p-6">
						<h3 className="font-display text-lg">Our convictions</h3>
						<ul className="mt-3 space-y-2 text-sm text-muted-foreground">
							<li>Digital sovereignty and meaningful control over technology.</li>
							<li>Open standards, transparency and open-source collaboration.</li>
							<li>Privacy and security integrated into product design.</li>
							<li>Interoperability and freedom to choose deployment models.</li>
						</ul>
					</div>
					<div className="border border-border p-6">
						<h3 className="font-display text-lg">What we do not claim</h3>
						<ul className="mt-3 space-y-2 text-sm text-muted-foreground">
							<li>Certifications, audit results or regulatory approvals we do not hold.</li>
							<li>Uptime percentages or service-level commitments outside a contract.</li>
							<li>Named customers, financial licences or telecom authorisations.</li>
							<li>Offices or infrastructure locations that are not verified.</li>
						</ul>
					</div>
				</div>
			</Section>

			<CtaBand
				title="Talk to the right team"
				description="Commercial, technical and partnership requests take different routes. Choose the one that matches your question."
				primary={{ href: "/contact-sales", label: "Contact sales" }}
				secondary={{ href: "/company/contact", label: "All contact routes" }}
			/>
		</>
	);
}
