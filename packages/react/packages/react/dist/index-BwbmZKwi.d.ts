//#region src/components/notploy-logo/notploy-logo.d.ts
declare const KUMO_NOTPLOY_LOGO_VARIANTS: {
  readonly variant: {
    readonly glyph: {
      readonly description: "Round Notploy mark only";
    };
    readonly full: {
      readonly description: "Round Notploy mark with NOTPLOY wordmark below";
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
declare const KUMO_NOTPLOY_LOGO_DEFAULT_VARIANTS: {
  readonly variant: "full";
  readonly color: "color";
};
type NotployLogoVariant = keyof typeof KUMO_NOTPLOY_LOGO_VARIANTS.variant;
type NotployLogoColor = keyof typeof KUMO_NOTPLOY_LOGO_VARIANTS.color;
interface NotployLogoProps extends React.SVGAttributes<SVGSVGElement> {
  /**
   * Logo variant
   * - `glyph`: Round mark only
   * - `full`: Round mark with "NOTPLOY" wordmark below
   * @default "full"
   */
  variant?: NotployLogoVariant;
  /**
   * Color scheme
   * - `color`: Original grayscale mark, wordmark uses currentColor
   * - `black`: Solid black
   * - `white`: Solid white (for dark backgrounds)
   * @default "color"
   */
  color?: NotployLogoColor;
  /**
   * Public URL of the Notploy mark. Apps serve it from `public/notploy.png`.
   * @default "/notploy.png"
   */
  src?: string;
}
/**
 * Notploy logo component.
 *
 * Uses the canonical Notploy mark (`public/notploy.png`) inside an SVG wrapper,
 * so the existing SVG props and refs keep working.
 *
 * @example Glyph only
 * ```tsx
 * <NotployLogo variant="glyph" className="w-12" />
 * ```
 *
 * @example Full logo with wordmark
 * ```tsx
 * <NotployLogo variant="full" className="w-40" />
 * ```
 */
declare const NotployLogo: import("react").ForwardRefExoticComponent<NotployLogoProps & import("react").RefAttributes<SVGSVGElement>>;
interface PoweredByNotployProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Color scheme for the logo and text
   * @default "color"
   */
  color?: NotployLogoColor;
  /** Public URL of the Notploy mark. */
  src?: string;
}
/**
 * "Powered by Notploy" badge component.
 *
 * Renders a link to notploy.com with the Notploy glyph and "Powered by Notploy" text.
 */
declare const PoweredByNotploy: import("react").ForwardRefExoticComponent<PoweredByNotployProps & import("react").RefAttributes<HTMLAnchorElement>>;
type NotployLogoSvgVariant = "glyph" | "full";
type NotployLogoSvgColor = "color" | "black" | "white";
interface GenerateNotployLogoSvgOptions {
  /**
   * Logo variant
   * - `glyph`: Round mark only
   * - `full`: Round mark with NOTPLOY wordmark below
   * @default "full"
   */
  variant?: NotployLogoSvgVariant;
  /**
   * Color scheme
   * - `color`: Original grayscale mark, wordmark uses currentColor
   * - `black`: Solid black
   * - `white`: Solid white (for dark backgrounds)
   * @default "color"
   */
  color?: NotployLogoSvgColor;
  /** Public URL of the Notploy mark. */
  src?: string;
}
/**
 * Generates SVG markup string for the Notploy logo.
 *
 * The SVG references the canonical Notploy mark (`/notploy.png`).
 */
declare function generateNotployLogoSvg(options?: GenerateNotployLogoSvgOptions): string;
//#endregion
export { NotployLogoColor as a, NotployLogoSvgVariant as c, PoweredByNotployProps as d, generateNotployLogoSvg as f, NotployLogo as i, NotployLogoVariant as l, KUMO_NOTPLOY_LOGO_DEFAULT_VARIANTS as n, NotployLogoProps as o, KUMO_NOTPLOY_LOGO_VARIANTS as r, NotployLogoSvgColor as s, GenerateNotployLogoSvgOptions as t, PoweredByNotploy as u };