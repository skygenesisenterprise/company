import { Link } from "@company/react";

/** Header and footer share this exact typographic corporate wordmark. */
export function BrandMark() {
	return (
		<Link
			href="/"
			variant="plain"
			aria-label="Sky Genesis Enterprise home"
			className="flex shrink-0 items-center gap-2 text-foreground no-underline!"
		>
			<span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-card/50 font-mono text-[10px] font-semibold tracking-[0.04em] text-foreground">
				SGE
			</span>
			<span className="hidden whitespace-nowrap font-sans text-[14px] font-semibold tracking-[-0.02em] text-foreground sm:inline">
				Sky Genesis Enterprise
			</span>
		</Link>
	);
}
