import { links } from "./site";

/**
 * Editorial content for corporate, solution, resource and developer routes.
 * Content describes the company and its projects without inventing commercial
 * claims, customers, certifications or availability.
 */

export type ContentSection = {
	heading: string;
	body: string;
	bullets?: string[];
};

export type DetailPage = {
	path: string;
	eyebrow: string;
	title: string;
	description: string;
	intro: string;
	sections: ContentSection[];
	related?: { label: string; href: string; external?: boolean }[];
};

export type SolutionPage = DetailPage & {
	slug: string;
	outcomes: { title: string; description: string }[];
	productIds: string[];
	fit: string[];
};

const s = (heading: string, body: string, bullets?: string[]): ContentSection => ({
	heading,
	body,
	...(bullets ? { bullets } : {}),
});

function solution(
	slug: string,
	eyebrow: string,
	title: string,
	description: string,
	intro: string,
	outcomes: [string, string][],
	productIds: string[],
	fit: string[],
	sections: ContentSection[],
): SolutionPage {
	return {
		slug,
		path: `/solutions/${slug}`,
		eyebrow,
		title,
		description,
		intro,
		outcomes: outcomes.map(([oTitle, oDescription]) => ({ title: oTitle, description: oDescription })),
		productIds,
		fit,
		sections,
	};
}

const orgContext = s(
	"How SGE approaches this",
	"We focus on interoperable open technologies, transparent development and clear choices about where software runs and who operates it.",
);
const openContext = s(
	"Open by default",
	"Our projects are developed publicly on GitHub where possible. You can follow progress, review the code and contribute.",
	[
		"Explore the source and releases in the Sky Genesis Enterprise GitHub organisation.",
		"Start with Notploy, our flagship open-source deployment platform.",
	],
);

