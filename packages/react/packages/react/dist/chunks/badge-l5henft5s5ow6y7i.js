"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { t as resolveVariant } from "./resolve-variant-l6x5ksfrjtu4m66l.js";
import { t as unwrapLazyElement } from "./unwrap-lazy-element-hzbdkmujhd7iksau.js";
import React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/badge/badge.tsx
/** Base styles applied to all badge variants. */
const KUMO_BADGE_BASE_STYLES = "inline-flex w-fit flex-none shrink-0 items-center justify-self-start gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap [a:hover_&]:ring [a:hover_&]:ring-current";
/** Badge variant definitions mapping variant names to their Tailwind classes and descriptions. */
const KUMO_BADGE_VARIANTS = {
	variant: {
		/** Semantic token badges */
		primary: {
			classes: "bg-notploy-badge-inverted text-notploy-badge-inverted",
			description: "Primary badge"
		},
		secondary: {
			classes: "bg-notploy-fill text-notploy-badge-neutral-subtle",
			description: "Secondary badge"
		},
		error: {
			classes: "bg-notploy-danger-tint text-notploy-danger",
			description: "Error badge"
		},
		warning: {
			classes: "bg-notploy-warning-tint text-notploy-warning",
			description: "Warning badge"
		},
		success: {
			classes: "bg-notploy-success-tint text-notploy-success",
			description: "Success badge"
		},
		destructive: {
			classes: "bg-notploy-badge-red text-white",
			description: "Deprecated. Use red instead."
		},
		info: {
			classes: "bg-notploy-info-tint text-notploy-info",
			description: "Info badge"
		},
		beta: {
			classes: "border border-dashed border-notploy-brand bg-transparent text-notploy-link",
			description: "Indicates beta or experimental features"
		},
		outline: {
			classes: "border border-notploy-fill bg-notploy-base text-notploy-default",
			description: "Bordered badge with base background"
		},
		/** Other color token variants */
		red: {
			classes: "bg-notploy-badge-red text-white",
			description: "Red badge"
		},
		green: {
			classes: "bg-notploy-badge-green text-white",
			description: "Green badge"
		},
		neutral: {
			classes: "bg-notploy-badge-neutral text-white",
			description: "Neutral badge"
		},
		orange: {
			classes: "bg-notploy-badge-orange text-black",
			description: "Orange badge"
		},
		purple: {
			classes: "bg-notploy-badge-purple text-white",
			description: "Purple badge"
		},
		teal: {
			classes: "bg-notploy-badge-teal text-white",
			description: "Teal badge"
		},
		"teal-subtle": {
			classes: "bg-notploy-badge-teal-subtle text-notploy-badge-teal-subtle",
			description: "Subtle teal badge"
		},
		blue: {
			classes: "bg-notploy-badge-blue text-white",
			description: "Blue badge"
		}
	},
	appearance: {
		filled: {
			classes: "",
			description: "Filled badge with background color (default)"
		},
		dot: {
			classes: "gap-1.5 bg-transparent text-notploy-default ring ring-notploy-hairline",
			description: "Outlined badge with a colored circle dot indicating status"
		}
	},
	dotColor: {
		none: {
			classes: "",
			description: "No dot indicator (used when appearance is not dot, or variant has no dot color)"
		},
		success: {
			classes: "bg-notploy-success",
			description: "Green dot for success status"
		},
		warning: {
			classes: "bg-notploy-badge-orange",
			description: "Orange dot for warning status"
		},
		error: {
			classes: "bg-notploy-badge-red",
			description: "Red dot for error status"
		},
		neutral: {
			classes: "bg-notploy-badge-neutral",
			description: "Neutral dot for informational status"
		}
	}
};
const KUMO_BADGE_DEFAULT_VARIANTS = {
	variant: "primary",
	appearance: "filled",
	dotColor: "none"
};
function badgeVariants({ variant = KUMO_BADGE_DEFAULT_VARIANTS.variant, appearance = KUMO_BADGE_DEFAULT_VARIANTS.appearance } = {}) {
	const variantClasses = resolveVariant(KUMO_BADGE_VARIANTS.variant, variant, KUMO_BADGE_DEFAULT_VARIANTS.variant).classes;
	const appearanceClasses = resolveVariant(KUMO_BADGE_VARIANTS.appearance, appearance, KUMO_BADGE_DEFAULT_VARIANTS.appearance).classes;
	return cn(KUMO_BADGE_BASE_STYLES, appearance === "dot" ? "" : variantClasses, appearanceClasses);
}
const renderIconNode = (iconProp) => {
	const IconComponent = unwrapLazyElement(iconProp);
	if (!IconComponent) return null;
	const Component = IconComponent;
	const icon = React.isValidElement(IconComponent) ? IconComponent : /* @__PURE__ */ jsx(Component, {});
	return /* @__PURE__ */ jsx("span", {
		className: "flex h-lh w-3 shrink-0 items-center justify-center [&>svg]:size-3",
		children: icon
	});
};
/**
* Small status label for categorizing or highlighting content.
*
* @example
* ```tsx
* <Badge variant="green">Active</Badge>
* <Badge variant="success" appearance="dot">Healthy</Badge>
* ```
*/
function Badge({ variant = KUMO_BADGE_DEFAULT_VARIANTS.variant, appearance = KUMO_BADGE_DEFAULT_VARIANTS.appearance, className, icon, children }) {
	const dotColor = appearance === "dot" ? resolveVariant(KUMO_BADGE_VARIANTS.dotColor, variant, KUMO_BADGE_DEFAULT_VARIANTS.dotColor).classes : "";
	return /* @__PURE__ */ jsxs("span", {
		"data-notploy-component": "Badge",
		className: cn(badgeVariants({
			variant,
			appearance
		}), icon && "pl-1.5", className),
		children: [
			dotColor ? /* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: cn("size-1.75 shrink-0 rounded-full", dotColor)
			}) : null,
			renderIconNode(icon),
			children
		]
	});
}
//#endregion
export { KUMO_BADGE_BASE_STYLES as n, Badge as t };
