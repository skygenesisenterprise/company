"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { t as Tooltip } from "./tooltip-bd8v7p00jhsh674c.js";
import { t as Button } from "./button-c7pt8xhn06prvlti.js";
import { n as useKumoLocale } from "./locale-provider-e3310bgo4lnffqkd.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Info } from "@phosphor-icons/react";
//#region src/components/label/label.tsx
/** Label variant definitions (currently empty, reserved for future additions). */
const KUMO_LABEL_VARIANTS = {};
const KUMO_LABEL_DEFAULT_VARIANTS = {};
function labelVariants(_props = {}) {
	return cn("m-0 text-base font-medium text-notploy-default");
}
function labelContentVariants() {
	return cn("inline-flex items-center gap-1");
}
/**
* Label component for form fields.
*
* Provides a standardized way to display labels with optional indicators:
* - Optional indicator: gray "(optional)" text when `showOptional={true}`
* - Tooltip: info icon with hover tooltip for additional context
*
* @example
* // Basic label
* <Label>Email</Label>
*
* @example
* // Optional field with indicator
* <Label showOptional>Middle Name</Label>
*
* @example
* // With tooltip
* <Label tooltip="We'll use this to send you updates">Email</Label>
*
* @example
* // With ReactNode children
* <Label>
*   <span>Custom label with <strong>bold</strong> text</span>
* </Label>
*/
function Label({ children, showOptional = false, optionalLabel, tooltip, tooltipAriaLabel, className, htmlFor, asContent = false }) {
	const { label } = useKumoLocale();
	const resolvedOptionalLabel = optionalLabel === void 0 ? label.optional : optionalLabel;
	const resolvedTooltipLabel = tooltipAriaLabel ?? label.tooltip;
	const content = /* @__PURE__ */ jsxs(Fragment, { children: [
		children,
		showOptional && /* @__PURE__ */ jsx("span", {
			className: "font-normal text-notploy-subtle",
			children: resolvedOptionalLabel
		}),
		tooltip && /* @__PURE__ */ jsx(Tooltip, {
			content: tooltip,
			render: /* @__PURE__ */ jsx(Button, {
				variant: "ghost",
				size: "xs",
				shape: "square",
				"aria-label": resolvedTooltipLabel,
				children: /* @__PURE__ */ jsx(Info, { className: "size-4" })
			})
		})
	] });
	if (asContent) return /* @__PURE__ */ jsx("span", {
		className: cn(labelContentVariants(), className),
		children: content
	});
	return /* @__PURE__ */ jsx("label", {
		htmlFor,
		className: cn(labelVariants(), labelContentVariants(), className),
		children: content
	});
}
Label.displayName = "Label";
//#endregion
export { labelVariants as a, labelContentVariants as i, KUMO_LABEL_VARIANTS as n, Label as r, KUMO_LABEL_DEFAULT_VARIANTS as t };