export const solutions: SolutionPage[] = [
	solution("startups", "For Startups", "Start with technology you control", "Build your product on open infrastructure without unnecessary lock-in.", "Early-stage teams need dependable tools and the freedom to scale. Sky Genesis Enterprise develops open software and infrastructure that can grow with you.", [
		["Own your foundation", "Choose self-hosted or managed deployment as your needs change."],
		["Avoid lock-in", "Use open standards, portable deployments and transparent tooling."],
		["Grow deliberately", "Start with what you need and add capacity over time."],
	], ["notploy", "zenthcloud", "aether-office"], ["Founders building their first product", "Small technical teams", "Projects that value independence"], [orgContext, openContext],
	),
	solution("small-business", "For Small Business", "Practical technology without lock-in", "Open tools and infrastructure that small teams can operate and understand.", "Small organisations need technology that is useful, maintainable and fair. Our ecosystem combines deployment tooling, collaboration software and infrastructure projects.", [
		["Simple operations", "Tools designed to make infrastructure and applications understandable."],
		["Freedom to choose", "Self-hosted and cloud options that fit your organisation."],
		["Long-term value", "Open source reduces dependence on a single supplier."],
	], ["notploy", "aether-office", "ulis"], ["Small teams with limited IT capacity", "Organisations that want to own their data", "Businesses planning long-term tools"], [orgContext, openContext],
	),
	solution("enterprise", "For Enterprise", "Interoperable systems and infrastructure control", "Open technologies for organisations that need transparency, control and integration.", "Enterprises operate complex environments. Sky Genesis Enterprise develops open platforms and infrastructure that integrate with existing systems and give teams meaningful control.", [
		["Transparent stack", "Review the code, architecture and roadmap in public repositories."],
		["Interoperability", "Open standards and portable components reduce platform lock-in."],
		["Long-term engineering", "Projects designed for maintainability and gradual adoption."],
	], ["notploy", "zenthcloud", "nocker", "aether-office"], ["Enterprise architecture teams", "Organisations with sovereignty requirements", "Technical leaders evaluating open alternatives"], [orgContext, s("Engagement", "Contact us to discuss your requirements. We do not publish fictitious customer references or guaranteed outcomes.")],
	),
	solution("public-sector", "For Public Sector", "Digital independence for public institutions", "Open technologies that help public organisations keep control of their digital future.", "Public institutions need durable technology choices. Sky Genesis Enterprise develops open software and infrastructure with a European perspective.", [
		["Sovereign foundations", "Approaches that favour local and European infrastructure control."],
		["Open transparency", "Public code and open standards support accountability."],
		["Sustainable systems", "Long-term maintainability over short-term dependency."],
	], ["notploy", "zenthcloud", "aether-office", "ulis"], ["Public institutions", "Local and regional authorities", "Education and research bodies"], [orgContext, s("Claims", "We do not claim certifications, procurement approvals or public-sector contracts that are not verified.")],
	),
	solution("education", "For Education", "Open tools for learning and research", "Technology that helps students, educators and researchers learn and create.", "Education benefits from open, inspectable software. Our ecosystem includes productivity tools, development platforms and infrastructure projects.", [
		["Learning by doing", "Open projects can be studied, modified and improved by learners."],
		["Affordable independence", "Open source reduces recurring licence dependencies."],
		["Research infrastructure", "Tools for experimentation and reproducible environments."],
	], ["aether-office", "giteria", "edl", "notploy"], ["Schools and universities", "Researchers and labs", "Students learning software and infrastructure"], [orgContext, openContext],
	),
	solution("government", "For Government", "Sovereign infrastructure and open standards", "Explore open technologies for resilient and transparent public services.", "Government technology should be transparent, secure and accountable. Our projects explore open platforms and infrastructure that support that goal.", [
		["Transparency", "Public repositories and documented decisions."],
		["Sovereignty", "Control over where data lives and how systems operate."],
		["Interoperability", "Open interfaces reduce isolated systems and lock-in."],
	], ["zenthcloud", "notploy", "aether-office", "edl"], ["Public technology teams", "Institutions planning digital sovereignty", "Teams assessing open-source options"], [orgContext, s("No formal claims", "We do not claim government certifications, accreditations or existing public contracts.")],
	),
	solution("financial-services", "For Financial Services", "Control over data and infrastructure", "Open technology directions for organisations that need careful control of information.", "Financial organisations handle sensitive data and demanding requirements. Our infrastructure and platform projects explore transparent, controllable technology.", [
		["Data control", "Deployment models that keep data in environments you choose."],
		["Security mindset", "Privacy and security considered in product design."],
		["Portfolio exploration", "Projects such as Vaelix Bank explore digital banking software."],
	], ["notploy", "zenthcloud", "vaelix-bank", "ulis"], ["Technology teams evaluating open platforms", "Organisations exploring digital banking", "Projects with strict data controls"], [orgContext, s("Regulated context", "We do not claim financial licences, regulatory approvals or banking services.")],
	),
	solution("technology", "For Technology", "Open platforms for technology teams", "A growing ecosystem of software, infrastructure and development tools.", "Technology companies need flexible building blocks. Sky Genesis Enterprise develops projects across infrastructure, collaboration, development and media.", [
		["Modern infrastructure", "Explore container technology, cloud management and deployment."],
		["Developer platforms", "Projects such as Giteria and EDL explore software development."],
		["Extensible ecosystem", "Products are designed to be combined and hosted flexibly."],
	], ["notploy", "nocker", "giteria", "edl"], ["Engineering teams", "Platform teams", "Open-source contributors"], [orgContext, openContext],
	),
	solution("cloud-infrastructure", "Cloud & Infrastructure", "Deploy and operate cloud infrastructure", "Explore deployment, server management, containers and cloud infrastructure projects.", "Build and deploy modern infrastructure with open technologies. Notploy, ZenthCloud, Nocker and OblivionOS cover different parts of the infrastructure stack.", [
		["Application deployment", "Notploy provides an open platform for deploying applications and managing servers."],
		["Cloud management", "ZenthCloud explores cloud infrastructure management."],
		["Container and system projects", "Nocker and OblivionOS explore container technology and operating systems."],
	], ["notploy", "zenthcloud", "nocker", "oblivionos"], ["Platform teams", "Self-hosting organisations", "Infrastructure engineers"], [s("Products in this area", "Each project is at its own stage. Check the individual product pages for verified capabilities and links."), openContext],
	),
	solution("digital-workplace", "Digital Workplace", "Collaboration with open technologies", "Explore Aether Office applications for communication, documents and collaboration.", "Aether Office brings together client applications and independent server technologies under one ecosystem. The projects are at different stages of development.", [
		["Client applications", "Aether Mail, Drive, Meet, Sheet, Forms and Vids address everyday office tasks."],
		["Independent server technologies", "Aether Mailer, Identity and Vault explore server-side components."],
		["Open development", "Follow the projects and their repositories on GitHub."],
	], ["aether-office", "guilderia", "ulis"], ["Organisations evaluating open office tools", "Teams interested in communication projects", "Open-source contributors"], [s("Honest status", "Aether projects are in development. Integration between every component is not implied."), openContext],
	),
	solution("application-deployment", "Application Deployment", "Deploy applications and Compose stacks", "Use Notploy, our flagship open-source platform, to deploy applications and manage servers.", "Application deployment is at the heart of Sky Genesis Enterprise. Notploy provides a self-hostable platform for applications, Compose stacks, databases and servers.", [
		["Deploy from source or images", "Applications and Docker Compose stacks can be deployed on servers you control."],
		["Operate infrastructure", "Manage servers, domains, certificates and databases in one workspace."],
		["Open source", "Follow development on GitHub and read the official documentation."],
	], ["notploy", "zenthcloud", "nocker", "giteria"], ["Developers and platform teams", "Self-hosting users", "Agencies managing multiple projects"], [s("Start with Notploy", "Visit notploy.com or docs.notploy.com for the current capabilities, installation guidance and releases."), openContext],
	),
	solution("identity-security", "Identity & Security", "Privacy, security and digital sovereignty", "Explore projects and principles focused on control, privacy and secure access.", "Security and privacy should be part of how technology is designed. Our work explores identity, vaults, access and sovereign infrastructure.", [
		["Security by design", "We aim to integrate privacy and security into design and development."],
		["Identity projects", "Aether Identity and related components explore identity infrastructure."],
		["Sovereign foundations", "Control over servers, data and deployment choices."],
	], ["aether-office", "notploy", "zenthcloud", "giteria"], ["Security-conscious teams", "Organisations with privacy requirements", "Infrastructure and identity projects"], [orgContext, openContext],
	),
	solution("self-hosted", "Self-hosted", "Run software on infrastructure you control", "Choose self-hosted deployment for applications, collaboration and infrastructure projects.", "Self-hosted deployment keeps servers and data under your control. Many Sky Genesis Enterprise projects are developed in the open and can be run on infrastructure you provide.", [
		["Own your servers", "Deploy projects on hardware or virtual servers you manage."],
		["Inspect the code", "Public repositories make the software auditable."],
		["Choose your pace", "Adopt components gradually without forced migrations."],
	], ["notploy", "nocker", "aether-office", "giteria"], ["Self-hosting enthusiasts", "Privacy-focused organisations", "Technical teams with existing servers"], [s("Start with Notploy", "Notploy is our flagship self-hostable platform. See docs.notploy.com for installation guidance."), openContext],
	),
	solution("managed-cloud", "Managed Cloud", "Cloud infrastructure operated with you", "Explore cloud infrastructure projects and managed deployment options.", "Managed cloud can reduce operational overhead while preserving architectural freedom. ZenthCloud and Notploy explore cloud management and deployment.", [
		["Operational support", "Managed approaches can complement self-hosted options."],
		["Cloud infrastructure management", "ZenthCloud explores the management layer."],
		["Flexible adoption", "Move between deployment models as your needs evolve."],
	], ["zenthcloud", "notploy", "nocker"], ["Teams without dedicated infrastructure staff", "Organisations evaluating cloud options", "Projects planning hybrid deployment"], [s("Availability", "Managed offerings are not claimed as generally available. Contact us to discuss current status."), orgContext],
	),
	solution("private-cloud", "Private Cloud", "Dedicated, isolated cloud environments", "Explore private cloud and dedicated infrastructure built on open technologies.", "Private cloud gives organisations a dedicated environment with stronger control over data and operations. Our infrastructure projects explore the components for that model.", [
		["Dedicated environment", "Infrastructure can be designed around your isolation needs."],
		["Open components", "Combine Notploy, Nocker and related projects."],
		["Operational control", "Choose who operates the platform and how."],
	], ["notploy", "zenthcloud", "nocker", "oblivionos"], ["Organisations with isolation requirements", "Teams with private infrastructure", "Regulated or security-sensitive projects"], [s("Scoped discussion", "Private cloud requirements are discussed directly. We do not publish fictitious capacity or data-centre locations."), orgContext],
	),
	solution("hybrid-cloud", "Hybrid Cloud", "Connect self-hosted and cloud systems", "Combine local infrastructure with cloud services using open, portable technologies.", "Hybrid deployment lets organisations keep sensitive systems close while using cloud capacity where it helps. Open standards and portable software make that possible.", [
		["Portability", "Open technologies reduce dependence on one environment."],
		["Gradual migration", "Move workloads at your own pace."],
		["Unified operations", "Explore management across self-hosted and cloud resources."],
	], ["notploy", "zenthcloud", "nocker", "aether-office"], ["Organisations with mixed environments", "Teams planning gradual cloud adoption", "Infrastructure architects"], [orgContext, openContext],
	),
];

