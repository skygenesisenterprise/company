"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { r as Label } from "./label-h9auqmihcerox1q5.js";
import { n as FieldsetRoot, t as FieldsetLegend } from "./FieldsetLegend-d1qrkp5hij5e779m.js";
import { n as FieldRoot, t as FieldLabel } from "./FieldLabel-abh3iwx9b1onaft8.js";
import { t as CheckboxGroup$1 } from "./CheckboxGroup-migejxiar2h77o8l.js";
import { n as CheckboxRoot, t as CheckboxIndicator } from "./CheckboxIndicator-nh6r8qect1huogys.js";
import { createContext, forwardRef, useContext } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
//#region src/components/checkbox/checkbox.tsx
/** Checkbox variant definitions mapping variant names to their Tailwind classes. */
const KUMO_CHECKBOX_VARIANTS = {
	variant: {
		default: {
			classes: "[&:focus-within>span]:ring-company-focus [&:hover>span]:ring-company-hairline",
			description: "Default checkbox appearance"
		},
		error: {
			classes: "[&>span]:ring-company-danger",
			description: "Error state for validation failures"
		}
	},
	appearance: {
		default: {
			classes: "",
			description: "Standard inline checkbox item"
		},
		card: {
			classes: "rounded-lg border border-company-hairline bg-company-base p-3 hover:not-has-[[data-checked]]:bg-company-elevated has-[[data-checked]]:border-company-interact has-[[data-checked]]:bg-company-tint",
			description: "Choice card appearance with border, padding, and highlighted selection state"
		}
	}
};
const KUMO_CHECKBOX_DEFAULT_VARIANTS = {
	variant: "default",
	appearance: "default"
};
const CheckboxGroupContext = createContext({
	controlFirst: void 0,
	appearance: "default",
	orientation: null
});
const CheckboxBase = forwardRef(({ className, checked, indeterminate, disabled, variant = "default", label, labelTooltip, controlFirst = true, onCheckedChange, required, name, ...props }, ref) => {
	{
		const hasLabel = Boolean(label);
		const hasAriaLabel = Boolean(props["aria-label"]);
		const hasAriaLabelledBy = Boolean(props["aria-labelledby"]);
		if (!hasLabel && !hasAriaLabel && !hasAriaLabelledBy) console.warn("[Kumo Checkbox]: Checkbox must have an accessible name. Provide either:\n  - label prop: <Checkbox label='Accept terms' />\n  - aria-label: <Checkbox aria-label='Select item' />\n  - aria-labelledby for custom label association\n  Note: When used inside Checkbox.Group, label is optional");
	}
	const checkboxControl = /* @__PURE__ */ jsx(CheckboxRoot, {
		ref,
		"data-company-component": "Checkbox",
		name,
		checked,
		indeterminate,
		disabled,
		onCheckedChange,
		className: cn("relative flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-0 bg-company-base ring after:absolute after:-inset-x-3 after:-inset-y-2 focus:outline-hidden", label && "mt-0.5", variant === "error" ? "ring-company-danger" : "ring-company-hairline", !disabled && "hover:ring-company-hairline focus:ring-2 focus:ring-company-focus focus-visible:ring-2 focus-visible:ring-company-brand", "data-[checked]:bg-company-contrast data-[checked]:ring-company-contrast data-[indeterminate]:bg-company-contrast data-[indeterminate]:ring-company-contrast", disabled && "cursor-not-allowed opacity-50", className),
		...props,
		children: /* @__PURE__ */ jsx(CheckboxIndicator, {
			keepMounted: true,
			className: "flex items-center justify-center text-company-inverse data-[unchecked]:invisible",
			render: (renderProps, state) => /* @__PURE__ */ jsx("span", {
				...renderProps,
				children: state.indeterminate ? /* @__PURE__ */ jsx(MinusIcon, {
					weight: "bold",
					size: 12
				}) : /* @__PURE__ */ jsx(CheckIcon, {
					weight: "bold",
					size: 12
				})
			})
		})
	});
	if (!label) return checkboxControl;
	return /* @__PURE__ */ jsx(FieldRoot, {
		className: "inline-flex",
		children: /* @__PURE__ */ jsxs(FieldLabel, {
			className: cn("!m-0 inline-flex !min-h-0 items-start gap-2 !text-base", controlFirst ? "flex-row" : "flex-row-reverse justify-end", disabled ? "cursor-not-allowed" : "cursor-pointer"),
			children: [checkboxControl, /* @__PURE__ */ jsx(Label, {
				showOptional: required === false,
				tooltip: labelTooltip,
				asContent: true,
				children: label
			})]
		})
	});
});
CheckboxBase.displayName = "Checkbox";
const CheckboxItem = forwardRef(({ className, checked, indeterminate, disabled, variant = "default", appearance: appearanceProp, label, description, value, onCheckedChange, name }, ref) => {
	const { controlFirst: groupControlFirst, appearance: groupAppearance, orientation } = useContext(CheckboxGroupContext);
	const isCard = (appearanceProp ?? groupAppearance) === "card";
	const controlFirst = groupControlFirst ?? !isCard;
	const isJoined = isCard && groupAppearance === "card" && orientation !== null;
	const indicator = /* @__PURE__ */ jsx(CheckboxIndicator, {
		keepMounted: true,
		className: "flex items-center justify-center text-company-inverse data-[unchecked]:invisible",
		render: (renderProps, state) => /* @__PURE__ */ jsx("span", {
			...renderProps,
			children: state.indeterminate ? /* @__PURE__ */ jsx(MinusIcon, {
				weight: "bold",
				size: 12
			}) : /* @__PURE__ */ jsx(CheckIcon, {
				weight: "bold",
				size: 12
			})
		})
	});
	if (isCard) return /* @__PURE__ */ jsxs("label", {
		"data-company-component": "Checkbox",
		"data-company-part": "item-label",
		className: cn("group relative m-0 flex items-start gap-3 bg-company-base p-3 has-[[data-checked]]:bg-company-tint", isJoined ? cn("border-b border-company-line bg-clip-padding last:border-b-0", orientation === "horizontal" && "odd:border-r [&:last-child:nth-child(odd)]:border-r-0 [&:nth-last-child(2):nth-child(odd)]:border-b-0") : "rounded-lg border border-company-hairline has-[[data-checked]]:border-company-interact", controlFirst && "flex-row-reverse", variant === "error" && cn("has-[[data-checked]]:bg-company-base", !isJoined && "border-company-danger has-[[data-checked]]:border-company-danger"), disabled ? "cursor-not-allowed opacity-50" : cn("cursor-pointer has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:opacity-50", variant !== "error" && "hover:not-has-[[data-disabled]]:not-has-[[data-checked]]:bg-company-elevated"), className),
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-base font-medium text-company-default",
				children: label
			}), description && /* @__PURE__ */ jsx("span", {
				className: "text-sm leading-snug text-pretty text-company-subtle",
				children: description
			})]
		}), /* @__PURE__ */ jsx(CheckboxRoot, {
			ref,
			"data-company-component": "Checkbox",
			"data-company-part": "item",
			value,
			name,
			checked,
			indeterminate,
			disabled,
			onCheckedChange,
			className: cn("relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-0 bg-company-base ring focus:ring-company-focus focus:outline-hidden focus-visible:ring-2 focus-visible:ring-company-brand", variant === "error" ? "ring-company-danger" : "ring-company-line", !disabled && variant !== "error" && "group-hover:ring-company-hairline", "data-[checked]:bg-company-contrast data-[checked]:ring-company-contrast data-[indeterminate]:bg-company-contrast data-[indeterminate]:ring-company-contrast"),
			children: indicator
		})]
	});
	return /* @__PURE__ */ jsxs("label", {
		"data-company-component": "Checkbox",
		"data-company-part": "item-label",
		className: cn("relative m-0 inline-flex items-start gap-2", !controlFirst && "flex-row-reverse justify-end", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", className),
		children: [/* @__PURE__ */ jsx(CheckboxRoot, {
			ref,
			"data-company-component": "Checkbox",
			"data-company-part": "item",
			value,
			name,
			checked,
			indeterminate,
			disabled,
			onCheckedChange,
			className: cn("peer relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-0 bg-company-base ring after:absolute after:-inset-x-3 after:-inset-y-2", variant === "error" ? "ring-company-danger" : "ring-company-hairline", !disabled && "group-hover:ring-company-hairline hover:ring-company-hairline focus:ring-2 focus:ring-company-focus focus-visible:ring-2 focus-visible:ring-company-brand", "data-[checked]:bg-company-contrast data-[checked]:ring-company-contrast data-[indeterminate]:bg-company-contrast data-[indeterminate]:ring-company-contrast"),
			children: indicator
		}), /* @__PURE__ */ jsx("span", {
			className: "text-base text-company-default",
			children: label
		})]
	});
});
CheckboxItem.displayName = "Checkbox.Item";
function CheckboxLegend({ children, className }) {
	return /* @__PURE__ */ jsx(FieldsetLegend, {
		className: cn("text-base font-medium text-company-default", className),
		children
	});
}
CheckboxLegend.displayName = "Checkbox.Legend";
function CheckboxGroup({ legend, children, error, description, defaultValue, value, onValueChange, allValues, disabled, orientation = "vertical", appearance = "default", controlFirst, className }) {
	return /* @__PURE__ */ jsx(CheckboxGroupContext.Provider, {
		value: {
			controlFirst,
			appearance,
			orientation
		},
		children: /* @__PURE__ */ jsx(CheckboxGroup$1, {
			defaultValue,
			value,
			onValueChange,
			allValues,
			disabled,
			children: /* @__PURE__ */ jsxs(FieldsetRoot, {
				className: cn("flex flex-col p-0", appearance === "card" ? "gap-2" : "gap-4", className),
				children: [
					legend && /* @__PURE__ */ jsx(FieldsetLegend, {
						className: "text-base font-medium text-company-default",
						children: legend
					}),
					/* @__PURE__ */ jsx("div", {
						className: cn(orientation === "vertical" ? appearance === "card" ? "flex flex-col overflow-hidden rounded-lg ring ring-company-line" : "flex flex-col gap-2" : appearance === "card" ? "grid grid-cols-2 overflow-hidden rounded-lg bg-company-base ring ring-company-line" : "flex flex-row flex-wrap gap-2"),
						children
					}),
					error && /* @__PURE__ */ jsx("p", {
						className: "text-sm text-company-danger",
						children: error
					}),
					description && /* @__PURE__ */ jsx("p", {
						className: "text-sm leading-snug text-pretty text-company-subtle",
						children: description
					})
				]
			})
		})
	});
}
const Checkbox = Object.assign(CheckboxBase, {
	Item: CheckboxItem,
	Group: CheckboxGroup,
	Legend: CheckboxLegend
});
Checkbox.displayName = "Checkbox";
//#endregion
export { KUMO_CHECKBOX_DEFAULT_VARIANTS as n, KUMO_CHECKBOX_VARIANTS as r, Checkbox as t };
