"use client";
import { C as getParentNode, D as isLastTraversableNode, E as isHTMLElement, b as getComputedStyle } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/composite.mjs
const ARROW_UP = "ArrowUp";
const ARROW_DOWN = "ArrowDown";
const ARROW_LEFT = "ArrowLeft";
const ARROW_RIGHT = "ArrowRight";
const HOME = "Home";
const PAGE_UP = "PageUp";
const PAGE_DOWN = "PageDown";
const COMPOSITE_KEYS = /* @__PURE__ */ new Set([
	ARROW_UP,
	ARROW_DOWN,
	ARROW_LEFT,
	ARROW_RIGHT,
	HOME,
	"End"
]);
const SHIFT = "Shift";
const MODIFIER_KEYS = [
	SHIFT,
	"Control",
	"Alt",
	"Meta"
];
function isNativeInput(element) {
	return isHTMLElement(element) && (element.tagName === "TEXTAREA" || element.tagName === "INPUT" && element.selectionStart != null);
}
function scrollIntoViewIfNeeded(scrollContainer, element, direction, orientation) {
	if (!scrollContainer || !element || !element.scrollTo) return;
	scrollContainer.scrollTo({
		left: getScrollTarget(scrollContainer, element, true, orientation !== "vertical", direction === "ltr"),
		top: getScrollTarget(scrollContainer, element, false, orientation !== "horizontal", false),
		behavior: "auto"
	});
}
/**
* The scroll position on one axis that brings `element` into view, or the current one when it is
* already visible. `preferEnd` picks the edge to align when the element overflows both.
*/
function getScrollTarget(scrollContainer, element, isHorizontal, enabled, preferEnd) {
	const start = isHorizontal ? "Left" : "Top";
	const end = isHorizontal ? "Right" : "Bottom";
	const size = isHorizontal ? "Width" : "Height";
	const scroll = scrollContainer[`scroll${start}`];
	const clientSize = scrollContainer[`client${size}`];
	if (enabled && clientSize < scrollContainer[`scroll${size}`]) {
		const offset = getLayoutOffset(element, scrollContainer)[isHorizontal ? "left" : "top"];
		const containerStyles = getComputedStyle(scrollContainer);
		const elementStyles = getComputedStyle(element);
		const paddingStart = parseFloat(containerStyles[`scrollPadding${start}`]) || 0;
		const paddingEnd = parseFloat(containerStyles[`scrollPadding${end}`]) || 0;
		const startEdge = offset - (parseFloat(elementStyles[`scrollMargin${start}`]) || 0);
		const endEdge = offset + element[`offset${size}`] + (parseFloat(elementStyles[`scrollMargin${end}`]) || 0);
		const overflowsStart = startEdge < scroll + paddingStart;
		if (endEdge > scroll + clientSize - paddingEnd && (preferEnd || !overflowsStart)) return endEdge - clientSize + paddingEnd;
		if (overflowsStart) return startEdge - paddingStart;
	}
	return scroll;
}
/**
* The element's layout offset from the ancestor's padding box. Measures both from the top of their
* `offsetParent` chains, so it works whether or not the ancestor is positioned.
*/
function getLayoutOffset(element, ancestor) {
	const elementOffset = getCumulativeOffset(element);
	const ancestorOffset = getCumulativeOffset(ancestor);
	let left = elementOffset.left - ancestorOffset.left - ancestor.clientLeft;
	let top = elementOffset.top - ancestorOffset.top - ancestor.clientTop;
	let node = getParentNode(element);
	while (isHTMLElement(node) && node !== ancestor && !isLastTraversableNode(node)) {
		left -= node.scrollLeft;
		top -= node.scrollTop;
		node = getParentNode(node);
	}
	return {
		left,
		top
	};
}
function getCumulativeOffset(element) {
	let left = 0;
	let top = 0;
	let currentElement = element;
	while (currentElement != null) {
		left += currentElement.offsetLeft;
		top += currentElement.offsetTop;
		const offsetParent = currentElement.offsetParent;
		if (offsetParent != null) {
			left += offsetParent.clientLeft;
			top += offsetParent.clientTop;
		}
		currentElement = offsetParent;
	}
	return {
		left,
		top
	};
}
//#endregion
export { COMPOSITE_KEYS as a, PAGE_DOWN as c, getLayoutOffset as d, isNativeInput as f, ARROW_UP as i, PAGE_UP as l, ARROW_LEFT as n, HOME as o, scrollIntoViewIfNeeded as p, ARROW_RIGHT as r, MODIFIER_KEYS as s, ARROW_DOWN as t, SHIFT as u };
