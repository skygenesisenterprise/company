import {
	companyLogo,
	type companyLogoProps,
} from "@company/react/components/company-logo";

/**
 * Docs logo adapter: delegates to the official company logo component so the
 * brand mark always follows the design system. Keeps the existing SVG-props
 * contract used by the header and the integration hero.
 */
export function Logo({ className = "h-6 w-auto", ...props }: companyLogoProps) {
	return (
		<companyLogo
			variant="glyph"
			color="color"
			className={className}
			{...props}
		/>
	);
}
