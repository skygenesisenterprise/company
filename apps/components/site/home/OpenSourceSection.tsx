"use client";

import clsx from "clsx";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { SiteFrame } from "@/components/site/SiteFrame";
import { openSourceSection } from "@/lib/content/home";
import { links } from "@/lib/content/site";
import { LinesPanel, type Line } from "./landing/LinesPanel";
import { Eyebrow, PanelHeader, SectionBg } from "./landing/primitives";

type OpenSourceItem = {
	key: string;
	title: string;
	text: string;
	panel: { title: string; badge: string; lines: Line[] };
};

const ITEMS: OpenSourceItem[] = [
	{
		key: "notploy",
		title: "Flagship project",
		text: "Notploy is our open-source platform for deploying applications and managing servers.",
		panel: {
			title: "github.com/skygenesisenterprise/notploy",
			badge: "Open source",
			lines: [
				{ mark: "→", text: "Source code", meta: "public on GitHub" },
				{ mark: "→", text: "Documentation", meta: "docs.notploy.com" },
				{ mark: "→", text: "Website", meta: "notploy.com" },
				{ mark: "✓", text: "Releases and issues", meta: "in the repository" },
				{ mark: "→", text: "Automation", meta: "notploy-actions" },
			],
		},
	},
	{
		key: "organisation",
		title: "Open organisation",
		text: "Explore public repositories across the Sky Genesis Enterprise ecosystem.",
		panel: {
			title: "github.com/skygenesisenterprise",
			badge: "GitHub",
			lines: [
				{ mark: "$", text: "git clone https://github.com/skygenesisenterprise/notploy" },
				{ mark: "→", text: "Notploy", meta: "application platform" },
				{ mark: "→", text: "Aether Office", meta: "collaboration ecosystem" },
				{ mark: "→", text: "Nocker", meta: "container technology" },
				{ mark: "✓", text: "16 product families", meta: "documented on this site" },
			],
		},
	},
	{
		key: "contributing",
		title: "Contributing",
		text: "Review the code, open issues and contribute through the public repositories.",
		panel: {
			title: "Contributing · GitHub",
			badge: "Open development",
			lines: [
				{ mark: "→", text: "Read project README", meta: "before opening an issue" },
				{ mark: "→", text: "Discuss large changes", meta: "as an issue first" },
				{ mark: "·", text: "Respect each project's guidance" },
				{ mark: "✓", text: "Contributions welcome", meta: "where guidance exists" },
			],
		},
	},
	{
		key: "transparency",
		title: "Transparency",
		text: "Each product page links to its repositories and states the project's real development stage.",
		panel: {
			title: "Sky Genesis Enterprise · Products",
			badge: "Honest status",
			lines: [
				{ mark: "→", text: "Notploy", meta: "flagship platform" },
				{ mark: "→", text: "ZenthCloud", meta: "cloud infrastructure management" },
				{ mark: "→", text: "Aether Office", meta: "collaboration ecosystem" },
				{ mark: "→", text: "Astron Collection", meta: "Discord community tools" },
				{ mark: "✓", text: "No invented availability", meta: "status reflects the projects" },
			],
		},
	},
];

const CYCLE_MS = 5500;

export function OpenSourceSection() {
	const accent = openSourceSection.accent;
	const [active, setActive] = useState(0);
	const [paused, setPaused] = useState(false);
	const [cycle, setCycle] = useState(0);

	useEffect(() => {
		if (paused) return;
		const timer = setTimeout(() => {
			setActive((value) => (value + 1) % ITEMS.length);
			setCycle((value) => value + 1);
		}, CYCLE_MS);
		return () => clearTimeout(timer);
	}, [paused, cycle]);

	const pick = (index: number) => {
		setActive(index);
		setCycle((value) => value + 1);
	};
	const item = ITEMS[active];

	return (
		<section
			id="open-source"
			aria-labelledby="open-source-title"
			className="relative scroll-mt-20 overflow-hidden border-t border-border py-24 sm:py-28"
			style={{ "--a": accent } as CSSProperties}
		>
			<SectionBg pattern="hl" accent={accent} />
			<SiteFrame className="relative z-[1] flex flex-col gap-12">
				<div className="flex flex-wrap items-end justify-between gap-6">
					<div className="flex max-w-[640px] flex-col gap-5">
						<Eyebrow label={openSourceSection.label} accent={accent} />
						<h2
							id="open-source-title"
							className="text-balance font-sans text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[52px]"
						>
							{openSourceSection.title}
						</h2>
						<p className="text-lg leading-relaxed text-muted-foreground">
							{openSourceSection.description}
						</p>
					</div>
					<a
						href={links.githubOrg}
						target="_blank"
						rel="noreferrer"
						className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-muted"
					>
						View on GitHub
						<span className="transition-transform group-hover:translate-x-0.5">→</span>
					</a>
				</div>

				<div
					className="grid gap-4 lg:grid-cols-[1fr_1.4fr]"
					onMouseEnter={() => setPaused(true)}
					onMouseLeave={() => setPaused(false)}
				>
					<div className="flex min-h-[380px] min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card">
						<PanelHeader title={item.panel.title} badge={item.panel.badge} live={item.key === "organisation"} />
						<div key={item.key} className="lp-fu min-h-0 flex-1 overflow-hidden">
							<LinesPanel lines={item.panel.lines} />
						</div>
					</div>
					<div
						role="tablist"
						aria-label="Open source at Sky Genesis Enterprise"
						className="grid min-w-0 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2"
					>
						{ITEMS.map((entry, index) => {
							const on = index === active;
							return (
								<button
									key={entry.key}
									type="button"
									role="tab"
									aria-selected={on}
									onClick={() => pick(index)}
									className={clsx(
										"relative flex flex-col gap-2 overflow-hidden p-7 text-left transition-colors",
										on ? "bg-card" : "bg-background hover:bg-card/60",
									)}
								>
									<span className={clsx("text-[15px] font-medium transition-colors", on ? "text-foreground" : "text-muted-foreground")}>
										{entry.title}
									</span>
									<span className={clsx("text-sm leading-normal transition-colors", on ? "text-muted-foreground" : "text-muted-foreground/60")}>
										{entry.text}
									</span>
									{on ? (
										<span
											aria-hidden="true"
											key={cycle}
											className="lp-progress absolute inset-x-0 bottom-0 h-px origin-left"
											style={{
												background: accent,
												animationDuration: `${CYCLE_MS}ms`,
												animationPlayState: paused ? "paused" : "running",
											}}
										/>
									) : null}
								</button>
							);
						})}
					</div>
				</div>
			</SiteFrame>
		</section>
	);
}
