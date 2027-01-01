import { footerBrand } from "@/lib/content/footer";
import { BrandMark } from "../../shared/BrandMark";
import { FooterSocials } from "./FooterSocials";

const SHOW_POWERED_BY = process.env.NEXT_PUBLIC_POWERED_BY_NOTPLOY === "true";

export function FooterBrand() {
	return (
		<div className="min-w-0">
			<div className="flex items-center gap-2.5">
				<BrandMark />
			</div>
			<p className="mt-4 max-w-[290px] text-sm leading-relaxed text-muted-foreground">
				{footerBrand.description}
			</p>
			<div className="mt-5">
				<FooterSocials />
			</div>
			{SHOW_POWERED_BY ? (
				<a
					href="https://notploy.com"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Powered by Notploy"
					className="mt-5 inline-flex w-[220px] items-center justify-between gap-3 rounded-md border border-border bg-card/40 px-3 py-2 text-xs text-muted-foreground no-underline transition-colors hover:border-foreground/25 hover:text-foreground"
				>
					<span>Powered by</span>
					<span className="font-semibold tracking-[-0.01em] text-foreground">Notploy</span>
				</a>
			) : null}
		</div>
	);
}
