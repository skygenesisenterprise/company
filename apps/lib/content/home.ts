import { links } from "./site";

export type FaqEntry = { question: string; answer: string };

export type HomePoint = { title: string; description: string };

export const homeHero = {
	eyebrow: "European technology company",
	eyebrowLink: { label: "Discover our mission", href: "/company/mission" },
	title: "Building technology.",
	highlight: "Empowering independence.",
	description:
		"We develop open technologies, software and infrastructure to give people and organizations greater control over their digital future.",
	primaryCta: { label: "Explore products", href: "/products" },
	secondaryCta: { label: "Discover our company", href: "/company/about" },
} as const;

export const ecosystemSection = {
	heading: "Explore the Sky Genesis Enterprise ecosystem.",
	supporting:
		"Explore the Sky Genesis Enterprise ecosystem.",
} as const;

export const activityAreas = [
	{
		id: "cloud-infrastructure",
		title: "Cloud & Infrastructure",
		description: "Build, deploy and operate modern infrastructure.",
	},
	{
		id: "software-development",
		title: "Software & Development",
		description: "Create, communicate and collaborate with open technologies.",
	},
	{
		id: "business-services",
		title: "Business & Services",
		description: "Explore new approaches to digital services and business tools.",
	},
	{
		id: "media-entertainment",
		title: "Media & Entertainment",
		description: "Discover new ways to connect, create and share.",
	},
] as const;

export const featuredProductSection = {
	label: "Flagship product",
	accent: "#a78bfa",
	title: "The technology behind our infrastructure.",
	description:
		"Notploy is our open-source platform for deploying applications, managing servers and operating infrastructure.",
	productId: "notploy",
	productHref: "/products/notploy",
	websiteHref: links.notploy,
	websiteLabel: "Visit notploy.com",
	githubHref: links.notployRepo,
} as const;

export const missionSection = {
	label: "Our mission",
	accent: "#818cf8",
	title: "Technology should give you control.",
	paragraphs: [
		"We believe individuals, businesses and institutions should have the freedom to choose how their technology works, where their data lives and who operates their infrastructure.",
		"At Sky Genesis Enterprise, we are building an ecosystem of interoperable technologies designed to make digital independence more accessible.",
	],
	cta: { label: "Discover our mission", href: "/company/mission" },
} as const;

export const valuesSection = {
	label: "Our convictions",
	accent: "#60a5fa",
	title: "What we believe in.",
	cta: { label: "Explore our values", href: "/company/values" },
	items: [
		{
			number: "01",
			title: "Digital Sovereignty",
			description:
				"People and organizations should retain meaningful control over their technology, infrastructure and data.",
		},
		{
			number: "02",
			title: "Open Technology",
			description:
				"We support open standards, transparent development and collaboration through open-source technologies.",
		},
		{
			number: "03",
			title: "Privacy & Security",
			description:
				"We aim to integrate privacy and security into the design and development of our products.",
		},
		{
			number: "04",
			title: "Human-Centered Innovation",
			description:
				"We develop technology to help people learn, create, collaborate and solve meaningful problems.",
		},
		{
			number: "05",
			title: "Freedom of Choice",
			description:
				"We promote interoperability, portability and freedom to choose between different deployment models.",
		},
		{
			number: "06",
			title: "Long-Term Thinking",
			description:
				"We value sustainable engineering, maintainability and responsible technological development.",
		},
	],
} as const;

export const europeSection = {
	label: "European identity",
	accent: "#34d399",
	title: "European roots. Global ambitions.",
	paragraphs: [
		"Born in Belgium, Sky Genesis Enterprise is building a European technology ecosystem with a global perspective.",
		"We believe Europe should have the ability to develop, operate and maintain its own digital infrastructure while contributing to an open and interconnected world.",
	],
	note: "European by origin. Open by conviction. Independent by design. Human at heart.",
} as const;

export const openSourceSection = {
	label: "Open source",
	accent: "#818cf8",
	title: "Built in the open.",
	description:
		"We believe great technology grows through transparency, collaboration and shared knowledge.",
	github: { label: "View on GitHub", href: links.githubOrg },
} as const;

export const peopleSection = {
	label: "People and culture",
	accent: "#f472b6",
	title: "People behind technology.",
	statement:
		"We want people to have the freedom to think, create and innovate.",
	values: [
		"Curiosity",
		"Ownership",
		"Transparency",
		"Excellence",
		"Collaboration",
		"Respect",
		"Initiative",
		"Ambition",
	],
} as const;

export const finalCta = {
	title: "Let's build the future together.",
	description:
		"Explore our products, connect with the team or join us in the open on GitHub.",
	primary: { label: "Explore our products", href: "/products" },
	secondary: { label: "Contact us", href: "/contact-sales" },
	tertiary: { label: "Explore GitHub", href: links.githubOrg, external: true },
} as const;
