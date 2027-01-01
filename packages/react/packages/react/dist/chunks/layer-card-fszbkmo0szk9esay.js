"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { i as mergeProps } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as useRender } from "./useRender-c9dr9g1sv9axvw8b.js";
import { Children, Fragment, forwardRef, isValidElement } from "react";
import { jsx } from "react/jsx-runtime";
//#region src/components/layer-card/layer-card.tsx
const LAYER_CARD_SURFACE_CLASSES = "overflow-hidden rounded-lg bg-company-base shadow-xs ring ring-company-line";
const LAYER_CARD_LAYERED_ROOT_CLASSES = "flex w-full flex-col overflow-hidden rounded-lg bg-company-elevated text-base ring ring-company-hairline";
const LAYER_CARD_SECONDARY_CLASSES = "-my-2 flex items-center gap-2 bg-company-elevated p-4 text-base font-medium text-company-subtle";
const LAYER_CARD_PRIMARY_CLASSES = "relative flex flex-col gap-2 overflow-hidden rounded-lg bg-company-base p-4 pr-3 text-inherit no-underline ring ring-company-fill";
function layerCardVariants(_props = {}) {
	return cn(LAYER_CARD_SURFACE_CLASSES);
}
function hasLayerCardSections(children) {
	return Children.toArray(children).some((child) => {
		if (!isValidElement(child)) return false;
		if (child.type === LayerCardPrimary || child.type === LayerCardSecondary) return true;
		if (child.type === Fragment) return hasLayerCardSections(child.props.children);
		return false;
	});
}
/**
* Card container for both simple surfaces and layered layouts.
*
* Render children directly for a single-surface card, or use
* `LayerCard.Secondary` and `LayerCard.Primary` for the layered card treatment.
*
* @example
* ```tsx
* <LayerCard className="rounded-lg p-4">Card content</LayerCard>
* ```
*
* @example
* ```tsx
* <LayerCard>
*   <LayerCard.Secondary>Getting Started</LayerCard.Secondary>
*   <LayerCard.Primary>Quick start guide</LayerCard.Primary>
* </LayerCard>
* ```
*/
const LayerCardRoot = forwardRef(function LayerCard({ children, className, render, ...props }, ref) {
	const hasStructuredLayers = hasLayerCardSections(children);
	const defaultProps = { className: cn(hasStructuredLayers ? LAYER_CARD_LAYERED_ROOT_CLASSES : layerCardVariants(), className) };
	return useRender({
		defaultTagName: "div",
		render,
		ref,
		props: mergeProps(defaultProps, props, { children })
	});
});
function LayerCardSecondary({ children, className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		className: cn(LAYER_CARD_SECONDARY_CLASSES, className),
		...props,
		children
	});
}
function LayerCardPrimary({ children, className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		className: cn(LAYER_CARD_PRIMARY_CLASSES, className),
		...props,
		children
	});
}
LayerCardRoot.displayName = "LayerCard";
LayerCardSecondary.displayName = "LayerCard.Secondary";
LayerCardPrimary.displayName = "LayerCard.Primary";
const LayerCard = Object.assign(LayerCardRoot, {
	Primary: LayerCardPrimary,
	Secondary: LayerCardSecondary
});
//#endregion
export { LayerCard as t };
