import { ReactNode } from "react";
import { Icon } from "@phosphor-icons/react";
//#region src/components/badge/badge.d.ts
/** Base styles applied to all badge variants. */
declare const KUMO_BADGE_BASE_STYLES = "inline-flex w-fit flex-none shrink-0 items-center justify-self-start gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap [a:hover_&]:ring [a:hover_&]:ring-current";
/** Badge variant definitions mapping variant names to their Tailwind classes and descriptions. */
declare const KUMO_BADGE_VARIANTS: {
  readonly variant: {
    /** Semantic token badges */
    readonly primary: {
      readonly classes: "bg-company-badge-inverted text-company-badge-inverted";
      readonly description: "Primary badge";
    };
    readonly secondary: {
      readonly classes: "bg-company-fill text-company-badge-neutral-subtle";
      readonly description: "Secondary badge";
    };
    readonly error: {
      readonly classes: "bg-company-danger-tint text-company-danger";
      readonly description: "Error badge";
    };
    readonly warning: {
      readonly classes: "bg-company-warning-tint text-company-warning";
      readonly description: "Warning badge";
    };
    readonly success: {
      readonly classes: "bg-company-success-tint text-company-success";
      readonly description: "Success badge";
    };
    readonly destructive: {
      readonly classes: "bg-company-badge-red text-white";
      readonly description: "Deprecated. Use red instead.";
    };
    readonly info: {
      readonly classes: "bg-company-info-tint text-company-info";
      readonly description: "Info badge";
    };
    readonly beta: {
      readonly classes: "border border-dashed border-company-brand bg-transparent text-company-link";
      readonly description: "Indicates beta or experimental features";
    };
    readonly outline: {
      readonly classes: "border border-company-fill bg-company-base text-company-default";
      readonly description: "Bordered badge with base background";
    };
    /** Other color token variants */
    readonly red: {
      readonly classes: "bg-company-badge-red text-white";
      readonly description: "Red badge";
    };
    readonly green: {
      readonly classes: "bg-company-badge-green text-white";
      readonly description: "Green badge";
    };
    readonly neutral: {
      readonly classes: "bg-company-badge-neutral text-white";
      readonly description: "Neutral badge";
    };
    readonly orange: {
      readonly classes: "bg-company-badge-orange text-black";
      readonly description: "Orange badge";
    };
    readonly purple: {
      readonly classes: "bg-company-badge-purple text-white";
      readonly description: "Purple badge";
    };
    readonly teal: {
      readonly classes: "bg-company-badge-teal text-white";
      readonly description: "Teal badge";
    };
    readonly "teal-subtle": {
      readonly classes: "bg-company-badge-teal-subtle text-company-badge-teal-subtle";
      readonly description: "Subtle teal badge";
    };
    readonly blue: {
      readonly classes: "bg-company-badge-blue text-white";
      readonly description: "Blue badge";
    };
  };
  readonly appearance: {
    readonly filled: {
      readonly classes: "";
      readonly description: "Filled badge with background color (default)";
    };
    readonly dot: {
      readonly classes: "gap-1.5 bg-transparent text-company-default ring ring-company-hairline";
      readonly description: "Outlined badge with a colored circle dot indicating status";
    };
  };
  readonly dotColor: {
    readonly none: {
      readonly classes: "";
      readonly description: "No dot indicator (used when appearance is not dot, or variant has no dot color)";
    };
    readonly success: {
      readonly classes: "bg-company-success";
      readonly description: "Green dot for success status";
    };
    readonly warning: {
      readonly classes: "bg-company-badge-orange";
      readonly description: "Orange dot for warning status";
    };
    readonly error: {
      readonly classes: "bg-company-badge-red";
      readonly description: "Red dot for error status";
    };
    readonly neutral: {
      readonly classes: "bg-company-badge-neutral";
      readonly description: "Neutral dot for informational status";
    };
  };
};
type KumoBadgeVariant = keyof typeof KUMO_BADGE_VARIANTS.variant;
type BadgeVariant = KumoBadgeVariant;
/**
 * Badge component props.
 *
 * @example
 * ```tsx
 * <Badge variant="green">Active</Badge>
 * <Badge variant="red">Error</Badge>
 * <Badge variant="neutral">Inactive</Badge>
 * <Badge variant="success" appearance="dot">Healthy</Badge>
 * ```
 */
interface BadgeBaseProps {
  /**
   * Color variant of the badge.
   * Recommended semantic variants:
   * - `"primary"` — Primary badge
   * - `"secondary"` — Secondary badge
   * - `"error"` — Error badge
   * - `"warning"` — Warning badge
   * - `"success"` — Success badge
   * - `"info"` — Info badge
   *
   * Additional token variants:
   * - `"red"`, `"orange"`, `"green"`, `"teal"`, `"blue"`, `"purple"`, `"neutral"`
   * - `"teal-subtle"`, `"neutral-subtle"`
   * - `"inverted"`
   * - `"outline"` — Bordered badge with the base background
   * - `"beta"` — Dashed-border badge for beta/experimental features
   * @default "primary"
   */
  variant?: KumoBadgeVariant;
  /** Additional CSS classes merged via `cn()`. */
  className?: string;
  /** Content rendered inside the badge. */
  children: ReactNode;
}
interface FilledBadgeProps extends BadgeBaseProps {
  /**
   * Visual appearance of the badge.
   * - `"filled"` — Filled background using the variant color (default)
   * - `"dot"` — Outlined badge with a colored circle dot. Only `success`,
   *   `warning`, `error`, and `neutral` variants show a dot. Dot badges do not
   *   accept icons.
   * @default "filled"
   */
  appearance?: "filled";
  /** Icon from `@phosphor-icons/react` or a React element. Rendered before children. */
  icon?: Icon | ReactNode;
}
interface DotBadgeProps extends BadgeBaseProps {
  /**
   * Visual appearance of the badge.
   * - `"filled"` — Filled background using the variant color (default)
   * - `"dot"` — Outlined badge with a colored circle dot. Only `success`,
   *   `warning`, `error`, and `neutral` variants show a dot. Dot badges do not
   *   accept icons.
   * @default "filled"
   */
  appearance: "dot";
  /** Dot badges use their status dot instead of an icon. */
  icon?: never;
}
type BadgeProps = FilledBadgeProps | DotBadgeProps;
/**
 * Small status label for categorizing or highlighting content.
 *
 * @example
 * ```tsx
 * <Badge variant="green">Active</Badge>
 * <Badge variant="success" appearance="dot">Healthy</Badge>
 * ```
 */
declare function Badge({ variant, appearance, className, icon, children }: BadgeProps): import("react/jsx-runtime").JSX.Element;
//#endregion
export { BadgeVariant as n, KUMO_BADGE_BASE_STYLES as r, Badge as t };