export const solutionBySlug = new Map(solutions.map((entry) => [entry.slug, entry]));

export const resourcePages: DetailPage[] = [
	{
		path: "/resources/blog",
		eyebrow: "Resources",
		title: "Blog",
		description: "Engineering notes, project updates and company announcements from Sky Genesis Enterprise.",
		intro: "The Sky Genesis Enterprise blog will cover what we are building, how our open projects work and what we learn along the way. We publish only content we can stand behind.",
		sections: [
			s("Current state", "No blog articles are published yet. This page is ready for future updates without introducing placeholder posts."),
			s("Where updates appear", "Project changes and releases are visible in the public GitHub organisation in the meantime."),
		],
		related: [{ label: "GitHub organisation", href: links.githubOrg, external: true }, { label: "Release notes", href: "/resources/release-notes" }],
	},
	{
		path: "/resources/guides",
		eyebrow: "Resources",
		title: "Guides",
		description: "Practical guides for deploying, developing and operating open technologies.",
		intro: "Guides explain complete tasks with honest prerequisites. They will cover deployment, Docker Compose, server management and development workflows around our projects.",
		sections: [
			s("Notploy documentation", "Current installation and usage guidance for Notploy is maintained at docs.notploy.com."),
			s("Guide status", "Additional guides for other SGE projects will be added as those projects document their workflows."),
		],
		related: [{ label: "Notploy documentation", href: links.notployDocs, external: true }, { label: "Tutorials", href: "/resources/tutorials" }],
	},
	{
		path: "/resources/tutorials",
		eyebrow: "Resources",
		title: "Tutorials",
		description: "Step-by-step technical walkthroughs for Sky Genesis Enterprise projects.",
		intro: "Tutorials will walk through concrete tasks, from deploying an application with Notploy to exploring container workflows with Nocker.",
		sections: [
			s("Published tutorials", "No standalone tutorials are published on this website yet. The official Notploy documentation contains the current guidance."),
			s("Community contributions", "Contributions and examples are coordinated through the public GitHub repositories."),
		],
		related: [{ label: "Notploy documentation", href: links.notployDocs, external: true }, { label: "GitHub organisation", href: links.githubOrg, external: true }],
	},
	{
		path: "/resources/release-notes",
		eyebrow: "Resources",
		title: "Release notes",
		description: "Product and project updates across the Sky Genesis Enterprise ecosystem.",
		intro: "Release information is published by each project in its own repository. This page explains where to follow changes without duplicating version histories.",
		sections: [
			s("Notploy", "Release notes and assets are published in the notploy repository."),
			s("Other projects", "Each product page links to its primary repository, where commits, releases and issues are visible."),
		],
		related: [{ label: "Notploy repository", href: links.notployRepo, external: true }, { label: "All products", href: "/products" }],
	},
	{
		path: "/resources/help",
		eyebrow: "Support",
		title: "Help Center",
		description: "Find the right support and contact route for your question.",
		intro: "Support starts with documentation and the public repositories. This page lists the routes that exist and avoids pretending that a formal support desk is available when it is not.",
		sections: [
			s("Technical questions", "Read the product documentation first, then open an issue in the relevant GitHub repository when appropriate."),
			s("General and commercial questions", "Use the contact page or the contact sales form for product, partnership and general inquiries."),
		],
		related: [{ label: "Contact", href: "/company/contact" }, { label: "Contact sales", href: "/contact-sales" }],
	},
	{
		path: "/resources/status",
		eyebrow: "Support",
		title: "System Status",
		description: "Where to check the operational status of Sky Genesis Enterprise online services.",
		intro: "Operational status is separate from the marketing website. This page points to the status destination and states the current structure honestly.",
		sections: [
			s("Status page", "The status destination for SGE services is status.skygenesisenterprise.com. It is maintained separately from this website."),
			s("No invented uptime", "This website does not publish uptime percentages or service-level commitments outside a signed agreement."),
		],
		related: [{ label: "Open system status", href: links.status, external: true }, { label: "Contact", href: "/company/contact" }],
	},
	{
		path: "/resources/community",
		eyebrow: "Community",
		title: "Community Forum",
		description: "Community channels for contributors, developers and people following Sky Genesis Enterprise projects.",
		intro: "Our community grows around open repositories and direct conversation. This page lists the active channels and avoids listing empty forums.",
		sections: [
			s("GitHub", "Issues, discussions and pull requests take place in the Sky Genesis Enterprise organisation."),
			s("Discord", "Join the community Discord to chat with contributors and other users."),
		],
		related: [{ label: "GitHub organisation", href: links.githubOrg, external: true }, { label: "Discord", href: links.discord, external: true }],
	},
	{
		path: "/resources/roadmap",
		eyebrow: "Community",
		title: "Product Roadmap",
		description: "Follow planned and ongoing work across the Sky Genesis Enterprise product ecosystem.",
		intro: "Our roadmap lives in public repositories and issues rather than in a separate promise-heavy page. Each product page links to its project.",
		sections: [
			s("How to follow progress", "Open the primary repository for a product to follow issues, milestones and commits."),
			s("No committed dates", "We do not publish fictional release dates. Dates appear only when a project explicitly commits to them."),
		],
		related: [{ label: "All products", href: "/products" }, { label: "GitHub organisation", href: links.githubOrg, external: true }],
	},
	{
		path: "/resources/trust-center",
		eyebrow: "Trust",
		title: "Trust Center",
		description: "Security, privacy and transparency information for Sky Genesis Enterprise.",
		intro: "Trust is built with clear statements and verifiable facts. This center links to our policies and open repositories without inventing certifications.",
		sections: [
			s("Open source", "Public repositories let anyone review how our projects are built."),
			s("Policies", "Our privacy, security and legal pages explain how we handle data and reports."),
		],
		related: [{ label: "Security", href: "/resources/security" }, { label: "Privacy policy", href: "/legal/privacy" }],
	},
	{
		path: "/resources/security",
		eyebrow: "Trust",
		title: "Security",
		description: "Security principles and how to report a vulnerability responsibly.",
		intro: "We aim to integrate privacy and security into the design and development of our products. Security reports should be handled privately and responsibly.",
		sections: [
			s("Principles", "Prefer open standards, minimal data collection and clear boundaries between components."),
			s("Reporting", "Do not disclose a vulnerability publicly before maintainers have had a reasonable opportunity to respond. Use the contact form and clearly state that the message is a security report."),
		],
		related: [{ label: "Contact", href: "/company/contact" }, { label: "GitHub organisation", href: links.githubOrg, external: true }],
	},
	{
		path: "/resources/compliance",
		eyebrow: "Trust",
		title: "Compliance",
		description: "Standards and compliance information for Sky Genesis Enterprise.",
		intro: "Sky Genesis Enterprise is an emerging technology company. This page states our position plainly and does not claim audits or certifications we do not hold.",
		sections: [
			s("Current status", "No third-party certifications or audit reports are claimed on this website. Confirmed compliance information will be published here when available."),
			s("European perspective", "We support open standards, interoperability and European digital sovereignty."),
		],
		related: [{ label: "Trust Center", href: "/resources/trust-center" }, { label: "Legal", href: "/legal/terms" }],
	},
];

