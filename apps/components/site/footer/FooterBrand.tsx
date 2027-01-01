import Image from "next/image";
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
					className="mt-5 inline-flex w-[220px] max-w-full rounded-md opacity-85 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<Image
						src="/notploy-powered-by.svg"
						alt="Powered by Notploy"
						width={220}
						height={72}
						unoptimized
						className="h-auto w-[220px] max-w-full"
					/>
				</a>
			) : null}
		</div>
	);
}
