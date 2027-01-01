import type { Metadata } from "next";
import Link from "next/link";
import { ContactSalesForm } from "@/components/forms/ContactSalesForm";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Sections";
import { links } from "@/lib/content/site";
import { pageMetadata } from "@/lib/domain/queries";

export const metadata: Metadata = pageMetadata({
	title: "Contact sales",
	description:
		"Contact Sky Genesis Enterprise about products, partnerships, technical questions, open source or press inquiries.",
	path: "/contact-sales",
});

export default function ContactSalesPage() {
	return (
		<>
			<PageHeader
				eyebrow="Contact"
				title="Talk to Sky Genesis Enterprise"
				description="Use this form for general inquiries, sales, technical questions, partnerships, open-source questions and press requests. Include the product or project concerned so your message reaches the right team."
				breadcrumbs={[{ name: "Contact sales", path: "/contact-sales" }]}
			/>

			<Section>
				<div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.65fr)]">
					<ContactSalesForm />

					<aside className="space-y-6">
						<div className="border border-border p-5">
							<h2 className="text-sm font-semibold">What you can ask about</h2>
							<ul className="mt-3 space-y-2 text-sm text-muted-foreground">
								<li>Products and projects in the Sky Genesis Enterprise ecosystem.</li>
								<li>Partnership, technical and open-source collaboration.</li>
								<li>Commercial questions and institutional inquiries.</li>
								<li>Press and media requests.</li>
							</ul>
						</div>
						<div className="border border-border p-5">
							<h2 className="text-sm font-semibold">What this form does not do</h2>
							<ul className="mt-3 space-y-2 text-sm text-muted-foreground">
								<li>Create an account or reserve capacity.</li>
								<li>Constitute a commercial offer.</li>
								<li>Subscribe you to marketing.</li>
							</ul>
						</div>
						<div className="border border-border p-5 text-sm">
							<h2 className="font-semibold">Other routes</h2>
							<ul className="mt-2 space-y-1.5 text-muted-foreground">
								<li>
									<Link href="/company/contact" className="underline underline-offset-4 hover:text-foreground">
										Contact page
									</Link>
								</li>
								<li>
									<a
										href={links.githubOrg}
										target="_blank"
										rel="noreferrer"
										className="underline underline-offset-4 hover:text-foreground"
									>
										GitHub organisation
									</a>
								</li>
								<li>
									<Link href="/resources/help" className="underline underline-offset-4 hover:text-foreground">
										Help Center
									</Link>
								</li>
							</ul>
						</div>
					</aside>
				</div>
			</Section>
		</>
	);
}