export const resourceBySlug = new Map(
	resourcePages.map((page) => [page.path.split("/").pop() ?? "", page]),
);

export const developerPages: DetailPage[] = [
	{
		path: "/developers/documentation",
		eyebrow: "Get Started",
		title: "Documentation",
		description: "Guides and technical documentation for Sky Genesis Enterprise projects.",
		intro: "Documentation is maintained by each project. Notploy, our flagship platform, publishes its documentation at docs.notploy.com.",
		sections: [
			s("Notploy", "Installation, deployment, Docker Compose, server management and API guidance live in the official Notploy documentation."),
			s("Other projects", "Each product page links to its primary repository, where README files and project documentation are published."),
		],
		related: [{ label: "Notploy documentation", href: links.notployDocs, external: true }, { label: "All products", href: "/products" }],
	},
	{
		path: "/developers/quickstart",
		eyebrow: "Get Started",
		title: "Quickstart Guides",
		description: "Start with a Sky Genesis Enterprise project in a few practical steps.",
		intro: "Quickstarts will help you go from zero to a working project. Today, the best starting point is the official Notploy documentation.",
		sections: [
			s("Start with Notploy", "Read docs.notploy.com to prepare a server and deploy your first application."),
			s("Other projects", "Quickstarts for additional projects will be added as their workflows stabilize."),
		],
		related: [{ label: "Notploy documentation", href: links.notployDocs, external: true }, { label: "Notploy product page", href: "/products/notploy" }],
	},
	{
		path: "/developers/tutorials",
		eyebrow: "Get Started",
		title: "Tutorials",
		description: "Step-by-step developer walkthroughs.",
		intro: "Developer tutorials will demonstrate real tasks with Sky Genesis Enterprise projects, from deployment to container workflows.",
		sections: [
			s("Current tutorials", "No standalone developer tutorials are published here yet. Official Notploy documentation is the current source of walkthroughs."),
			s("Contributing examples", "Share examples through the public repositories in the GitHub organisation."),
		],
		related: [{ label: "Notploy documentation", href: links.notployDocs, external: true }, { label: "Examples", href: "/developers/examples" }],
	},
	{
		path: "/developers/examples",
		eyebrow: "Get Started",
		title: "Examples",
		description: "Example projects and starter configurations for Sky Genesis Enterprise technologies.",
		intro: "Examples will show how to combine our projects in practice. Each example will link to editable source rather than being a hidden demo.",
		sections: [
			s("Where to find examples", "Examples are published in project repositories when available. The Notploy repository and its actions companion are the primary starting points."),
			s("No synthetic examples", "We publish examples only when they are real and maintained."),
		],
		related: [{ label: "Notploy repository", href: links.notployRepo, external: true }, { label: "GitHub organisation", href: links.githubOrg, external: true }],
	},
	{
		path: "/developers/api-reference",
		eyebrow: "Development",
		title: "API Reference",
		description: "Public API documentation for Sky Genesis Enterprise projects.",
		intro: "API references are owned by each project so they stay aligned with the code. This page points to the available sources without inventing endpoints.",
		sections: [
			s("Notploy", "API and technical references are published in the Notploy documentation."),
			s("Other projects", "Repository documentation describes current interfaces where they exist."),
		],
		related: [{ label: "Notploy documentation", href: links.notployDocs, external: true }, { label: "GitHub organisation", href: links.githubOrg, external: true }],
	},
	{
		path: "/developers/sdks",
		eyebrow: "Development",
		title: "SDKs",
		description: "Client libraries and development packages for Sky Genesis Enterprise projects.",
		intro: "SDK availability depends on each project. We list only packages that are published and maintained.",
		sections: [
			s("Current status", "No standalone SGE SDK page is published yet. Check the repository of the product you use for official client libraries."),
			s("Workflow support", "Notploy actions and documentation cover automation integrations."),
		],
		related: [{ label: "Notploy actions repository", href: links.notployActions, external: true }, { label: "All products", href: "/products" }],
	},
	{
		path: "/developers/cli-tools",
		eyebrow: "Development",
		title: "CLI Tools",
		description: "Command-line tools developed across Sky Genesis Enterprise projects.",
		intro: "Command-line tooling is developed inside individual projects. Nocker, for example, groups container CLI repositories under its ecosystem.",
		sections: [
			s("Nocker", "Nocker includes command-line tools, build tooling and developer utilities around container workflows."),
			s("Notploy", "Notploy documentation describes its operational and deployment tooling."),
		],
		related: [{ label: "Nocker", href: "/products/nocker" }, { label: "Notploy", href: "/products/notploy" }],
	},
	{
		path: "/developers/integrations",
		eyebrow: "Development",
		title: "Integrations",
		description: "Git providers, container technology, automation and other developer integrations.",
		intro: "Our projects integrate with common development tools where documented. This page summarizes the integration areas we are exploring.",
		sections: [
			s("Notploy", "Application deployment and Docker Compose workflows connect with Git repositories and container images."),
			s("Nocker", "Container tooling, GitHub Actions and setup integrations are part of the Nocker ecosystem."),
		],
		related: [{ label: "Notploy", href: "/products/notploy" }, { label: "Nocker", href: "/products/nocker" }],
	},
	{
		path: "/developers/contributing",
		eyebrow: "Open Source",
		title: "Contributing",
		description: "How to contribute to Sky Genesis Enterprise open-source projects.",
		intro: "Contributions are welcome across our public repositories. Each repository defines its own contribution guidance, issue templates and review process.",
		sections: [
			s("Start with a repository", "Read the README and contribution guidelines of the project you want to help with. Start with an issue before large changes."),
			s("Respect the community", "Be respectful, discuss ideas openly and follow the project's code of conduct where one is published."),
		],
		related: [{ label: "GitHub organisation", href: links.githubOrg, external: true }, { label: "Open source", href: "/open-source" }],
	},
	{
		path: "/developers/community",
		eyebrow: "Open Source",
		title: "Developer Community",
		description: "Connect with developers and contributors around Sky Genesis Enterprise projects.",
		intro: "The developer community meets in the public repositories and in Discord. We keep this page focused on real channels.",
		sections: [
			s("GitHub", "Follow projects, open issues and propose changes in the organisation."),
			s("Discord", "Join the community server for conversation and support."),
		],
		related: [{ label: "GitHub organisation", href: links.githubOrg, external: true }, { label: "Discord", href: links.discord, external: true }],
	},
	{
		path: "/developers/ginpa",
		eyebrow: "Technologies",
		title: "GINPA",
		description: "GINPA is an open technology project from Sky Genesis Enterprise.",
		intro: "GINPA is part of the technologies explored across the Sky Genesis Enterprise ecosystem. Its public repository is the authoritative source for its current scope and development state.",
		sections: [
			s("Status", "Check the GitHub organisation for the current GINPA repository and documentation."),
			s("Related technologies", "Explore EDL, Nocker and Giteria for other open technology projects."),
		],
		related: [{ label: "GitHub organisation", href: links.githubOrg, external: true }, { label: "EDL", href: "/products/edl" }, { label: "Nocker", href: "/products/nocker" }],
	},
];

