//#region src/components/notploy-logo/notploy-logo.d.ts
declare const KUMO_NOTPLOY_LOGO_VARIANTS: {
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
      readonly description: "Brand colors (Teams purple cloud, neutral text)";
    };
    readonly black: {
      readonly description: "Solid black logo";
    };
    readonly white: {
      readonly description: "Solid white logo (for dark backgrounds)";
    };
  };
};
declare const KUMO_NOTPLOY_LOGO_DEFAULT_VARIANTS: {
  readonly variant: "full";
  readonly color: "color";
};
type NotployLogoVariant = keyof typeof KUMO_NOTPLOY_LOGO_VARIANTS.variant;
type NotployLogoColor = keyof typeof KUMO_NOTPLOY_LOGO_VARIANTS.color;
interface NotployLogoProps extends React.SVGAttributes<SVGSVGElement> {
  /**
   * Logo variant
   * - `glyph`: Cloud icon only
   * - `full`: Cloud icon with "NOTPLOY" wordmark below
   * @default "full"
   */
  variant?: NotployLogoVariant;
  /**
   * Color scheme
   * - `color`: Brand colors (Teams purple cloud, neutral wordmark)
   * - `black`: Solid black
   * - `white`: Solid white (for dark backgrounds)
   * @default "color"
   */
  color?: NotployLogoColor;
}
/**
 * Notploy logo component.
 *
 * @example Glyph only (cloud icon)
 * ```tsx
 * <NotployLogo variant="glyph" className="w-12" />
 * ```
 *
 * @example Full logo with wordmark
 * ```tsx
 * <NotployLogo variant="full" className="w-40" />
 * ```
 *
 * @example White logo for dark backgrounds
 * ```tsx
 * <NotployLogo color="white" className="w-32" />
 * ```
 *
 * @example Black logo
 * ```tsx
 * <NotployLogo color="black" className="w-32" />
 * ```
 */
declare const NotployLogo: import("react").ForwardRefExoticComponent<NotployLogoProps & import("react").RefAttributes<SVGSVGElement>>;
interface PoweredByNotployProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Color scheme for the logo and text
   * @default "color"
   */
  color?: NotployLogoColor;
}
/**
 * "Powered by Notploy" badge component.
 *
 * Renders a link to notploy.com with the Notploy glyph and "Powered by Notploy" text.
 *
 * @example Basic usage
 * ```tsx
 * <PoweredByNotploy />
 * ```
 *
 * @example White variant for dark backgrounds
 * ```tsx
 * <PoweredByNotploy color="white" />
 * ```
 *
 * @example Custom link
 * ```tsx
 * <PoweredByNotploy href="https://github.com/skygenesisenterprise/notploy" />
 * ```
 */
declare const PoweredByNotploy: import("react").ForwardRefExoticComponent<PoweredByNotployProps & import("react").RefAttributes<HTMLAnchorElement>>;
type NotployLogoSvgVariant = "glyph" | "full";
type NotployLogoSvgColor = "color" | "black" | "white";
interface GenerateNotployLogoSvgOptions {
  /**
   * Logo variant
   * - `glyph`: Cloud icon only
   * - `full`: Cloud icon with "NOTPLOY" wordmark
   * @default "full"
   */
  variant?: NotployLogoSvgVariant;
  /**
   * Color scheme
   * - `color`: Brand colors (Teams purple cloud, neutral wordmark)
   * - `black`: Solid black
   * - `white`: Solid white
   * @default "color"
   */
  color?: NotployLogoSvgColor;
}
/**
 * Generates SVG markup string for the Notploy logo.
 *
 * Useful for copying to clipboard or embedding in non-React contexts.
 *
 * @example Copy glyph SVG to clipboard
 * ```tsx
 * const svg = generateNotployLogoSvg({ variant: "glyph" });
 * await navigator.clipboard.writeText(svg);
 * ```
 *
 * @example Generate full logo in black
 * ```tsx
 * const svg = generateNotployLogoSvg({ variant: "full", color: "black" });
 * ```
 */
declare function generateNotployLogoSvg(options?: GenerateNotployLogoSvgOptions): string;
//#endregion
export { NotployLogoColor as a, NotployLogoSvgVariant as c, PoweredByNotployProps as d, generateNotployLogoSvg as f, NotployLogo as i, NotployLogoVariant as l, KUMO_NOTPLOY_LOGO_DEFAULT_VARIANTS as n, NotployLogoProps as o, KUMO_NOTPLOY_LOGO_VARIANTS as r, NotployLogoSvgColor as s, GenerateNotployLogoSvgOptions as t, PoweredByNotploy as u };