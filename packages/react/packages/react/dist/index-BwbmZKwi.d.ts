//#region src/components/company-logo/company-logo.d.ts
declare const KUMO_company_LOGO_VARIANTS: {
  readonly variant: {
    readonly glyph: {
      readonly description: "Round company mark only";
    };
    readonly full: {
      readonly description: "Round company mark with company wordmark below";
    };
  };
  readonly color: {
    readonly color: {
      readonly description: "Original grayscale mark, wordmark uses currentColor";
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
   * - `glyph`: Round mark only
   * - `full`: Round mark with "company" wordmark below
   * @default "full"
   */
  variant?: companyLogoVariant;
  /**
   * Color scheme
   * - `color`: Original grayscale mark, wordmark uses currentColor
   * - `black`: Solid black
   * - `white`: Solid white (for dark backgrounds)
   * @default "color"
   */
  color?: companyLogoColor;
  /**
   * Public URL of the company mark. Apps serve it from `public/company.png`.
   * @default "/company.png"
   */
  src?: string;
}
/**
 * company logo component.
 *
 * Uses the canonical company mark (`public/company.png`) inside an SVG wrapper,
 * so the existing SVG props and refs keep working.
 *
 * @example Glyph only
 * ```tsx
 * <companyLogo variant="glyph" className="w-12" />
 * ```
 *
 * @example Full logo with wordmark
 * ```tsx
 * <companyLogo variant="full" className="w-40" />
 * ```
 */
declare const companyLogo: import("react").ForwardRefExoticComponent<companyLogoProps & import("react").RefAttributes<SVGSVGElement>>;
interface PoweredBycompanyProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Color scheme for the logo and text
   * @default "color"
   */
  color?: companyLogoColor;
  /** Public URL of the company mark. */
  src?: string;
}
/**
 * "Powered by company" badge component.
 *
 * Renders a link to company.com with the company glyph and "Powered by company" text.
 */
declare const PoweredBycompany: import("react").ForwardRefExoticComponent<PoweredBycompanyProps & import("react").RefAttributes<HTMLAnchorElement>>;
type companyLogoSvgVariant = "glyph" | "full";
type companyLogoSvgColor = "color" | "black" | "white";
interface GeneratecompanyLogoSvgOptions {
  /**
   * Logo variant
   * - `glyph`: Round mark only
   * - `full`: Round mark with company wordmark below
   * @default "full"
   */
  variant?: companyLogoSvgVariant;
  /**
   * Color scheme
   * - `color`: Original grayscale mark, wordmark uses currentColor
   * - `black`: Solid black
   * - `white`: Solid white (for dark backgrounds)
   * @default "color"
   */
  color?: companyLogoSvgColor;
  /** Public URL of the company mark. */
  src?: string;
}
/**
 * Generates SVG markup string for the company logo.
 *
 * The SVG references the canonical company mark (`/company.png`).
 */
declare function generatecompanyLogoSvg(options?: GeneratecompanyLogoSvgOptions): string;
//#endregion
export { companyLogoColor as a, companyLogoSvgVariant as c, PoweredBycompanyProps as d, generatecompanyLogoSvg as f, companyLogo as i, companyLogoVariant as l, KUMO_company_LOGO_DEFAULT_VARIANTS as n, companyLogoProps as o, KUMO_company_LOGO_VARIANTS as r, companyLogoSvgColor as s, GeneratecompanyLogoSvgOptions as t, PoweredBycompany as u };