export const developerBySlug = new Map(
	developerPages.map((page) => [page.path.split("/").pop() ?? "", page]),
);

export const companyPages: DetailPage[] = [
	{
		path: "/company/about",
		eyebrow: "Company",
		title: "About Sky Genesis Enterprise",
		description: "An emerging Belgian technology company building open software, infrastructure and digital services.",
		intro: "Sky Genesis Enterprise (SGE) is an emerging European technology company. We develop an ecosystem of open technologies, software platforms, cloud infrastructure and digital services.",
		sections: [
			s("European roots, global ambitions", "Born in Belgium, we are building a European technology ecosystem with a global perspective. We believe Europe should be able to develop, operate and maintain its own digital infrastructure while contributing to an open and interconnected world."),
			s("What we build", "Our ecosystem covers cloud and infrastructure, software and development, business services, and media and entertainment. Notploy, our open-source deployment platform, is the flagship project."),
			s("How we work", "We value transparency, long-term engineering and collaboration through open source. We publish what we build and avoid claims we cannot verify."),
		],
		related: [{ label: "Our mission", href: "/company/mission" }, { label: "Our values", href: "/company/values" }, { label: "Explore products", href: "/products" }],
	},
	{
		path: "/company/mission",
		eyebrow: "Company",
		title: "Our Mission",
		description: "Technology should give you control over how it works, where your data lives and who operates it.",
		intro: "We believe individuals, businesses and institutions should have the freedom to choose how their technology works, where their data lives and who operates their infrastructure.",
		sections: [
			s("Making independence accessible", "At Sky Genesis Enterprise, we are building an ecosystem of interoperable technologies designed to make digital independence more accessible."),
			s("Open and interoperable", "We support open standards, transparent development and freedom to choose between deployment models."),
			s("Long-term commitment", "We favour sustainable engineering, maintainability and responsible technological development."),
		],
		related: [{ label: "Our values", href: "/company/values" }, { label: "Digital sovereignty", href: "/company/sovereignty" }],
	},
	{
		path: "/company/values",
		eyebrow: "Company",
		title: "Our Values",
		description: "The convictions that guide how Sky Genesis Enterprise builds technology and works together.",
		intro: "What we believe in shapes what we build. These six convictions guide our products, our open-source work and our decisions as a company.",
		sections: [
			s("01 — Digital Sovereignty", "People and organizations should retain meaningful control over their technology, infrastructure and data."),
			s("02 — Open Technology", "We support open standards, transparent development and collaboration through open-source technologies."),
			s("03 — Privacy & Security", "We aim to integrate privacy and security into the design and development of our products."),
			s("04 — Human-Centered Innovation", "We develop technology to help people learn, create, collaborate and solve meaningful problems."),
			s("05 — Freedom of Choice", "We promote interoperability, portability and freedom to choose between different deployment models."),
			s("06 — Long-Term Thinking", "We value sustainable engineering, maintainability and responsible technological development."),
		],
		related: [{ label: "Our mission", href: "/company/mission" }, { label: "People and culture", href: "/company/careers" }],
	},
	{
		path: "/company/sovereignty",
		eyebrow: "Company",
		title: "Digital Sovereignty",
		description: "European roots. Global ambitions. Digital independence by design.",
		intro: "European by origin. Open by conviction. Independent by design. Human at heart. Digital sovereignty is a practical goal: the ability to choose, operate and maintain technology.",
		sections: [
			s("Why it matters", "Control over infrastructure, data and software choices helps organisations remain independent and resilient."),
			s("Our contribution", "We develop open, interoperable technologies and favour deployment models that preserve freedom of choice."),
			s("No invented geography", "We do not claim offices, data-centre locations or operations that do not exist. Our origin is Belgium and our perspective is European."),
		],
		related: [{ label: "About SGE", href: "/company/about" }, { label: "Open source", href: "/open-source" }],
	},
	{
		path: "/company/innovation",
		eyebrow: "Organization",
		title: "Research & Innovation",
		description: "Long-term engineering and research projects across the Sky Genesis Enterprise ecosystem.",
		intro: "Our innovation work spans infrastructure, developer tooling, programming languages and emerging digital services. Some projects are research-stage and are presented as such.",
		sections: [
			s("Research projects", "EDL explores programming language design, OblivionOS explores operating systems and Nocker explores container technology."),
			s("Applied projects", "Notploy and ZenthCloud focus on practical deployment and cloud infrastructure management."),
			s("Open development", "Research progress is visible through public repositories where possible."),
		],
		related: [{ label: "EDL", href: "/products/edl" }, { label: "OblivionOS", href: "/products/oblivionos" }, { label: "All products", href: "/products" }],
	},
	{
		path: "/company/careers",
		eyebrow: "Organization",
		title: "Careers",
		description: "People and culture at Sky Genesis Enterprise.",
		intro: "We want people to have the freedom to think, create and innovate. Our culture is built on curiosity, ownership, transparency, excellence, collaboration, respect, initiative and ambition.",
		sections: [
			s("Open positions", "We publish a role only when it is genuinely open. No public openings are listed at this time."),
			s("Culture", "We value curiosity, ownership, transparency, excellence, collaboration, respect, initiative and ambition."),
			s("Speculative applications", "When a role is published, the announcement includes how to apply and the process that follows."),
		],
		related: [{ label: "Our values", href: "/company/values" }, { label: "Newsroom", href: "/company/newsroom" }],
	},
	{
		path: "/company/partners",
		eyebrow: "Connect",
		title: "Partners",
		description: "Collaboration and partnership routes with Sky Genesis Enterprise.",
		intro: "We work openly with developers, infrastructure providers and organisations that share our interest in open technology and digital independence.",
		sections: [
			s("Technology collaboration", "If you maintain an open project, a service or infrastructure that could fit our ecosystem, contact us with a short description."),
			s("No invented partners", "We do not publish logos or names of partners without their agreement and a real relationship."),
			s("How to reach us", "Use the contact form and select the partnership inquiry category."),
		],
		related: [{ label: "Contact", href: "/company/contact" }, { label: "Contact sales", href: "/contact-sales" }],
	},
	{
		path: "/company/contact",
		eyebrow: "Connect",
		title: "Contact Us",
		description: "General, technical, partnership, open-source and press inquiries for Sky Genesis Enterprise.",
		intro: "Choose the route that matches your question. We do not publish an email address before one is assigned; the contact form is the verified channel for this website.",
		sections: [
			s("General and commercial inquiries", "Use the contact form to reach us. For sales and partnership questions you can also visit the contact sales page."),
			s("Technical and open-source questions", "Start with documentation and the public repositories. Security reports should be marked clearly as security reports."),
			s("Press and institutional inquiries", "Use the contact form and describe your request. We answer through the channel you provide."),
		],
		related: [{ label: "Contact sales", href: "/contact-sales" }, { label: "GitHub organisation", href: links.githubOrg, external: true }],
	},
	{
		path: "/company/newsroom",
		eyebrow: "Connect",
		title: "Newsroom",
		description: "Official announcements and company information from Sky Genesis Enterprise.",
		intro: "The newsroom will publish company milestones, project launches and official statements. We publish only verified information.",
		sections: [
			s("Current announcements", "No newsroom articles are published yet. Project updates are visible in the public repositories."),
			s("Press contact", "For press inquiries, use the contact form and describe your outlet and request."),
		],
		related: [{ label: "GitHub organisation", href: links.githubOrg, external: true }, { label: "Contact", href: "/company/contact" }],
	},
	{
		path: "/company/leadership",
		eyebrow: "Organization",
		title: "Leadership",
		description: "How Sky Genesis Enterprise is organised.",
		intro: "Sky Genesis Enterprise is an emerging company. We publish information about our organisation only when it is accurate and approved.",
		sections: [
			s("Current information", "No public leadership biographies are published yet. We do not invent names, titles or portraits."),
			s("Contact", "For governance, partnership or institutional requests, use the contact form."),
		],
		related: [{ label: "About SGE", href: "/company/about" }, { label: "Contact", href: "/company/contact" }],
	},
	{
		path: "/company/sustainability",
		eyebrow: "Organization",
		title: "Sustainability",
		description: "Responsible, long-term technology and sustainable engineering at Sky Genesis Enterprise.",
		intro: "We value sustainable engineering, maintainability and responsible technological development. Longevity is part of how we think about software and infrastructure.",
		sections: [
			s("Engineering choices", "Open standards, portable software and maintainable systems help technology remain useful for longer."),
			s("Honest reporting", "We do not publish environmental metrics or certifications that have not been measured or verified."),
		],
		related: [{ label: "Our values", href: "/company/values" }, { label: "Research & Innovation", href: "/company/innovation" }],
	},
	{
		path: "/company/brand-assets",
		eyebrow: "Connect",
		title: "Brand Assets",
		description: "How to refer to Sky Genesis Enterprise and its products.",
		intro: "Use the official name Sky Genesis Enterprise, or SGE where brevity is needed. Product names such as Notploy, ZenthCloud, Nocker and Aether Office identify projects in our ecosystem.",
		sections: [
			s("Name and wordmark", "Write Sky Genesis Enterprise in full on first mention. Do not use the Notploy symbol as the SGE logo."),
			s("Product identities", "Each product family keeps its own name. Product pages provide the verified description for each project."),
			s("Usage questions", "Contact us before using SGE branding in commercial or co-branded materials."),
		],
		related: [{ label: "About SGE", href: "/company/about" }, { label: "All products", href: "/products" }],
	},
];

export const companyBySlug = new Map(
	companyPages.map((page) => [page.path.split("/").pop() ?? "", page]),
);
