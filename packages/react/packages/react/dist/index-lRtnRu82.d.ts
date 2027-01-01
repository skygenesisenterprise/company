//#region src/components/company-logo/company-logo.d.ts
declare const KUMO_company_LOGO_VARIANTS: {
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
declare const KUMO_company_LOGO_DEFAULT_VARIANTS: {
  readonly variant: "full";
  readonly color: "color";
};
type companyLogoVariant = keyof typeof KUMO_company_LOGO_VARIANTS.variant;
type companyLogoColor = keyof typeof KUMO_company_LOGO_VARIANTS.color;
interface companyLogoProps extends React.SVGAttributes<SVGSVGElement> {
  /**
   * Logo variant
   * - `glyph`: Cloud icon only
   * - `full`: Cloud icon with "company" wordmark below
   * @default "full"
   */
  variant?: companyLogoVariant;
  /**
   * Color scheme
   * - `color`: Brand colors (Teams purple cloud, neutral wordmark)
   * - `black`: Solid black
   * - `white`: Solid white (for dark backgrounds)
   * @default "color"
   */
  color?: companyLogoColor;
}
/**
 * company logo component.
 *
 * @example Glyph only (cloud icon)
 * ```tsx
 * <companyLogo variant="glyph" className="w-12" />
 * ```
 *
 * @example Full logo with wordmark
 * ```tsx
 * <companyLogo variant="full" className="w-40" />
 * ```
 *
 * @example White logo for dark backgrounds
 * ```tsx
 * <companyLogo color="white" className="w-32" />
 * ```
 *
 * @example Black logo
 * ```tsx
 * <companyLogo color="black" className="w-32" />
 * ```
 */
declare const companyLogo: import("react").ForwardRefExoticComponent<companyLogoProps & import("react").RefAttributes<SVGSVGElement>>;
interface PoweredBycompanyProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Color scheme for the logo and text
   * @default "color"
   */
  color?: companyLogoColor;
}
/**
 * "Powered by company" badge component.
 *
 * Renders a link to company.com with the company glyph and "Powered by company" text.
 *
 * @example Basic usage
 * ```tsx
 * <PoweredBycompany />
 * ```
 *
 * @example White variant for dark backgrounds
 * ```tsx
 * <PoweredBycompany color="white" />
 * ```
 *
 * @example Custom link
 * ```tsx
 * <PoweredBycompany href="https://github.com/skygenesisenterprise/company" />
 * ```
 */
declare const PoweredBycompany: import("react").ForwardRefExoticComponent<PoweredBycompanyProps & import("react").RefAttributes<HTMLAnchorElement>>;
type companyLogoSvgVariant = "glyph" | "full";
type companyLogoSvgColor = "color" | "black" | "white";
interface GeneratecompanyLogoSvgOptions {
  /**
   * Logo variant
   * - `glyph`: Cloud icon only
   * - `full`: Cloud icon with "company" wordmark
   * @default "full"
   */
  variant?: companyLogoSvgVariant;
  /**
   * Color scheme
   * - `color`: Brand colors (Teams purple cloud, neutral wordmark)
   * - `black`: Solid black
   * - `white`: Solid white
   * @default "color"
   */
  color?: companyLogoSvgColor;
}
/**
 * Generates SVG markup string for the company logo.
 *
 * Useful for copying to clipboard or embedding in non-React contexts.
 *
 * @example Copy glyph SVG to clipboard
 * ```tsx
 * const svg = generatecompanyLogoSvg({ variant: "glyph" });
 * await navigator.clipboard.writeText(svg);
 * ```
 *
 * @example Generate full logo in black
 * ```tsx
 * const svg = generatecompanyLogoSvg({ variant: "full", color: "black" });
 * ```
 */
declare function generatecompanyLogoSvg(options?: GeneratecompanyLogoSvgOptions): string;
//#endregion
export { companyLogoColor as a, companyLogoSvgVariant as c, PoweredBycompanyProps as d, generatecompanyLogoSvg as f, companyLogo as i, companyLogoVariant as l, KUMO_company_LOGO_DEFAULT_VARIANTS as n, companyLogoProps as o, KUMO_company_LOGO_VARIANTS as r, companyLogoSvgColor as s, GeneratecompanyLogoSvgOptions as t, PoweredBycompany as u };