import Image from "next/image";
import clsx from "clsx";
import type { ProductDefinition } from "@/lib/content/products/types";

function markInitials(name: string): string {
	const words = name.split(/[\s-]+/).filter(Boolean);
	if (words.length > 1) {
		return words
			.slice(0, 2)
			.map((word) => word[0])
			.join("")
			.toUpperCase();
	}
	const uppercase = name.match(/[A-Z]/g);
	if (uppercase && uppercase.length >= 2) return uppercase.slice(0, 2).join("");
	return name.slice(0, 2).toUpperCase();
}

export function ProductMark({
	product,
	className,
	colored = false,
}: {
	product: Pick<ProductDefinition, "name" | "logoSrc">;
	className?: string;
	/** Keep original asset colours instead of the muted monochrome treatment. */
	colored?: boolean;
}) {
	if (product.logoSrc) {
		return (
			<span
				aria-hidden="true"
				className={clsx("inline-flex size-7 shrink-0 items-center justify-center", className)}
			>
				<Image
					src={product.logoSrc}
					alt=""
					width={28}
					height={28}
					unoptimized
					className={clsx(
						"size-7 object-contain transition-[filter,opacity] duration-200",
						colored ? "" : "opacity-75 grayscale group-hover:opacity-100 group-hover:grayscale-0",
					)}
				/>
			</span>
		);
	}

	return (
		<span
			aria-hidden="true"
			className={clsx(
				"inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card/40 font-mono text-[10px] font-semibold tracking-[0.02em] text-muted-foreground transition-colors duration-200 group-hover:border-foreground/30 group-hover:text-foreground",
				className,
			)}
		>
			{markInitials(product.name)}
		</span>
	);
}
