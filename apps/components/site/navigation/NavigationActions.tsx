"use client";

import { Link, LinkButton } from "@company/react";
import { Github } from "lucide-react";
import { headerActions } from "@/lib/content/navigation";
import { MobileNavigation } from "./MobileNavigation";

export function NavigationActions() {
	return (
		<div className="flex items-center gap-x-1.5 justify-self-end">
			<div className="hidden items-center gap-x-1.5 lg:flex">
				<Link
					href={headerActions.github.href}
					variant="plain"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Sky Genesis Enterprise on GitHub"
					className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-[13px] text-muted-foreground no-underline! transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<Github aria-hidden="true" className="size-4" />
					<span>GitHub</span>
				</Link>

				<LinkButton
					href={headerActions.contactSales.href}
					variant="primary"
					size="sm"
					className="inline-flex h-8 no-underline!"
				>
					{headerActions.contactSales.label}
				</LinkButton>
			</div>

			<div className="flex items-center gap-1 lg:hidden">
				<MobileNavigation />
			</div>
		</div>
	);
}
