import type { Metadata } from "next";
import { HeroSection } from "@/components/site/home/HeroSection";
import { TechnologySection } from "@/components/site/home/TechnologySection";
import { DemoSection } from "@/components/site/home/DemoSection";
import { DeploymentSection } from "@/components/site/home/DeploymentSection";
import { MissionSection } from "@/components/site/home/MissionSection";
import { ValuesSection } from "@/components/site/home/ValuesSection";
import { EuropeanIdentitySection } from "@/components/site/home/EuropeanIdentitySection";
import { OpenSourceSection } from "@/components/site/home/OpenSourceSection";
import { PeopleSection } from "@/components/site/home/PeopleSection";
import { NewsSection } from "@/components/site/home/NewsSection";
import { LifeSection } from "@/components/site/home/LifeSection";
import { FinalCtaSection } from "@/components/site/home/FinalCtaSection";
import { getHomepageNews, lifeEntries } from "@/lib/content/updates";
import { links } from "@/lib/content/site";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/domain/queries";

const title = "Sky Genesis Enterprise — Building technology. Empowering independence.";
const description =
	"Sky Genesis Enterprise develops open software, infrastructure and digital services for a more independent digital future.";

export const metadata: Metadata = {
	...pageMetadata({ title, description, path: "/" }),
	title: { absolute: title },
};

const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			name: SITE_NAME,
			alternateName: "SGE",
			url: SITE_URL,
			logo: `${SITE_URL}/icon.svg`,
			description,
			foundingLocation: { "@type": "Place", name: "Belgium" },
			sameAs: [links.githubOrg],
		},
		{
			"@type": "WebSite",
			name: SITE_NAME,
			url: SITE_URL,
			inLanguage: "en",
			description,
		},
	],
};

export default function HomePage() {
	const hasNews = getHomepageNews().length > 0;
	const hasLife = lifeEntries.length > 0;

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
			/>

			<div className="relative overflow-hidden bg-background text-foreground">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-y-0 left-1/2 z-[3] hidden w-full max-w-[1536px] -translate-x-1/2 border-x border-dashed border-border/70 xl:block"
				/>
				<main>
					<HeroSection />
					<TechnologySection />
					<DemoSection />
					<DeploymentSection />
					<MissionSection />
					<ValuesSection />
					<EuropeanIdentitySection />
					<OpenSourceSection />
					<PeopleSection />
					{hasNews ? <NewsSection /> : null}
					{hasLife ? <LifeSection /> : null}
					<FinalCtaSection />
				</main>
			</div>
		</>
	);
}
