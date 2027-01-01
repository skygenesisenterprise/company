"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { n as usePortalContainer } from "./portal-provider-eveknxf26oudn7pp.js";
import { i as buttonVariants } from "./button-c7pt8xhn06prvlti.js";
import { r as Label } from "./label-gc9gjdvgtfxp3m97.js";
import { t as Field } from "./field-o30a9vtk4bn8mz6w.js";
import { n as KUMO_INPUT_VARIANTS } from "./input-otbynstx8z4nvsxl.js";
import { t as SkeletonLine } from "./skeleton-line-nwnxz88jw85yhyjx.js";
import { T as SelectRoot, _ as SelectValue, a as SelectItemText, g as SelectIcon, h as SelectPortal, l as SelectList, n as SelectGroupLabel, o as SelectItemIndicator, p as SelectPositioner, r as SelectGroup, s as SelectItem, t as SelectSeparator, u as SelectPopup, v as SelectTrigger, w as SelectLabel } from "./SelectSeparator-ok9ecdetheel16sv.js";
import { forwardRef, useId } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { CaretUpDownIcon, CheckIcon } from "@phosphor-icons/react";
KUMO_INPUT_VARIANTS.size;
const KUMO_SELECT_DEFAULT_VARIANTS = { size: "base" };
function selectVariants({ size = KUMO_SELECT_DEFAULT_VARIANTS.size } = {}) {
	return cn(buttonVariants({ size }), "bg-notploy-control disabled:bg-notploy-control/50 data-[state=open]:bg-notploy-control", "justify-between font-normal", "focus:opacity-100 focus:ring-notploy-focus/50 focus-visible:ring-inset *:in-focus:opacity-100");
}
const triggerIconStyles = {
	xs: {
		iconSize: 12,
		className: "text-notploy-subtle"
	},
	sm: {
		iconSize: 14,
		className: "text-notploy-subtle"
	},
	base: {
		iconSize: 16,
		className: "text-notploy-subtle"
	},
	lg: {
		iconSize: 18,
		className: "text-notploy-subtle"
	}
};
function isItemDescriptor(value) {
	if (value === null || value === void 0) return false;
	if (typeof value !== "object" || Array.isArray(value)) return false;
	if ("$$typeof" in value) return false;
	if (value instanceof Promise) return false;
	const candidate = value;
	return "label" in candidate && candidate.label !== void 0;
}
/**
* Normalizes items to array format for Base UI.
* Object maps are converted to array format so Base UI can properly
* handle value matching and placeholder display.
*/
function normalizeItems(items) {
	if (Array.isArray(items)) return items;
	return Object.entries(items).map(([key, entry]) => ({
		value: key,
		label: isItemDescriptor(entry) ? entry.label : entry
	}));
}
/**
* Auto-generates Select.Option elements from items prop.
* Only used when children are not explicitly provided.
* Filters out null values (typically used for placeholders).
*/
function renderOptionsFromItems(items) {
	const normalizedItems = normalizeItems(items);
	const disabledLookup = /* @__PURE__ */ new Map();
	if (!Array.isArray(items)) {
		for (const [key, entry] of Object.entries(items)) if (isItemDescriptor(entry)) disabledLookup.set(key, { disabled: entry.disabled });
	}
	return normalizedItems.filter((item) => item.value !== null).map((item, index) => {
		const key = typeof item.value === "string" ? item.value : `option-${index}`;
		const meta = typeof item.value === "string" ? disabledLookup.get(item.value) : void 0;
		return /* @__PURE__ */ jsx(Option, {
			value: item.value,
			disabled: meta?.disabled,
			children: item.label
		}, key);
	});
}
/**
* Dropdown for selecting a value from a list of options.
* Wraps Base UI Select with Kumo styling and optional Field integration.
*
* @example
* ```tsx
* <Select label="Fruit" onValueChange={setFruit}>
*   <Select.Option value="apple">Apple</Select.Option>
*   <Select.Option value="banana">Banana</Select.Option>
* </Select>
* ```
*/
function Select({ children, className, render, renderValue, label, hideLabel, placeholder, loading, size = KUMO_SELECT_DEFAULT_VARIANTS.size, labelTooltip, description, error, required, container: containerProp, side = "bottom", sideOffset = 4, align = "start", alignOffset, alignItemWithTrigger = false, anchor, arrowPadding, positionMethod, collisionAvoidance, collisionBoundary, collisionPadding, sticky, disableAnchorTracking, ...props }) {
	const labelId = useId();
	const contextContainer = usePortalContainer();
	const container = containerProp ?? contextContainer ?? void 0;
	const propLookup = props;
	const ariaLabel = propLookup["aria-label"];
	const ariaLabelledby = propLookup["aria-labelledby"];
	const fallbackLabel = typeof label === "string" ? label : placeholder;
	if (hideLabel !== void 0) console.warn("[Kumo Select]: `hideLabel` is deprecated. For hidden labels, use `aria-label` instead of `label` + `hideLabel={true}`.\n  Migration:\n  - For visible labels: <Select label=\"Country\" /> (hideLabel no longer needed)\n  - For hidden labels: <Select aria-label=\"Select a country\" /> (remove label and hideLabel)");
	const useFieldWrapper = label && hideLabel !== true;
	const triggerLabelledBy = useFieldWrapper ? void 0 : ariaLabelledby ?? (label ? labelId : void 0);
	const triggerAriaLabel = ariaLabel ?? (!triggerLabelledBy ? fallbackLabel : void 0);
	const normalizedItems = props.items ? normalizeItems(props.items) : void 0;
	const renderedChildren = children ? children : props.items ? renderOptionsFromItems(props.items) : null;
	const valueChildrenFn = renderValue ? (value) => {
		const placeholderNode = placeholder != null ? /* @__PURE__ */ jsx("span", {
			className: "text-notploy-placeholder",
			children: placeholder
		}) : null;
		if (value == null || value === "") return placeholderNode;
		const rendered = renderValue(value);
		if (rendered == null) return placeholderNode;
		return rendered;
	} : void 0;
	const { items: _items, ...baseProps } = props;
	const selectLabelNode = label ? /* @__PURE__ */ jsx(SelectLabel, {
		className: "m-0 text-base font-medium text-notploy-default select-none",
		children: /* @__PURE__ */ jsx(Label, {
			showOptional: required === false,
			tooltip: hideLabel ? void 0 : labelTooltip,
			asContent: true,
			children: label
		})
	}) : null;
	const selectTrigger = /* @__PURE__ */ jsxs(SelectTrigger, {
		"data-notploy-component": "Select",
		"data-notploy-part": "trigger",
		render,
		className: cn(selectVariants({ size }), props.disabled && "cursor-not-allowed opacity-50", error && "!ring-notploy-danger focus:ring-[1.5px] focus:ring-notploy-danger/50", className),
		"aria-label": triggerAriaLabel,
		"aria-labelledby": triggerLabelledBy,
		children: [loading ? /* @__PURE__ */ jsx(SkeletonLine, { className: "w-32" }) : /* @__PURE__ */ jsx(SelectValue, {
			placeholder,
			className: "min-w-0 truncate data-[placeholder]:text-notploy-placeholder",
			children: valueChildrenFn
		}), /* @__PURE__ */ jsx(SelectIcon, {
			className: cn("flex shrink-0 items-center", triggerIconStyles[size].className),
			children: /* @__PURE__ */ jsx(CaretUpDownIcon, {
				size: triggerIconStyles[size].iconSize,
				className: "fill-current"
			})
		})]
	});
	const selectControl = /* @__PURE__ */ jsxs(SelectRoot, {
		...baseProps,
		items: normalizedItems,
		disabled: loading || props.disabled,
		required,
		children: [
			selectLabelNode,
			selectTrigger,
			/* @__PURE__ */ jsx(SelectPortal, {
				container,
				children: /* @__PURE__ */ jsx(SelectPositioner, {
					side,
					sideOffset,
					align,
					alignOffset,
					alignItemWithTrigger,
					anchor,
					arrowPadding,
					positionMethod,
					collisionAvoidance,
					collisionBoundary,
					collisionPadding,
					sticky,
					disableAnchorTracking,
					children: /* @__PURE__ */ jsx(SelectPopup, {
						className: cn("flex flex-col", "max-h-[var(--available-height)] bg-notploy-base text-notploy-default", "rounded-lg shadow-lg ring ring-notploy-line", "max-w-(--available-width) min-w-(--anchor-width) py-1.5"),
						children: /* @__PURE__ */ jsx(SelectList, {
							className: cn("min-h-0 flex-1 scroll-pt-2 scroll-pb-2 overflow-y-auto overscroll-none"),
							children: renderedChildren
						})
					})
				})
			})
		]
	});
	if (useFieldWrapper) return /* @__PURE__ */ jsx(Field, {
		label,
		required,
		labelTooltip,
		description,
		error: error ? typeof error === "string" ? {
			message: error,
			match: true
		} : error : void 0,
		hideLabel: true,
		children: selectControl
	});
	const normalizedError = error ? typeof error === "string" ? {
		message: error,
		match: true
	} : error : void 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-2",
		children: [
			label && /* @__PURE__ */ jsx("span", {
				id: labelId,
				className: "sr-only",
				children: label
			}),
			selectControl,
			normalizedError ? /* @__PURE__ */ jsx("span", {
				className: "text-sm text-notploy-danger",
				children: normalizedError.message
			}) : description && /* @__PURE__ */ jsx("span", {
				className: "text-sm leading-snug text-notploy-subtle",
				children: description
			})
		]
	});
}
function Option({ children, value, disabled, className }) {
	return /* @__PURE__ */ jsxs(SelectItem, {
		"data-notploy-component": "Select",
		"data-notploy-part": "option",
		value,
		disabled,
		className: cn("group mx-1.5 flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-base outline-none focus-visible:outline-hidden", "focus-visible:z-50 focus-visible:ring-2 focus-visible:ring-notploy-brand focus-visible:ring-inset", "data-highlighted:bg-notploy-tint", "data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50", className),
		children: [/* @__PURE__ */ jsx(SelectItemText, { children }), /* @__PURE__ */ jsx(SelectItemIndicator, { children: /* @__PURE__ */ jsx(CheckIcon, {}) })]
	});
}
/**
* Groups related options together with an accessible `role="group"`.
* Use with `Select.GroupLabel` to provide a visible heading for the group.
*
* @example
* ```tsx
* <Select.Group>
*   <Select.GroupLabel>Fruits</Select.GroupLabel>
*   <Select.Option value="apple">Apple</Select.Option>
* </Select.Group>
* ```
*/
const Group = forwardRef(({ children, className }, ref) => /* @__PURE__ */ jsx(SelectGroup, {
	ref,
	className: cn(className),
	children
}));
Group.displayName = "Select.Group";
/**
* A visible heading for a `Select.Group`.
* Automatically associated with its parent group for accessibility.
*
* @example
* ```tsx
* <Select.Group>
*   <Select.GroupLabel>Available</Select.GroupLabel>
*   <Select.Option value="a">Option A</Select.Option>
* </Select.Group>
* ```
*/
const GroupLabel = forwardRef(({ children, className }, ref) => /* @__PURE__ */ jsx(SelectGroupLabel, {
	ref,
	className: cn("px-3.5 py-1.5 text-sm font-semibold text-notploy-subtle", className),
	children
}));
GroupLabel.displayName = "Select.GroupLabel";
/**
* A visual divider between option groups.
*
* @example
* ```tsx
* <Select.Option value="a">Option A</Select.Option>
* <Select.Separator />
* <Select.Option value="b">Option B</Select.Option>
* ```
*/
const Separator = forwardRef(({ className }, ref) => /* @__PURE__ */ jsx(SelectSeparator, {
	ref,
	className: cn("my-1 h-px bg-notploy-hairline", className)
}));
Separator.displayName = "Select.Separator";
Select.Option = Option;
Select.Group = Group;
Select.GroupLabel = GroupLabel;
Select.Separator = Separator;
Select.Option.displayName = "Select.Option";
//#endregion
export { Select as t };
