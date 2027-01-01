"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { t as resolveVariant } from "./resolve-variant-l6x5ksfrjtu4m66l.js";
import { t as unwrapLazyElement } from "./unwrap-lazy-element-hzbdkmujhd7iksau.js";
import { n as useLinkComponent } from "./link-provider-kbwllpbo24fvgioj.js";
import { t as Loader } from "./loader-kv5nk8j8tsuesxqo.js";
import { t as Tooltip } from "./tooltip-bd8v7p00jhsh674c.js";
import React from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { ArrowsClockwise } from "@phosphor-icons/react";
//#region src/components/button/button.tsx
/** Button variant definitions mapping shape, size, and variant names to their Tailwind classes. */
const KUMO_BUTTON_VARIANTS = {
	shape: {
		base: {
			classes: "",
			description: "Default rectangular button shape"
		},
		square: {
			classes: "items-center justify-center p-0",
			description: "Square button for icon-only actions"
		},
		circle: {
			classes: "items-center justify-center p-0 rounded-full",
			description: "Circular button for icon-only actions"
		}
	},
	size: {
		xs: {
			classes: "h-5 gap-1 rounded-sm px-1.5 text-xs",
			description: "Extra small button for compact UIs"
		},
		sm: {
			classes: "h-6.5 gap-1 rounded-md px-2 text-xs",
			description: "Small button for secondary actions"
		},
		base: {
			classes: "h-9 gap-1.5 rounded-lg px-3 text-base",
			description: "Default button size"
		},
		lg: {
			classes: "h-10 gap-2 rounded-lg px-4 text-base",
			description: "Large button for primary CTAs"
		}
	},
	compactSize: {
		xs: { classes: "size-3.5" },
		sm: { classes: "size-6.5" },
		base: { classes: "size-9" },
		lg: { classes: "size-10" }
	},
	variant: {
		primary: {
			classes: "relative overflow-hidden bg-(--notploy-button-emphasis-bg) !text-white ring ring-(--notploy-button-emphasis-ring) focus:ring-(--notploy-button-emphasis-ring) focus-visible:ring-(--notploy-button-emphasis-ring) active:ring-(--notploy-button-emphasis-ring) disabled:opacity-50",
			description: "High-emphasis button for primary actions"
		},
		secondary: {
			classes: "bg-notploy-base !text-notploy-default ring not-disabled:hover:bg-notploy-tint disabled:bg-notploy-base/50 disabled:!text-notploy-default/70 ring-notploy-line data-[state=open]:bg-notploy-base",
			description: "Default button style for most actions"
		},
		ghost: {
			classes: "text-notploy-default hover:bg-notploy-tint shadow-none bg-inherit",
			description: "Minimal button with no background"
		},
		destructive: {
			classes: "relative overflow-hidden bg-(--notploy-button-emphasis-bg) !text-white ring ring-(--notploy-button-emphasis-ring) focus:ring-(--notploy-button-emphasis-ring) focus-visible:ring-(--notploy-button-emphasis-ring) active:ring-(--notploy-button-emphasis-ring) disabled:opacity-50",
			description: "Danger button for destructive actions like delete"
		},
		"secondary-destructive": {
			classes: "bg-notploy-base !text-notploy-danger ring not-disabled:hover:!text-notploy-danger not-disabled:hover:ring-notploy-danger/30 disabled:bg-notploy-base/50 disabled:!text-notploy-danger/70 ring-notploy-line data-[state=open]:bg-notploy-base",
			description: "Secondary button with destructive text for less prominent dangerous actions"
		},
		outline: {
			classes: "bg-transparent text-notploy-default ring ring-notploy-line transition-colors not-disabled:hover:text-notploy-strong not-disabled:hover:ring-notploy-focus/25",
			description: "Bordered button with transparent background"
		}
	}
};
const KUMO_BUTTON_DEFAULT_VARIANTS = {
	shape: "base",
	size: "base",
	variant: "secondary"
};
function buttonVariants({ variant = KUMO_BUTTON_DEFAULT_VARIANTS.variant, size = KUMO_BUTTON_DEFAULT_VARIANTS.size, shape = KUMO_BUTTON_DEFAULT_VARIANTS.shape } = {}) {
	const isCompactShape = shape === "square" || shape === "circle";
	return cn("group flex w-max shrink-0 items-center font-medium select-none", "border-0 shadow-xs", "focus:ring-notploy-focus/50 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-notploy-brand", "cursor-pointer", "disabled:cursor-not-allowed disabled:text-notploy-subtle", resolveVariant(KUMO_BUTTON_VARIANTS.size, size, KUMO_BUTTON_DEFAULT_VARIANTS.size).classes, resolveVariant(KUMO_BUTTON_VARIANTS.shape, shape, KUMO_BUTTON_DEFAULT_VARIANTS.shape).classes, isCompactShape && resolveVariant(KUMO_BUTTON_VARIANTS.compactSize, size, KUMO_BUTTON_DEFAULT_VARIANTS.size).classes, resolveVariant(KUMO_BUTTON_VARIANTS.variant, variant, KUMO_BUTTON_DEFAULT_VARIANTS.variant).classes);
}
const TEXT_LIFT_CLASSES = {
	xs: "pb-px [--notploy-button-text-lift:0.5px]",
	sm: "pb-px [--notploy-button-text-lift:0.5px]",
	base: "pb-0.5 [--notploy-button-text-lift:1px]",
	lg: "pb-0.5 [--notploy-button-text-lift:1px]"
};
const ICON_LEADING_PADDING = {
	xs: "pl-1",
	sm: "pl-1.5",
	base: "pl-2.5",
	lg: "pl-3.5"
};
const ICON_CENTER_CLASSES = "[&>svg:first-child]:translate-y-(--notploy-button-text-lift) [&>span.relative>svg:first-child]:translate-y-(--notploy-button-text-lift)";
const getTextClasses = (shape, size, iconNode, children) => {
	const hasText = React.Children.toArray(children).some((child) => child !== "");
	if (shape !== "base" || !hasText) return void 0;
	return cn(TEXT_LIFT_CLASSES[size], iconNode != null && [ICON_LEADING_PADDING[size], ICON_CENTER_CLASSES]);
};
const renderIconNode = (iconProp) => {
	const IconComponent = unwrapLazyElement(iconProp);
	if (!IconComponent) return null;
	if (React.isValidElement(IconComponent)) return IconComponent;
	return /* @__PURE__ */ jsx(IconComponent, {});
};
const getEmphasisToken = (variant) => {
	if (variant === "primary") return "var(--color-notploy-brand)";
	if (variant === "destructive") return "var(--color-notploy-danger)";
};
const getEmphasisStyle = (variant) => {
	const token = getEmphasisToken(variant);
	if (!token) return void 0;
	return {
		"--notploy-button-emphasis-ring": `color-mix(in oklch, ${token}, black 10%)`,
		"--notploy-button-emphasis-bg": `color-mix(in oklch, ${token}, white 30%)`,
		"--notploy-button-emphasis-gradient-start": `color-mix(in oklch, ${token}, white 15%)`,
		"--notploy-button-emphasis-gradient-end": token
	};
};
const ANCHOR_ONLY_PROPS = /* @__PURE__ */ new Set([
	"href",
	"target",
	"rel",
	"download",
	"hrefLang",
	"media",
	"ping",
	"referrerPolicy",
	"linksExternal"
]);
const toDisabledButtonProps = (props) => {
	const result = { ...props };
	for (const key of Object.keys(result)) if (key.startsWith("on") || ANCHOR_ONLY_PROPS.has(key)) delete result[key];
	return result;
};
const renderButtonContent = (variant, iconNode, children) => {
	const childNode = children != null ? /* @__PURE__ */ jsx("span", {
		className: "contents",
		children
	}) : null;
	if (!getEmphasisToken(variant)) return /* @__PURE__ */ jsxs(Fragment$1, { children: [iconNode, childNode] });
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
		"aria-hidden": "true",
		className: "absolute inset-0 rounded-[inherit] bg-linear-to-b from-(--notploy-button-emphasis-gradient-start) to-(--notploy-button-emphasis-gradient-end) shadow-[inset_0_1px_0_0_var(--notploy-button-emphasis-bg)] group-hover:from-(--notploy-button-emphasis-bg)"
	}), /* @__PURE__ */ jsxs("span", {
		className: "relative flex items-center gap-1.5",
		children: [iconNode, childNode]
	})] });
};
const getTitleLabel = (title) => {
	if (typeof title === "string") return title;
	if (typeof title === "number") return String(title);
};
/**
* Primary action trigger. Supports multiple variants, sizes, shapes, icons, and loading state.
*
* @example
* ```tsx
* <Button variant="primary">Save</Button>
* <Button variant="secondary" icon={PlusIcon}>Create Worker</Button>
* ```
*/
const Button = React.forwardRef(({ children, className, disabled, loading, shape = "base", size = "base", variant = "secondary", icon: IconComponent, style, title, ...props }, ref) => {
	const { type, ...restProps } = props;
	const emphasisStyle = getEmphasisStyle(variant);
	const titleLabel = getTitleLabel(title);
	const buttonProps = {
		...restProps,
		...!React.Children.count(children) && !restProps["aria-label"] && !restProps["aria-labelledby"] && titleLabel && { "aria-label": titleLabel }
	};
	const iconNode = loading ? /* @__PURE__ */ jsx(Loader, { size: size === "lg" ? 16 : 14 }) : renderIconNode(IconComponent);
	const button = /* @__PURE__ */ jsx("button", {
		ref,
		"data-notploy-component": "Button",
		className: cn(buttonVariants({
			variant,
			size,
			shape
		}), getTextClasses(shape, size, iconNode, children), disabled && "cursor-not-allowed opacity-50", className),
		disabled: loading || disabled,
		style: emphasisStyle ? {
			...emphasisStyle,
			...style
		} : style,
		type: type ?? "button",
		...buttonProps,
		children: renderButtonContent(variant, iconNode, children)
	});
	if (title && (disabled || loading)) return /* @__PURE__ */ jsx(Tooltip, {
		content: title,
		render: /* @__PURE__ */ jsx("span", { className: "inline-flex" }),
		children: button
	});
	if (title) return /* @__PURE__ */ jsx(Tooltip, {
		content: title,
		render: button
	});
	return button;
});
Button.displayName = "Button";
/**
* Square button with a rotating arrows icon, used to trigger data refresh actions.
*
* @example
* ```tsx
* <RefreshButton loading={isRefreshing} onClick={refresh} />
* ```
*/
const RefreshButton = ({ "aria-label": ariaLabel = "Refresh", loading, ...props }) => /* @__PURE__ */ jsx(Button, {
	shape: "square",
	"aria-label": ariaLabel,
	...props,
	children: /* @__PURE__ */ jsx(ArrowsClockwise, { className: cn({
		"notploy-animate-refresh": loading,
		"size-4.5": props.size === "base" || !props.size,
		"size-4": props.size === "sm",
		"size-5": props.size === "lg"
	}) })
});
/**
* Anchor element styled as a button. Integrates with `LinkProvider` for framework routing.
*
* @example
* ```tsx
* <LinkButton href="/settings" variant="ghost">Settings</LinkButton>
* ```
*/
const LinkButton = React.forwardRef(({ children, className, disabled = false, external, href, shape = "base", size = "base", variant = "ghost", icon: IconComponent, style, title, ...props }, ref) => {
	const LinkComponent = useLinkComponent();
	const emphasisStyle = getEmphasisStyle(variant);
	const externalProps = external ? {
		target: "_blank",
		rel: "noopener noreferrer"
	} : {};
	if (disabled) return /* @__PURE__ */ jsx(Button, {
		...toDisabledButtonProps(props),
		className: cn("select-text", className),
		"data-notploy-component": "LinkButton",
		disabled: true,
		icon: IconComponent,
		shape,
		size,
		style,
		title,
		variant,
		children
	});
	const iconNode = renderIconNode(IconComponent);
	const link = /* @__PURE__ */ jsx(LinkComponent, {
		ref,
		"data-notploy-component": "LinkButton",
		className: cn(buttonVariants({
			variant,
			size,
			shape
		}), getTextClasses(shape, size, iconNode, children), "flex items-center no-underline! select-text", className),
		href,
		style: emphasisStyle ? {
			...emphasisStyle,
			...style
		} : style,
		to: typeof href === "string" ? href : void 0,
		...externalProps,
		...props,
		children: renderButtonContent(variant, iconNode, children)
	});
	if (title) return /* @__PURE__ */ jsx(Tooltip, {
		content: title,
		render: link
	});
	return link;
});
LinkButton.displayName = "LinkButton";
//#endregion
export { buttonVariants as i, LinkButton as n, RefreshButton as r, Button as t };
