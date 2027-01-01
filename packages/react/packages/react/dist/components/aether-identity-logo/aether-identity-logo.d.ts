export declare const KUMO_AETHER_MEET_LOGO_VARIANTS: {
    readonly variant: {
        readonly glyph: {
            readonly description: "Cloud glyph only (logomark)";
        };
        readonly full: {
            readonly description: "Full logo with cloud glyph and wordmark stacked";
        };
    };
    readonly color: {
        readonly color: {
            readonly description: "Brand colors (orange/yellow gradient cloud, dark gray text)";
        };
        readonly black: {
            readonly description: "Solid black logo";
        };
        readonly white: {
            readonly description: "Solid white logo (for dark backgrounds)";
        };
    };
};
export declare const KUMO_AETHER_MEET_LOGO_DEFAULT_VARIANTS: {
    readonly variant: "full";
    readonly color: "color";
};
export type AetherMeetLogoVariant = keyof typeof KUMO_AETHER_MEET_LOGO_VARIANTS.variant;
export type AetherMeetLogoColor = keyof typeof KUMO_AETHER_MEET_LOGO_VARIANTS.color;
export interface AetherMeetLogoProps extends React.SVGAttributes<SVGSVGElement> {
    /**
     * Logo variant
     * - `glyph`: Cloud icon only
     * - `full`: Cloud icon with "AETHER_MEET" wordmark below
     * @default "full"
     */
    variant?: AetherMeetLogoVariant;
    /**
     * Color scheme
     * - `color`: Brand colors (orange/yellow cloud, dark gray wordmark)
     * - `black`: Solid black
     * - `white`: Solid white (for dark backgrounds)
     * @default "color"
     */
    color?: AetherMeetLogoColor;
}
/**
 * AetherMeet logo component.
 *
 * @example Glyph only (cloud icon)
 * ```tsx
 * <AetherMeetLogo variant="glyph" className="w-12" />
 * ```
 *
 * @example Full logo with wordmark
 * ```tsx
 * <AetherMeetLogo variant="full" className="w-40" />
 * ```
 *
 * @example White logo for dark backgrounds
 * ```tsx
 * <AetherMeetLogo color="white" className="w-32" />
 * ```
 *
 * @example Black logo
 * ```tsx
 * <AetherMeetLogo color="black" className="w-32" />
 * ```
 */
export declare const AetherMeetLogo: import("react").ForwardRefExoticComponent<AetherMeetLogoProps & import("react").RefAttributes<SVGSVGElement>>;
export interface PoweredByAetherMeetProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    /**
     * Color scheme for the logo and text
     * @default "color"
     */
    color?: AetherMeetLogoColor;
}
/**
 * "Powered by AetherMeet" badge component.
 *
 * Renders a link to aether-meet.com with the AetherMeet glyph and "Powered by AetherMeet" text.
 *
 * @example Basic usage
 * ```tsx
 * <PoweredByAetherMeet />
 * ```
 *
 * @example White variant for dark backgrounds
 * ```tsx
 * <PoweredByAetherMeet color="white" />
 * ```
 *
 * @example Custom link
 * ```tsx
 * <PoweredByAetherMeet href="https://github.com/skygenesisenterprise/aether-meet" />
 * ```
 */
export declare const PoweredByAetherMeet: import("react").ForwardRefExoticComponent<PoweredByAetherMeetProps & import("react").RefAttributes<HTMLAnchorElement>>;
export type AetherMeetLogoSvgVariant = "glyph" | "full";
export type AetherMeetLogoSvgColor = "color" | "black" | "white";
export interface GenerateAetherMeetLogoSvgOptions {
    /**
     * Logo variant
     * - `glyph`: Cloud icon only
     * - `full`: Cloud icon with "AETHER_MEET" wordmark
     * @default "full"
     */
    variant?: AetherMeetLogoSvgVariant;
    /**
     * Color scheme
     * - `color`: Brand colors (orange/yellow cloud, dark gray wordmark)
     * - `black`: Solid black
     * - `white`: Solid white
     * @default "color"
     */
    color?: AetherMeetLogoSvgColor;
}
/**
 * Generates SVG markup string for the AetherMeet logo.
 *
 * Useful for copying to clipboard or embedding in non-React contexts.
 *
 * @example Copy glyph SVG to clipboard
 * ```tsx
 * const svg = generateAetherMeetLogoSvg({ variant: "glyph" });
 * await navigator.clipboard.writeText(svg);
 * ```
 *
 * @example Generate full logo in black
 * ```tsx
 * const svg = generateAetherMeetLogoSvg({ variant: "full", color: "black" });
 * ```
 */
export declare function generateAetherMeetLogoSvg(options?: GenerateAetherMeetLogoSvgOptions): string;
