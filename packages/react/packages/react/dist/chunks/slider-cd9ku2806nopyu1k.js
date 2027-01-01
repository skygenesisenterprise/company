"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { a as SliderControl, c as SliderRoot, i as SliderTrack, n as SliderThumb, o as SliderValue, s as SliderLabel, t as SliderIndicator } from "./SliderIndicator-ie8yeg4ygwzj8k4g.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/slider/slider.tsx
/** Slider size definitions mapping sizes to their track heights. */
const KUMO_SLIDER_VARIANTS = { size: {
	sm: {
		classes: "h-6 rounded-md",
		description: "Compact slider for dense layouts"
	},
	base: {
		classes: "h-8 rounded-lg",
		description: "Default slider size"
	}
} };
const KUMO_SLIDER_DEFAULT_VARIANTS = { size: "base" };
function sliderVariants({ size = KUMO_SLIDER_DEFAULT_VARIANTS.size } = {}) {
	return cn("bg-company-recessed p-[3px] ring ring-company-line", KUMO_SLIDER_VARIANTS.size[size].classes);
}
function countThumbs(value) {
	return Array.isArray(value) ? value.length : 1;
}
/**
* Lets people pick a number, or a range between two numbers, by dragging a
* thumb along a track. Pass an array to `value` or `defaultValue` for a range.
*
* @example
* ```tsx
* <Slider label="Volume" defaultValue={40} />
* ```
*/
function Slider({ label, size = KUMO_SLIDER_DEFAULT_VARIANTS.size, getAriaLabel, thumbAlignment = "edge", className, min = 0, max = 100, format, locale, value, defaultValue, ...props }) {
	const thumbCount = countThumbs(value ?? defaultValue);
	const isRange = thumbCount > 1;
	const formatter = new Intl.NumberFormat(locale, format);
	const textSize = size === "sm" ? "text-xs" : "text-sm";
	const innerRadius = size === "sm" ? "rounded" : "rounded-md";
	return /* @__PURE__ */ jsxs(SliderRoot, {
		...props,
		value,
		defaultValue,
		min,
		max,
		format,
		locale,
		thumbAlignment,
		orientation: "horizontal",
		className: cn("flex w-full flex-col gap-2 data-disabled:opacity-50", className),
		children: [
			label ? /* @__PURE__ */ jsx(SliderLabel, {
				className: cn("font-medium text-company-default", textSize),
				children: label
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: sliderVariants({ size }),
				children: /* @__PURE__ */ jsx(SliderControl, {
					className: "h-full",
					children: /* @__PURE__ */ jsxs(SliderTrack, {
						className: "relative h-full",
						children: [/* @__PURE__ */ jsx(SliderIndicator, { className: cn("box-content! bg-company-overlay pr-2 shadow-sm ring ring-company-line", isRange && "-ml-2 pl-2", innerRadius) }), Array.from({ length: thumbCount }, (_, index) => /* @__PURE__ */ jsxs(SliderThumb, {
							index: isRange ? index : void 0,
							getAriaLabel,
							className: cn("group h-full w-4 cursor-grab outline-none has-focus-visible:ring-2 has-focus-visible:ring-company-focus has-focus-visible:outline-hidden data-disabled:cursor-not-allowed data-dragging:cursor-grabbing", innerRadius),
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": true,
								className: "absolute top-1/2 left-1/2 h-1/2 w-0.5 -translate-1/2 rounded-full bg-company-contrast/25"
							}), /* @__PURE__ */ jsx("span", {
								"aria-hidden": true,
								className: cn("absolute top-full left-1/2 mt-[11px] -translate-x-1/2 rounded bg-company-contrast px-1.5 font-medium whitespace-nowrap text-company-inverse tabular-nums group-data-disabled:bg-company-fill group-data-disabled:text-company-default", textSize),
								children: /* @__PURE__ */ jsx(SliderValue, { children: (formattedValues) => formattedValues[index] })
							})]
						}, index))]
					})
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				"aria-hidden": true,
				className: cn("flex justify-between text-company-subtle tabular-nums", textSize),
				children: [/* @__PURE__ */ jsx("span", { children: formatter.format(min) }), /* @__PURE__ */ jsx("span", { children: formatter.format(max) })]
			})
		]
	});
}
Slider.displayName = "Slider";
//#endregion
export { sliderVariants as i, KUMO_SLIDER_VARIANTS as n, Slider as r, KUMO_SLIDER_DEFAULT_VARIANTS as t };
