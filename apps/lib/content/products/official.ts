import type { ProductDefinition, ProductRepository } from "./types";

const ORG = "skygenesisenterprise";

function repository(name: string, primary = false, role?: string): ProductRepository {
	return { owner: ORG, name, primary, ...(role ? { role } : {}) };
}

const github = (name: string) => `https://github.com/${ORG}/${name}`;

export const officialProducts: readonly ProductDefinition[] = [
	{
		id: "notploy",
		slug: "notploy",
		name: "Notploy",
		category: "cloud-infrastructure",
		canonicalPath: "/products/notploy",
		shortDescription: "Application deployment platform",
		description:
			"Notploy is the open-source platform developed by Sky Genesis Enterprise for deploying applications, managing servers and operating infrastructure. Its repository, documentation and release information are public.",
		icon: "rocket",
		logoSrc: "/products/notploy.svg",
		heroTitle: "The technology behind our infrastructure.",
		heroDescription:
			"Notploy is our open-source platform for deploying applications, managing servers and operating infrastructure.",
		capabilities: [
			{ id: "deployments", title: "Application deployments", description: "Deploy applications from Git repositories or container images and follow each release.", icon: "rocket" },
			{ id: "compose", title: "Docker Compose", description: "Run multi-service stacks with their services, networks and persistent volumes.", icon: "layers" },
			{ id: "servers", title: "Server management", description: "Connect local and remote Docker servers from one workspace.", icon: "server" },
			{ id: "operations", title: "Operate services", description: "Manage databases, domains, certificates, backups and operational visibility.", icon: "activity" },
		],
		workflow: [
			{ title: "Connect", description: "Connect a Git repository or container image and the servers you operate." },
			{ title: "Configure", description: "Set the runtime, environment variables, domains and deployment target." },
			{ title: "Deploy", description: "Build and release the application or Compose stack." },
			{ title: "Operate", description: "Follow logs, manage services and review deployment history." },
		],
		useCases: [
			"Deploy web applications and APIs on servers you control.",
			"Run Docker Compose stacks with databases and background workers.",
			"Keep self-hosted infrastructure understandable and maintainable.",
		],
		integrations: ["Git repositories", "Container registries", "Docker", "Docker Swarm", "Traefik"],
		faq: [
			{ question: "Where is Notploy documented?", answer: "The official website is notploy.com and the documentation is published at docs.notploy.com." },
			{ question: "Is Notploy open source?", answer: "Yes. The source code, releases and issues are public in the skygenesisenterprise GitHub organisation." },
			{ question: "Can Notploy be self-hosted?", answer: "Yes. Self-hosted deployment is part of the Notploy platform. Check docs.notploy.com for current installation requirements." },
		],
		availability: "available",
		availabilityNote:
			"Notploy is developed in the open. Check notploy.com and docs.notploy.com for the current release and installation guidance.",
		documentationUrl: "https://docs.notploy.com",
		websiteUrl: "https://notploy.com",
		repositories: [
			repository("notploy", true, "Platform"),
			repository("notploy-actions", false, "GitHub Actions"),
		],
		modules: [
			{ id: "cloud", name: "Notploy Cloud", description: "Edition listed in the Notploy ecosystem. Current availability is published on notploy.com." },
			{ id: "console", name: "Console", description: "Web interface for managing deployments and servers." },
			{ id: "desktop", name: "Desktop", description: "Desktop client listed in the Notploy ecosystem." },
			{ id: "voyager", name: "Voyager", description: "Companion edition listed in the Notploy ecosystem. Check notploy.com for current status." },
		],
		relatedProducts: ["zenthcloud", "nocker", "aether-office", "giteria"],
		searchAliases: ["notploy", "deploy", "paas", "docker", "compose", "self-hosted"],
		seo: {
			title: "Notploy",
			description:
				"Notploy is the open-source platform from Sky Genesis Enterprise for deploying applications, managing servers and operating infrastructure.",
		},
		published: true,
		featured: true,
		navigationOrder: 1,
	},
	{
		id: "zenthcloud",
		slug: "zenthcloud",
		name: "ZenthCloud",
		category: "cloud-infrastructure",
		canonicalPath: "/products/zenthcloud",
		shortDescription: "Cloud infrastructure management",
		description:
			"ZenthCloud is a Sky Genesis Enterprise project exploring cloud infrastructure management. The repository and related automation are developed openly in the organisation.",
		icon: "server",
		heroTitle: "Cloud infrastructure, under your direction.",
		heroDescription:
			"Explore the ZenthCloud project for managing cloud infrastructure and the automation that supports it.",
		capabilities: [
			{ id: "inventory", title: "Infrastructure overview", description: "A focused project for understanding and managing cloud resources.", icon: "server" },
			{ id: "automation", title: "Automation", description: "Companion actions and workflow support live alongside the main repository.", icon: "hammer" },
			{ id: "open", title: "Open development", description: "Source code, issues and development progress are visible on GitHub.", icon: "git" },
		],
		useCases: ["Follow the project as it develops.", "Review the source and contribute on GitHub."],
		availability: "in-development",
		availabilityNote:
			"ZenthCloud is an early project. Check the GitHub repositories for the current implementation and documentation.",
		repositories: [
			repository("zenthcloud", true, "Cloud infrastructure management"),
			repository("zenthcloud-actions", false, "Automation"),
		],
		relatedProducts: ["notploy", "nocker", "oblivionos", "giteria"],
		searchAliases: ["zenthcloud", "cloud", "infrastructure", "automation"],
		seo: {
			title: "ZenthCloud",
			description:
				"ZenthCloud is a Sky Genesis Enterprise project for cloud infrastructure management, developed openly on GitHub.",
		},
		published: true,
		featured: true,
		navigationOrder: 2,
	},
	{
		id: "nocker",
		slug: "nocker",
		name: "Nocker",
		category: "cloud-infrastructure",
		canonicalPath: "/products/nocker",
		shortDescription: "Container technology",
		description:
			"Nocker is a container technology project from Sky Genesis Enterprise. Its related repositories cover the container engine, command-line tools, build tooling and integration support.",
		icon: "box",
		heroTitle: "Container tooling, built in the open.",
		heroDescription:
			"Explore the Nocker ecosystem of container engine, client tools and developer integrations.",
		capabilities: [
			{ id: "engine", title: "Container engine", description: "Core container execution technology developed in the open.", icon: "box" },
			{ id: "cli", title: "Command-line tools", description: "Terminal tooling around container workflows.", icon: "terminal" },
			{ id: "build", title: "Build and integrations", description: "Build tools, GitHub Actions, setup integrations and developer utilities.", icon: "hammer" },
		],
		modules: [
			{ id: "engine", name: "Container engine", description: "Core container runtime and engine repositories." },
			{ id: "cli", name: "Command-line tools", description: "CLI utilities for working with containers." },
			{ id: "actions", name: "GitHub Actions", description: "Workflow integrations for container builds and checks." },
			{ id: "build", name: "Build tools", description: "Tooling that supports image and environment construction." },
			{ id: "auth", name: "Authentication", description: "Authentication components related to the Nocker ecosystem." },
			{ id: "setup", name: "Setup integrations", description: "Helpers for configuring and installing Nocker components." },
			{ id: "devtools", name: "Developer tools", description: "Utilities that support local development workflows." },
			{ id: "sandbox", name: "Sandbox specifications", description: "Specification work for isolated execution environments." },
		],
		availability: "in-development",
		availabilityNote:
			"Nocker is in active development. Check the GitHub organisation for the current state of each repository.",
		repositories: [repository("nocker", true, "Nocker project")],
		relatedProducts: ["notploy", "zenthcloud", "edl", "oblivionos"],
		searchAliases: ["nocker", "container", "docker", "engine", "cli"],
		seo: {
			title: "Nocker",
			description:
				"Nocker is a Sky Genesis Enterprise container technology project with engine, CLI, build and integration repositories.",
		},
		published: true,
		featured: true,
		navigationOrder: 3,
	},
	{
		id: "oblivionos",
		slug: "oblivionos",
		name: "OblivionOS",
		category: "cloud-infrastructure",
		canonicalPath: "/products/oblivionos",
		shortDescription: "Operating system",
		description:
			"OblivionOS is an operating system project from Sky Genesis Enterprise. Development takes place in the public repository.",
		icon: "terminal",
		heroTitle: "An operating system project in the open.",
		heroDescription:
			"Follow OblivionOS as an early Sky Genesis Enterprise system software project.",
		capabilities: [
			{ id: "system", title: "System software", description: "Operating system work published in the public repository.", icon: "terminal" },
			{ id: "open", title: "Open development", description: "Issues and commit history are open to follow and contribute.", icon: "git" },
		],
		availability: "research",
		availabilityNote:
			"OblivionOS is an early research project. No production readiness or release schedule is claimed.",
		repositories: [repository("oblivionos", true, "Operating system project")],
		relatedProducts: ["nocker", "edl", "notploy", "zenthcloud"],
		searchAliases: ["oblivionos", "os", "operating system", "system"],
		seo: {
			title: "OblivionOS",
			description:
				"OblivionOS is an operating system research project developed openly by Sky Genesis Enterprise.",
		},
		published: true,
		featured: true,
		navigationOrder: 4,
	},
	{
		id: "aether-office",
		slug: "aether-office",
		name: "Aether Office",
		category: "software-development",
		canonicalPath: "/products/aether-office",
		shortDescription: "Productivity and collaboration",
		description:
			"Aether Office is the Sky Genesis Enterprise productivity and collaboration family. It brings together client applications and independent server technologies under one ecosystem page.",
		icon: "layers",
		heroTitle: "A collaborative office ecosystem.",
		heroDescription:
			"Explore the client applications, server technologies and infrastructure projects that make up Aether Office.",
		capabilities: [
			{ id: "clients", title: "Client applications", description: "Applications for mail, storage, meetings, spreadsheets, forms and video.", icon: "layers" },
			{ id: "server", title: "Server technologies", description: "Independent server components for mail, identity and vault services.", icon: "server" },
			{ id: "infra", title: "Infrastructure technologies", description: "Networking and edge projects developed alongside the office suite.", icon: "network" },
		],
		modules: [
			{ id: "aether-mail", name: "Aether Mail", description: "Email client application." },
			{ id: "aether-drive", name: "Aether Drive", description: "File storage and sharing client." },
			{ id: "aether-meet", name: "Aether Meet", description: "Meeting and video collaboration client." },
			{ id: "aether-sheet", name: "Aether Sheet", description: "Spreadsheet application." },
			{ id: "aether-forms", name: "Aether Forms", description: "Form builder and response collection." },
			{ id: "aether-vids", name: "Aether Vids", description: "Video application in the Aether family." },
			{ id: "aether-mailer", name: "Aether Mailer", description: "Independent server technology for mail delivery." },
			{ id: "aether-identity", name: "Aether Identity", description: "Independent identity server technology." },
			{ id: "aether-vault", name: "Aether Vault", description: "Independent vault server technology." },
			{ id: "aether-vpn", name: "Aether VPN", description: "Infrastructure technology for private connectivity." },
			{ id: "aether-ve", name: "Aether VE", description: "Virtualisation and environment infrastructure project." },
			{ id: "aether-edge", name: "Aether Edge", description: "Edge infrastructure technology." },
			{ id: "aether-network", name: "Aether Network", description: "Network infrastructure technology." },
			{ id: "aether-search", name: "Aether Search", description: "Search initiative in the Aether ecosystem." },
			{ id: "aether-maps", name: "Aether Maps", description: "Mapping initiative in the Aether ecosystem." },
			{ id: "aether-wallet", name: "Aether Wallet", description: "Wallet initiative in the Aether ecosystem." },
			{ id: "aether-badges", name: "Aether Badges", description: "Badges initiative in the Aether ecosystem." },
			{ id: "aether-websdr", name: "Aether WebSDR", description: "Software-defined radio initiative in the Aether ecosystem." },
		],
		availability: "in-development",
		availabilityNote:
			"Aether Office is an ecosystem of projects at different development stages. Individual integrations and availability are not implied.",
		repositories: [repository("aether-office", true, "Aether Office")],
		relatedProducts: ["giteria", "guilderia", "zenthcloud", "notploy"],
		searchAliases: ["aether", "office", "mail", "drive", "meet", "sheet", "forms", "vids", "productivity"],
		seo: {
			title: "Aether Office",
			description:
				"Aether Office is the Sky Genesis Enterprise productivity and collaboration ecosystem, with client applications and independent server technologies.",
		},
		published: true,
		featured: true,
		navigationOrder: 5,
	},
	{
		id: "giteria",
		slug: "giteria",
		name: "Giteria",
		category: "software-development",
		canonicalPath: "/products/giteria",
		shortDescription: "Software development platform",
		description:
			"Giteria is a software development platform project from Sky Genesis Enterprise. The source and project history are public on GitHub.",
		icon: "git",
		heroTitle: "Software development, open by design.",
		heroDescription:
			"Follow Giteria as a Sky Genesis Enterprise platform project for software development.",
		capabilities: [
			{ id: "development", title: "Development platform", description: "A project focused on software development workflows.", icon: "git" },
			{ id: "open", title: "Open repository", description: "Follow issues, commits and releases on GitHub.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Giteria is in development. Refer to the repository for current capabilities and progress.",
		repositories: [repository("giteria", true, "Software development platform")],
		relatedProducts: ["aether-office", "guilderia", "nocker", "edl"],
		searchAliases: ["giteria", "git", "development", "repository", "code"],
		seo: {
			title: "Giteria",
			description:
				"Giteria is a Sky Genesis Enterprise software development platform project, developed openly on GitHub.",
		},
		published: true,
		featured: true,
		navigationOrder: 6,
	},
	{
		id: "guilderia",
		slug: "guilderia",
		name: "Guilderia",
		category: "software-development",
		canonicalPath: "/products/guilderia",
		shortDescription: "Community communication",
		description:
			"Guilderia is a community communication project from Sky Genesis Enterprise, developed in the open.",
		icon: "users",
		heroTitle: "A communication project for communities.",
		heroDescription:
			"Explore Guilderia, a Sky Genesis Enterprise project for community communication.",
		capabilities: [
			{ id: "community", title: "Community communication", description: "A project focused on how communities talk and organise.", icon: "users" },
			{ id: "open", title: "Open development", description: "Source and progress are available in the public repository.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Guilderia is in development. Check the repository for current features and documentation.",
		repositories: [repository("guilderia", true, "Community communication")],
		relatedProducts: ["giteria", "aether-office", "astron-collection", "etheria-times"],
		searchAliases: ["guilderia", "community", "communication", "chat"],
		seo: {
			title: "Guilderia",
			description:
				"Guilderia is a Sky Genesis Enterprise community communication project, developed openly on GitHub.",
		},
		published: true,
		featured: true,
		navigationOrder: 7,
	},
	{
		id: "edl",
		slug: "edl",
		name: "EDL",
		category: "software-development",
		canonicalPath: "/products/edl",
		shortDescription: "Programming language",
		description:
			"EDL is a programming language project from Sky Genesis Enterprise. The language implementation is maintained in the skygenesisenterprise/edl-lang repository.",
		icon: "terminal",
		heroTitle: "A programming language in development.",
		heroDescription:
			"Explore EDL, an open programming language research and development project from Sky Genesis Enterprise.",
		capabilities: [
			{ id: "language", title: "Language design", description: "Research and implementation of the EDL language.", icon: "terminal" },
			{ id: "open", title: "Open source", description: "The implementation and issue tracker are public.", icon: "git" },
		],
		availability: "research",
		availabilityNote:
			"EDL is a research-stage language project. No stability or compatibility guarantees are published yet.",
		repositories: [repository("edl-lang", true, "EDL language implementation")],
		relatedProducts: ["giteria", "nocker", "oblivionos", "aether-office"],
		searchAliases: ["edl", "language", "compiler", "programming"],
		seo: {
			title: "EDL",
			description:
				"EDL is an open programming language research and development project by Sky Genesis Enterprise.",
		},
		published: true,
		featured: true,
		navigationOrder: 8,
	},
	{
		id: "vaelix-bank",
		slug: "vaelix-bank",
		name: "Vaelix Bank",
		category: "business-services",
		canonicalPath: "/products/vaelix-bank",
		shortDescription: "Digital banking project",
		description:
			"Vaelix Bank is a digital banking project from Sky Genesis Enterprise. It is presented as a project and does not claim banking licences or financial services availability.",
		icon: "landmark",
		heroTitle: "A digital banking project.",
		heroDescription:
			"Follow Vaelix Bank as an early Sky Genesis Enterprise project exploring digital banking software.",
		capabilities: [
			{ id: "banking", title: "Digital banking project", description: "Software exploration for digital banking experiences.", icon: "landmark" },
			{ id: "open", title: "Public development", description: "Follow the repository for the current development state.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Vaelix Bank is a development project. It does not offer banking services and no licence or regulatory status is claimed.",
		repositories: [repository("vaelixbank", true, "Vaelix Bank")],
		relatedProducts: ["mitsogishi", "ulis", "arkana-telecom", "giteria"],
		searchAliases: ["vaelix", "bank", "banking", "finance"],
		seo: {
			title: "Vaelix Bank",
			description:
				"Vaelix Bank is a Sky Genesis Enterprise digital banking project developed openly on GitHub.",
		},
		published: true,
		navigationOrder: 9,
	},
	{
		id: "arkana-telecom",
		slug: "arkana-telecom",
		name: "Arkana Telecom",
		category: "business-services",
		canonicalPath: "/products/arkana-telecom",
		shortDescription: "Telecommunications",
		description:
			"Arkana Telecom is a telecommunications project from Sky Genesis Enterprise. It does not claim network operator licences or commercial telecom services.",
		icon: "network",
		heroTitle: "A telecommunications project in the open.",
		heroDescription:
			"Explore Arkana Telecom, an early Sky Genesis Enterprise project in telecommunications software.",
		capabilities: [
			{ id: "telecom", title: "Telecommunications", description: "Exploration of software for telecommunications services.", icon: "network" },
			{ id: "open", title: "Open repository", description: "Source code and progress are public on GitHub.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Arkana Telecom is a development project. No telecom authorisation or commercial service is claimed.",
		repositories: [repository("arkana-telecom", true, "Arkana Telecom")],
		relatedProducts: ["vaelix-bank", "mitsogishi", "ulis", "zenthcloud"],
		searchAliases: ["arkana", "telecom", "telecommunications", "network"],
		seo: {
			title: "Arkana Telecom",
			description:
				"Arkana Telecom is a Sky Genesis Enterprise telecommunications software project developed openly on GitHub.",
		},
		published: true,
		navigationOrder: 10,
	},
	{
		id: "mitsogishi",
		slug: "mitsogishi",
		name: "Mitsogishi",
		category: "business-services",
		canonicalPath: "/products/mitsogishi",
		shortDescription: "Digital marketplace",
		description:
			"Mitsogishi is a digital marketplace project from Sky Genesis Enterprise, developed in the open.",
		icon: "store",
		heroTitle: "A digital marketplace project.",
		heroDescription:
			"Explore Mitsogishi, a Sky Genesis Enterprise project exploring digital marketplaces.",
		capabilities: [
			{ id: "marketplace", title: "Marketplace exploration", description: "Project work around digital marketplace software.", icon: "store" },
			{ id: "open", title: "Public source", description: "Follow development in the public repository.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Mitsogishi is in development. No operating marketplace or commercial activity is claimed.",
		repositories: [repository("mitsogishi", true, "Digital marketplace")],
		relatedProducts: ["vaelix-bank", "ulis", "arkana-telecom", "giteria"],
		searchAliases: ["mitsogishi", "marketplace", "commerce", "shop"],
		seo: {
			title: "Mitsogishi",
			description:
				"Mitsogishi is a Sky Genesis Enterprise digital marketplace project, developed openly on GitHub.",
		},
		published: true,
		navigationOrder: 11,
	},
	{
		id: "ulis",
		slug: "ulis",
		name: "Ulis",
		category: "business-services",
		canonicalPath: "/products/ulis",
		shortDescription: "Workforce management",
		description:
			"Ulis is a workforce management project from Sky Genesis Enterprise. The repository is public.",
		icon: "users",
		heroTitle: "Workforce management, in development.",
		heroDescription:
			"Follow Ulis, a Sky Genesis Enterprise project exploring workforce management software.",
		capabilities: [
			{ id: "workforce", title: "Workforce management", description: "Project work around organising and managing work.", icon: "users" },
			{ id: "open", title: "Open development", description: "Source and project history are public on GitHub.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Ulis is in development. Check the repository for current features and documentation.",
		repositories: [repository("ulis", true, "Workforce management")],
		relatedProducts: ["mitsogishi", "vaelix-bank", "aether-office", "arkana-telecom"],
		searchAliases: ["ulis", "workforce", "hr", "management"],
		seo: {
			title: "Ulis",
			description:
				"Ulis is a Sky Genesis Enterprise workforce management project developed openly on GitHub.",
		},
		published: true,
		navigationOrder: 12,
	},
	{
		id: "kami-sama",
		slug: "kami-sama",
		name: "Kami-Sama",
		category: "media-entertainment",
		canonicalPath: "/products/kami-sama",
		shortDescription: "Anime and manga",
		description:
			"Kami-Sama is an anime and manga project from Sky Genesis Enterprise, developed in the open.",
		icon: "play",
		heroTitle: "Anime and manga, in the open.",
		heroDescription:
			"Explore Kami-Sama, a Sky Genesis Enterprise project in the media and entertainment ecosystem.",
		capabilities: [
			{ id: "media", title: "Anime and manga", description: "Project work for anime and manga experiences.", icon: "play" },
			{ id: "open", title: "Public repository", description: "Follow progress and contribute on GitHub.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Kami-Sama is in development. No streaming catalogue or commercial service is claimed.",
		repositories: [repository("kami-sama", true, "Anime and manga project")],
		relatedProducts: ["romgames", "etheria-times", "astron-collection", "guilderia"],
		searchAliases: ["kami", "anime", "manga", "media"],
		seo: {
			title: "Kami-Sama",
			description:
				"Kami-Sama is a Sky Genesis Enterprise anime and manga project developed openly on GitHub.",
		},
		published: true,
		featured: true,
		navigationOrder: 13,
	},
	{
		id: "romgames",
		slug: "romgames",
		name: "RomGames",
		category: "media-entertainment",
		canonicalPath: "/products/romgames",
		shortDescription: "Video games",
		description:
			"RomGames is a video games project from Sky Genesis Enterprise, developed in the open.",
		icon: "target",
		heroTitle: "Video games, built in the open.",
		heroDescription:
			"Follow RomGames, a Sky Genesis Enterprise project exploring video games.",
		capabilities: [
			{ id: "games", title: "Video games", description: "Project work in games and interactive entertainment.", icon: "target" },
			{ id: "open", title: "Open development", description: "Source code and progress are public on GitHub.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"RomGames is in development. No released titles or commercial availability are claimed.",
		repositories: [repository("romgames", true, "Video games project")],
		relatedProducts: ["kami-sama", "etheria-times", "astron-collection", "nocker"],
		searchAliases: ["romgames", "games", "gaming", "video games"],
		seo: {
			title: "RomGames",
			description:
				"RomGames is a Sky Genesis Enterprise video games project developed openly on GitHub.",
		},
		published: true,
		navigationOrder: 14,
	},
	{
		id: "etheria-times",
		slug: "etheria-times",
		name: "Etheria Times",
		category: "media-entertainment",
		canonicalPath: "/products/etheria-times",
		shortDescription: "Digital news platform",
		description:
			"Etheria Times is a digital news platform project from Sky Genesis Enterprise, developed in the open.",
		icon: "file-text",
		heroTitle: "A digital news platform project.",
		heroDescription:
			"Explore Etheria Times, a Sky Genesis Enterprise project for digital news.",
		capabilities: [
			{ id: "news", title: "Digital news", description: "Project work for publishing and reading digital news.", icon: "file-text" },
			{ id: "open", title: "Public source", description: "Follow the repository for current development status.", icon: "git" },
		],
		availability: "in-development",
		availabilityNote:
			"Etheria Times is in development. No published newsroom operations are claimed.",
		repositories: [repository("etheriatimes", true, "Digital news platform")],
		relatedProducts: ["kami-sama", "romgames", "guilderia", "astron-collection"],
		searchAliases: ["etheria", "times", "news", "newspaper", "media"],
		seo: {
			title: "Etheria Times",
			description:
				"Etheria Times is a Sky Genesis Enterprise digital news platform project developed openly on GitHub.",
		},
		published: true,
		navigationOrder: 15,
	},
	{
		id: "astron-collection",
		slug: "astron-collection",
		name: "Astron Collection",
		category: "media-entertainment",
		canonicalPath: "/products/astron-collection",
		shortDescription: "Discord communities",
		description:
			"Astron Collection is the Sky Genesis Enterprise family of Discord community tools and bots, built around a shared framework.",
		icon: "send",
		heroTitle: "Tools for Discord communities.",
		heroDescription:
			"Explore the Astron Collection: a shared Discord framework, management platform and companion projects.",
		capabilities: [
			{ id: "framework", title: "Shared Discord framework", description: "A common foundation for community tools and bots.", icon: "send" },
			{ id: "management", title: "Management platform", description: "A platform for operating and organising community tools.", icon: "sliders" },
			{ id: "deployment", title: "Deployment options", description: "Ways to run and operate the collection's projects.", icon: "server" },
		],
		modules: [
			{ id: "astron", name: "Astron", description: "Core project of the Astron Collection." },
			{ id: "protect", name: "Protect", description: "Community protection tool in the collection." },
			{ id: "logger", name: "Logger", description: "Logging tool for Discord communities." },
			{ id: "guild", name: "Guild", description: "Community and guild management component." },
			{ id: "automations", name: "Automations", description: "Automation features for community workflows." },
			{ id: "player", name: "Player", description: "Media player project in the collection." },
			{ id: "framework", name: "Shared Discord framework", description: "Common framework shared by Astron projects." },
			{ id: "platform", name: "Management platform", description: "Platform for managing the Astron Collection." },
		],
		availability: "in-development",
		availabilityNote:
			"The Astron Collection projects are at different stages of development. Check the repositories for current status and hosting guidance.",
		repositories: [repository("astron-collection", true, "Astron Collection")],
		relatedProducts: ["guilderia", "kami-sama", "romgames", "etheria-times"],
		searchAliases: ["astron", "discord", "community", "bot", "guild"],
		seo: {
			title: "Astron Collection",
			description:
				"Astron Collection is the Sky Genesis Enterprise family of Discord community tools, shared framework and management platform.",
		},
		published: true,
		featured: true,
		navigationOrder: 16,
	},
];

export const repositoryUrl = (repo: ProductRepository) =>
	`${github(repo.name)}`;
