"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { n as FieldsetRoot, t as FieldsetLegend } from "./FieldsetLegend-d1qrkp5hij5e779m.js";
import { t as Field } from "./field-o30a9vtk4bn8mz6w.js";
import { t as SwitchRoot } from "./SwitchRoot-esddwhmkd19hzbhz.js";
import { createContext, forwardRef, useContext } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/switch/switch.tsx
/** Switch size and variant definitions mapping names to their Tailwind classes. */
const KUMO_SWITCH_VARIANTS = {
	size: {
		sm: {
			classes: "h-5.5 w-8.5",
			description: "Small switch for compact UIs"
		},
		base: {
			classes: "h-6.5 w-10.5",
			description: "Default switch size"
		},
		lg: {
			classes: "h-7.5 w-12.5",
			description: "Large switch for prominent toggles"
		}
	},
	variant: {
		default: {
			classes: "",
			description: "Default switch with squircle shape and brand blue color"
		},
		neutral: {
			classes: "",
			description: "Monochrome switch with squircle shape for subtle toggles"
		}
	}
};
const KUMO_SWITCH_DEFAULT_VARIANTS = {
	size: "base",
	variant: "default"
};
const SwitchGroupContext = createContext({ controlFirst: true });
const SwitchBase = forwardRef(({ className, checked, disabled, size = "base", variant = "default", label, labelTooltip, required, controlFirst = true, onCheckedChange, transitioning, id, ...props }, ref) => {
	const ariaLabelFallback = typeof label === "string" ? label : "Switch";
	const switchControl = /* @__PURE__ */ jsx(SwitchRoot, {
		ref,
		id,
		checked,
		disabled,
		onCheckedChange,
		nativeButton: true,
		render: (rootProps, state) => {
			const { ref: rootRef, className: baseClassName, role: baseRole, "aria-checked": _ariaChecked, "aria-pressed": _ariaPressed, ...restRootProps } = rootProps;
			const isNeutral = variant === "neutral";
			const squircleRadius = "rounded-[5px] supports-[corner-shape:squircle]:rounded-[10px] [corner-shape:squircle]";
			const s = {
				sm: {
					track: "h-4 w-8",
					thumb: "w-4",
					slide: "left-4"
				},
				base: {
					track: "h-4.5 w-9",
					thumb: "w-4.5",
					slide: "left-4.5"
				},
				lg: {
					track: "h-5 w-10",
					thumb: "w-5",
					slide: "left-5"
				}
			}[size];
			const trackColors = isNeutral ? state.checked ? "bg-notploy-contrast dark:bg-notploy-fill ring-notploy-line" : "bg-notploy-fill dark:bg-notploy-base ring-notploy-hairline" : state.checked ? "bg-notploy-brand ring-notploy-brand" : "bg-notploy-fill dark:bg-notploy-base ring-notploy-line";
			const thumbColors = isNeutral ? state.checked ? "bg-[var(--color-notploy-white,#fff)]" : "bg-notploy-recessed" : state.checked ? "bg-[var(--color-notploy-white,#fff)]" : "bg-notploy-recessed";
			const trackClassName = cn("relative inline-flex cursor-pointer items-center border-none p-0 ring", "focus:outline-hidden focus-visible:ring-2 focus-visible:ring-notploy-brand", "transition-colors duration-150 ease-out motion-reduce:transition-none", "disabled:cursor-not-allowed disabled:opacity-50", s.track, squircleRadius, trackColors, className, baseClassName);
			const thumbClassName = cn("absolute top-0 bottom-0 shadow-[0_0_1px_0.5px_var(--color-notploy-shadow-edge),0_1px_2px_var(--color-notploy-shadow-drop)]", s.thumb, squircleRadius, thumbColors, "transition-all duration-150 ease-out motion-reduce:transition-none", state.checked ? s.slide : "left-0");
			const role = props.role ?? baseRole ?? "switch";
			const checkedA11yProps = role === "switch" ? { "aria-checked": state.checked } : { "aria-pressed": state.checked };
			return /* @__PURE__ */ jsx("button", {
				...restRootProps,
				...props,
				ref: rootRef,
				"data-notploy-component": "Switch",
				type: "button",
				role,
				...checkedA11yProps,
				"aria-busy": transitioning || void 0,
				"aria-label": props["aria-label"] ?? ariaLabelFallback,
				className: trackClassName,
				children: /* @__PURE__ */ jsx("div", { className: thumbClassName })
			});
		}
	});
	if (!label) return switchControl;
	return /* @__PURE__ */ jsx(Field, {
		label,
		required,
		labelTooltip,
		controlFirst,
		children: switchControl
	});
});
SwitchBase.displayName = "Switch";
const SwitchItem = forwardRef(({ className, checked, disabled, size = "base", variant = "default", label, onCheckedChange, transitioning }, ref) => {
	const { controlFirst } = useContext(SwitchGroupContext);
	return /* @__PURE__ */ jsxs("label", {
		"data-notploy-component": "Switch",
		"data-notploy-part": "item-label",
		className: cn("relative m-0 inline-flex items-center gap-2", !controlFirst && "flex-row-reverse justify-end", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", className),
		children: [/* @__PURE__ */ jsx(SwitchRoot, {
			ref,
			checked,
			disabled,
			onCheckedChange,
			nativeButton: true,
			render: (rootProps, state) => {
				const { ref: rootRef, className: baseClassName, role: baseRole, "aria-checked": _ariaChecked, "aria-pressed": _ariaPressed, ...restRootProps } = rootProps;
				const isNeutral = variant === "neutral";
				const squircleRadius = "rounded-[5px] supports-[corner-shape:squircle]:rounded-[10px] [corner-shape:squircle]";
				const s = {
					sm: {
						track: "h-4 w-8",
						thumb: "w-4",
						slide: "left-4"
					},
					base: {
						track: "h-4.5 w-9",
						thumb: "w-4.5",
						slide: "left-4.5"
					},
					lg: {
						track: "h-5 w-10",
						thumb: "w-5",
						slide: "left-5"
					}
				}[size];
				const trackColors = isNeutral ? state.checked ? "bg-neutral-500 dark:bg-notploy-base ring-neutral-600 dark:ring-neutral-700" : "bg-neutral-150 dark:bg-notploy-base ring-notploy-hairline" : state.checked ? "bg-blue-500 dark:bg-blue-600 ring-blue-600 dark:ring-blue-500" : "bg-neutral-200 dark:bg-neutral-700 ring-neutral-300 dark:ring-neutral-600";
				const thumbColors = isNeutral ? state.checked ? "bg-notploy-base dark:bg-neutral-400" : "bg-notploy-base dark:bg-neutral-850" : state.checked ? "bg-notploy-base dark:bg-blue-300" : "bg-notploy-base dark:bg-neutral-850";
				const trackClassName = cn("relative inline-flex cursor-pointer items-center border-none p-0 ring", "focus:ring-notploy-focus/50 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-notploy-brand", "transition-colors duration-150 ease-out motion-reduce:transition-none", "disabled:cursor-not-allowed disabled:opacity-50", s.track, squircleRadius, trackColors, baseClassName);
				const thumbClassName = cn("absolute top-0 bottom-0 shadow-[0_0_1px_0.5px_var(--color-notploy-shadow-edge),0_1px_2px_var(--color-notploy-shadow-drop)]", s.thumb, squircleRadius, thumbColors, "transition-all duration-150 ease-out motion-reduce:transition-none", state.checked ? s.slide : "left-0");
				const role = baseRole ?? "switch";
				const checkedA11yProps = role === "switch" ? { "aria-checked": state.checked } : { "aria-pressed": state.checked };
				return /* @__PURE__ */ jsx("button", {
					...restRootProps,
					ref: rootRef,
					"data-notploy-component": "Switch",
					"data-notploy-part": "item",
					type: "button",
					role,
					...checkedA11yProps,
					"aria-busy": transitioning || void 0,
					className: trackClassName,
					children: /* @__PURE__ */ jsx("div", { className: thumbClassName })
				});
			}
		}), /* @__PURE__ */ jsx("span", {
			className: "text-base font-medium text-notploy-default",
			children: label
		})]
	});
});
SwitchItem.displayName = "Switch.Item";
function SwitchLegend({ children, className }) {
	return /* @__PURE__ */ jsx(FieldsetLegend, {
		className: cn("text-base font-medium text-notploy-default", className),
		children
	});
}
SwitchLegend.displayName = "Switch.Legend";
function SwitchGroup({ legend, children, error, description, disabled, controlFirst = true, className }) {
	return /* @__PURE__ */ jsx(SwitchGroupContext.Provider, {
		value: { controlFirst },
		children: /* @__PURE__ */ jsxs(FieldsetRoot, {
			className: cn("flex flex-col gap-4", className),
			disabled,
			children: [
				legend && /* @__PURE__ */ jsx(FieldsetLegend, {
					className: "text-base font-medium text-notploy-default",
					children: legend
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-col gap-2",
					children
				}),
				error && /* @__PURE__ */ jsx("p", {
					className: "text-sm text-notploy-danger",
					children: error
				}),
				description && /* @__PURE__ */ jsx("p", {
					className: "text-sm leading-snug text-pretty text-notploy-subtle",
					children: description
				})
			]
		})
	});
}
const Switch = Object.assign(SwitchBase, {
	Item: SwitchItem,
	Group: SwitchGroup,
	Legend: SwitchLegend
});
Switch.displayName = "Switch";
//#endregion
export { KUMO_SWITCH_VARIANTS as n, Switch as r, KUMO_SWITCH_DEFAULT_VARIANTS as t };
