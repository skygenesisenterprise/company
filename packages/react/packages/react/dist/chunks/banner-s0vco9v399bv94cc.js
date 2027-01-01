"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { t as resolveVariant } from "./resolve-variant-l6x5ksfrjtu4m66l.js";
import { r as Link } from "./link-k12xw059won1adzg.js";
import { n as LinkButton, t as Button } from "./button-c7pt8xhn06prvlti.js";
import { createContext, forwardRef, isValidElement, useContext } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/banner/banner-action.tsx
/**
* Propagates the banner's variant and action size to `Banner.Action`
* children so each CTA can self-style without prop drilling:
* - `variant` — selects the matching accent color.
* - `size` — a compact `size="sm"` banner renders actions at `"xs"`, and a
*   `"base"` banner renders them at `"sm"`.
*
* The `Banner` root always overrides these defaults via a Provider; the literals
* mirror a default, base-size banner (kept as literals to avoid a runtime import
* cycle with `banner.tsx`).
*/
const BannerActionContext = createContext({
	variant: "default",
	size: "sm"
});
/** Per-banner-variant colors passed to the underlying `Button`. */
const BANNER_ACTION_ACCENTS = {
	default: {
		accent: "var(--color-company-info)",
		secondary: "text-inherit ring-company-info/50 fill-company-info hover:!text-inherit hover:!ring-company-info/50 hover:bg-company-info/10",
		ghost: "text-inherit fill-company-info hover:bg-company-info/10"
	},
	alert: {
		accent: "var(--color-company-warning)",
		secondary: "text-inherit ring-company-warning/50 fill-company-warning hover:!text-inherit hover:!ring-company-warning/50 hover:bg-company-warning/10",
		ghost: "text-inherit fill-company-warning hover:bg-company-warning/10"
	},
	error: {
		accent: "var(--color-company-danger)",
		secondary: "text-inherit ring-company-danger/50 fill-company-danger hover:!text-inherit hover:!ring-company-danger/50 hover:bg-company-danger/10",
		ghost: "text-inherit fill-company-danger hover:bg-company-danger/10"
	},
	secondary: {
		accent: "var(--color-company-grey-26, #424242)",
		secondary: "text-inherit ring-company-focus/20 fill-company-subtle hover:!text-inherit hover:!ring-company-focus/20 hover:bg-company-contrast/10",
		ghost: "text-inherit fill-company-subtle hover:bg-company-contrast/10"
	}
};
function bannerActionAccentVars(accent) {
	return {
		"--company-button-emphasis-ring": `color-mix(in oklch, ${accent}, black 10%)`,
		"--company-button-emphasis-bg": `color-mix(in oklch, ${accent}, white 30%)`,
		"--company-button-emphasis-gradient-start": `color-mix(in oklch, ${accent}, white 15%)`,
		"--company-button-emphasis-gradient-end": accent
	};
}
/**
* A banner CTA built on Kumo's `Button`, or `LinkButton` when `href` is set. It
* inherits their sizing, interaction, and accessibility behavior while supplying
* banner-specific accent styles.
*
* @example
* ```tsx
* <Banner.Action onClick={retry}>Retry</Banner.Action>
* <Banner.Action href="/billing">Manage payments</Banner.Action>
* <Banner.Action variant="ghost" icon={<X />} aria-label="Dismiss" />
* ```
*/
const BannerAction = forwardRef(function BannerAction(props, ref) {
	const banner = useContext(BannerActionContext);
	const variant = props.variant ?? "primary";
	const styles = BANNER_ACTION_ACCENTS[banner.variant];
	const shared = {
		variant: variant === "secondary" ? "outline" : variant,
		size: banner.size,
		className: cn(variant !== "primary" && styles[variant], props.className),
		style: variant === "primary" ? {
			...bannerActionAccentVars(styles.accent),
			...props.style
		} : props.style
	};
	if (props.href !== void 0) return /* @__PURE__ */ jsx(LinkButton, {
		ref,
		...props,
		...shared
	});
	return /* @__PURE__ */ jsx(Button, {
		ref,
		...props,
		...shared
	});
});
BannerAction.displayName = "Banner.Action";
//#endregion
//#region src/components/banner/banner.tsx
/** Structural base styles applied to all banners; size-specific spacing/alignment lives in `KUMO_BANNER_VARIANTS.size`. */
const KUMO_BANNER_BASE_STYLES = "flex w-full";
/** Banner variant definitions mapping style options to their Tailwind classes and descriptions. */
const KUMO_BANNER_VARIANTS = {
	variant: {
		default: {
			classes: "bg-company-info-tint text-company-info",
			iconClasses: "fill-company-info",
			description: "Informational banner for general messages"
		},
		alert: {
			classes: "bg-company-warning-tint text-company-warning",
			iconClasses: "fill-company-warning",
			description: "Warning banner for cautionary messages"
		},
		error: {
			classes: "bg-company-danger-tint text-company-danger",
			iconClasses: "fill-company-danger",
			description: "Error banner for critical issues"
		},
		secondary: {
			classes: "bg-company-contrast/5 text-company-default/70",
			iconClasses: "fill-company-interact",
			description: "Neutral banner for secondary messages"
		}
	},
	size: {
		base: {
			classes: "items-start gap-3 rounded-lg px-4 py-3 text-base",
			description: "Default banner size"
		},
		sm: {
			classes: "items-center gap-2 rounded-md px-3 py-2 text-sm",
			description: "Compact banner for dialogs and tight spaces"
		}
	}
};
const KUMO_BANNER_DEFAULT_VARIANTS = {
	variant: "default",
	size: "base"
};
/**
* Per-size render-site classes not carried by `bannerVariants` (which only emits
* the container classes). `row` is the title↔action flex gap, `icon` the icon
* wrapper height, `description` the description text size, and `action` the size
* that child `Banner.Action`s inherit via {@link BannerActionContext}.
*/
const BANNER_SIZE_PARTS = {
	base: {
		row: "gap-3",
		icon: "h-[1.375em]",
		description: "text-sm",
		action: "sm"
	},
	sm: {
		row: "gap-2",
		icon: "h-[1.25em]",
		description: "text-sm",
		action: "xs"
	}
};
function bannerVariants({ variant = KUMO_BANNER_DEFAULT_VARIANTS.variant, size = KUMO_BANNER_DEFAULT_VARIANTS.size } = {}) {
	const resolvedVariant = resolveVariant(KUMO_BANNER_VARIANTS.variant, variant, KUMO_BANNER_DEFAULT_VARIANTS.variant);
	const resolvedSize = resolveVariant(KUMO_BANNER_VARIANTS.size, size, KUMO_BANNER_DEFAULT_VARIANTS.size);
	return cn(KUMO_BANNER_BASE_STYLES, resolvedVariant.classes, resolvedSize.classes);
}
let BannerVariant = /* @__PURE__ */ function(BannerVariant) {
	BannerVariant[BannerVariant["DEFAULT"] = 0] = "DEFAULT";
	BannerVariant[BannerVariant["ALERT"] = 1] = "ALERT";
	BannerVariant[BannerVariant["ERROR"] = 2] = "ERROR";
	return BannerVariant;
}({});
/**
* Full-width message bar for informational, warning, or error notices.
* Supports structured title/description for i18n, or simple children for basic usage.
*
* @example
* ```tsx
* // Structured (recommended for i18n)
* <Banner
*   variant="alert"
*   icon={<WarningCircle />}
*   title="Review required"
*   description="Please review your billing information."
* />
*
* // Simple (backwards compatible)
* <Banner variant="alert" icon={<WarningCircle />}>
*   Review your billing information.
* </Banner>
* ```
*/
const BannerRoot = forwardRef(function BannerRoot({ icon, title, description, action, children, text, variant = KUMO_BANNER_DEFAULT_VARIANTS.variant, size = KUMO_BANNER_DEFAULT_VARIANTS.size, className, ...props }, ref) {
	const variantConfig = resolveVariant(KUMO_BANNER_VARIANTS.variant, variant, KUMO_BANNER_DEFAULT_VARIANTS.variant);
	const sizeParts = BANNER_SIZE_PARTS[size];
	const isCompact = size === "sm";
	const hasInlineLinkAction = isCompact && isValidElement(action) && action.type === Link;
	if (title || description) return /* @__PURE__ */ jsx(BannerActionContext.Provider, {
		value: {
			variant,
			size: sizeParts.action
		},
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: cn(bannerVariants({
				variant,
				size
			}), className),
			...props,
			children: [icon && /* @__PURE__ */ jsx("span", {
				className: cn("flex shrink-0 items-center", sizeParts.icon, variantConfig.iconClasses),
				children: icon
			}), /* @__PURE__ */ jsxs("div", {
				className: cn("flex min-w-0 flex-1 items-center justify-between", sizeParts.row, !title && "pt-px"),
				children: [isCompact ? /* @__PURE__ */ jsxs("div", {
					className: "flex min-w-0 flex-wrap items-baseline gap-x-1.5",
					children: [title && /* @__PURE__ */ jsxs("span", {
						className: "leading-snug font-medium",
						children: [title, !description && hasInlineLinkAction && /* @__PURE__ */ jsx("span", {
							className: "ml-1.5 [&_[data-company-component=Link]]:inline",
							children: action
						})]
					}), description && /* @__PURE__ */ jsxs("span", {
						className: cn(sizeParts.description, "leading-snug"),
						children: [description, hasInlineLinkAction && /* @__PURE__ */ jsx("span", {
							className: "ml-1.5 [&_[data-company-component=Link]]:inline",
							children: action
						})]
					})]
				}) : /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-0.5",
					children: [title && /* @__PURE__ */ jsx("p", {
						className: "leading-snug font-medium",
						children: title
					}), description && /* @__PURE__ */ jsx("div", {
						className: cn(sizeParts.description, "leading-snug"),
						children: isValidElement(description) ? description : /* @__PURE__ */ jsx("p", { children: description })
					})]
				}), !hasInlineLinkAction && action != null && /* @__PURE__ */ jsx("div", {
					className: "flex shrink-0 items-center gap-2",
					children: action
				})]
			})]
		})
	});
	const value = children ?? text;
	const content = isValidElement(value) ? value : /* @__PURE__ */ jsx("p", { children: value });
	return /* @__PURE__ */ jsx(BannerActionContext.Provider, {
		value: {
			variant,
			size: sizeParts.action
		},
		children: /* @__PURE__ */ jsxs("div", {
			ref,
			className: cn(bannerVariants({
				variant,
				size
			}), className),
			...props,
			children: [icon && /* @__PURE__ */ jsx("span", {
				className: cn("shrink-0", variantConfig.iconClasses),
				children: icon
			}), content]
		})
	});
});
BannerRoot.displayName = "Banner";
/**
* Full-width message bar with an optional trailing CTA slot.
*
* `Banner.Action` is an accent-aware CTA button
* (`variant="primary" | "secondary" | "ghost"`).
*/
const Banner = Object.assign(BannerRoot, { Action: BannerAction });
//#endregion
export { BannerVariant as n, Banner as t };
