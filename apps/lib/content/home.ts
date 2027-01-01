import { links } from "./site";

export type FaqEntry = { question: string; answer: string };
export type HomePoint = { title: string; description: string };

export const homeHero = {
	eyebrow: "European technology company",
	eyebrowLink: { label: "Discover our mission", href: "/company/mission" },
	title: "Building technology.",
	highlight: "Empowering independence.",
	description:
		"From cloud infrastructure to everyday software, we build open technologies that give people and organizations control over their digital world.",
	primaryCta: { label: "Explore products", href: "/products" },
	secondaryCta: { label: "Discover our company", href: "/company/about" },
	featured: {
		label: "Featured product",
		productId: "notploy",
		text: "Discover Notploy, our open-source deployment platform",
		description: "Open-source deployment platform for applications, servers and infrastructure.",
		href: "/products/notploy",
	},
} as const;

export const ecosystemSection = {
	heading: "Explore the Sky Genesis Enterprise ecosystem.",
	supporting: "Explore the Sky Genesis Enterprise ecosystem.",
	linkLabel: "Explore all products",
} as const;

export const activityAreas = [
	{
		id: "cloud-infrastructure",
		index: "01",
		title: "Cloud & Infrastructure",
		description:
			"Build, deploy and operate modern infrastructure with greater control over your technology.",
	},
	{
		id: "software-development",
		index: "02",
		title: "Software & Development",
		description:
			"Create, communicate and collaborate through modern software and open development technologies.",
	},
	{
		id: "business-services",
		index: "03",
		title: "Business & Services",
		description:
			"Explore the development of digital services for businesses, organizations and everyday operations.",
	},
	{
		id: "media-entertainment",
		index: "04",
		title: "Media & Entertainment",
		description:
			"Discover new ways to connect communities, share information and experience digital entertainment.",
	},
] as const;

export const featuredProductSection = {
	label: "Featured product",
	accent: "#818cf8",
	title: "The technology behind our infrastructure.",
	description:
		"Notploy is our open-source platform for deploying applications, managing servers and operating infrastructure.",
	statement: "We build the tools we rely on every day.",
	productId: "notploy",
	productHref: "/products/notploy",
	productLabel: "Discover Notploy",
	websiteHref: links.notploy,
	websiteLabel: "Visit notploy.com",
	githubHref: links.notployRepo,
	githubLabel: "Explore GitHub",
} as const;

export const missionSection = {
	label: "Our mission",
	accent: "#818cf8",
	title: "Technology should give you control.",
	paragraphs: [
		"We believe individuals, businesses and institutions should have the freedom to choose how their technology works, where their data lives and who operates their infrastructure.",
		"At Sky Genesis Enterprise, we are building an ecosystem of interoperable technologies designed to make digital independence more accessible.",
	],
	points: [
		{
			title: "Infrastructure ownership",
			description: "Keep control over the servers, services and systems you depend on.",
		},
		{
			title: "Deployment flexibility",
			description: "Choose self-hosted, private, cloud or hybrid environments.",
		},
		{
			title: "Interoperability",
			description: "Connect open components instead of locking workflows into one vendor.",
		},
		{
			title: "Open standards",
			description: "Build on documented interfaces and open development practices.",
		},
		{
			title: "Data portability",
			description: "Keep your information usable and transferable between systems.",
		},
		{
			title: "Long-term independence",
			description: "Design technology you can understand, maintain and evolve.",
		},
	],
	cta: { label: "Discover our mission", href: "/company/mission" },
} as const;

export const valuesSection = {
	label: "Our principles",
	accent: "#60a5fa",
	title: "What we believe in.",
	cta: { label: "Explore our values", href: "/company/values" },
	items: [
		{
			number: "01",
			title: "Digital Sovereignty",
			description:
				"People and organizations should retain meaningful control over their infrastructure, software and data.",
			examples: ["Notploy Self", "Self-hosted technologies", "Infrastructure ownership"],
		},
		{
			number: "02",
			title: "Open Technology",
			description:
				"Open development and shared knowledge help people understand, improve and contribute to technology.",
			examples: ["Public GitHub repositories", "Developer documentation", "Open-source projects"],
		},
		{
			number: "03",
			title: "Privacy & Security",
			description:
				"Privacy and security should be considered throughout the development process.",
			examples: ["Aether Identity", "Aether Vault", "Responsible security practices"],
		},
		{
			number: "04",
			title: "Human-Centered Innovation",
			description:
				"Technology should help people think, create, learn and collaborate.",
			examples: ["Developer tooling", "Responsible AI-assisted development", "Human creativity and initiative"],
		},
		{
			number: "05",
			title: "Freedom of Choice",
			description:
				"People should have meaningful choices regarding their software, data and deployment models.",
			examples: ["Self-hosted deployment", "Open standards", "Interoperability", "Data portability"],
		},
		{
			number: "06",
			title: "Long-Term Thinking",
			description:
				"We value maintainable engineering, responsible development and technologies designed to evolve.",
			examples: ["Documentation", "Release management", "Engineering quality", "Long-term maintainability"],
		},
	],
} as const;

export const europeSection = {
	label: "European technology",
	accent: "#818cf8",
	title: "European roots. Global ambitions.",
	paragraphs: [
		"Born in Belgium, Sky Genesis Enterprise is building a European technology ecosystem with a global perspective.",
		"We believe Europe should have the ability to develop, operate and maintain its own digital infrastructure while contributing to an open and interconnected world.",
	],
	note: "European by origin. Open by conviction. Independent by design. Human at heart.",
	cta: { label: "Discover our European vision", href: "/company/sovereignty" },
	mapAlt:
		"Dotted map of Europe with Belgium highlighted in indigo and a marker for the Liège region.",
	mapCaption:
		"Conceptual illustration based on Natural Earth public-domain boundaries. Belgium and the Liège region are highlighted. It does not represent offices, data centres or operating locations.",
} as const;

export const openSourceSection = {
	label: "Open source",
	accent: "#818cf8",
	title: "Built in the open.",
	description:
		"We believe great technology grows through transparency, collaboration and shared knowledge.",
	github: { label: "Explore GitHub", href: links.githubOrg },
	ecosystem: { label: "Discover our open-source ecosystem", href: "/open-source" },
	featuredRepositories: [
		{ repo: "notploy", productSlug: "notploy" },
		{ repo: "aether-meet", productSlug: "aether-office" },
		{ repo: "aether-identity", productSlug: "aether-office" },
		{ repo: "giteria", productSlug: "giteria" },
		{ repo: "astron-collection", productSlug: "astron-collection" },
		{ repo: "edl-lang", productSlug: "edl" },
	],
	metrics: {
		publicRepositories: "Public repositories",
		totalStars: "Stars across public repositories",
	},
} as const;

export const peopleSection = {
	label: "Our culture",
	accent: "#f472b6",
	title: "People behind technology.",
	statement:
		"We believe people should have the freedom to think, create, experiment and innovate.",
	description:
		"Our ambition is to build an environment where curiosity, responsibility and collaboration help people develop meaningful technology.",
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
		"Discover our technologies, contribute to our open-source projects or get in touch with Sky Genesis Enterprise.",
	primary: { label: "Explore products", href: "/products" },
	secondary: { label: "Contact us", href: "/contact-sales" },
	tertiary: { label: "Explore GitHub", href: links.githubOrg, external: true },
} as const;
