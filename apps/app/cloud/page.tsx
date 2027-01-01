import { CapabilityPage } from "@/components/site/CapabilityPage";
import { pageMetadata } from "@/lib/domain/queries";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
	title: "company Cloud",
	description: "Discover the hosted company experience for your applications.",
	path: "/cloud",
});

export default function CloudPage() {
	return (
		<CapabilityPage
			destinationId="cloud"
			eyebrow="Deployment model"
			parent={{ name: "Solutions", path: "/solutions" }}
		/>
	);
}
