"use client";
import { C as getParentNode, D as isLastTraversableNode, E as isHTMLElement, T as isElement, b as getComputedStyle } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/scrollable.mjs
function isScrollableY(element, allowOverflowIntent = false) {
	const { overflowY } = getComputedStyle(element);
	if (overflowY !== "auto" && overflowY !== "scroll") return false;
	return allowOverflowIntent ? element.clientHeight > 0 : element.scrollHeight > element.clientHeight;
}
function isScrollableX(element, allowOverflowIntent = false) {
	const { overflowX } = getComputedStyle(element);
	if (overflowX !== "auto" && overflowX !== "scroll") return false;
	return allowOverflowIntent ? element.clientWidth > 0 : element.scrollWidth > element.clientWidth;
}
function isScrollable(element, axis, allowOverflowIntent = false) {
	return axis === "vertical" ? isScrollableY(element, allowOverflowIntent) : isScrollableX(element, allowOverflowIntent);
}
function findScrollableAncestor(target, root, axis, allowOverflowIntent = false) {
	let node = target;
	while (isElement(node) && node !== root && !isLastTraversableNode(node)) {
		if (isHTMLElement(node) && isScrollable(node, axis, allowOverflowIntent)) return node;
		node = getParentNode(node);
	}
	return null;
}
function findScrollableTouchTarget(target, root, axis = "vertical", allowOverflowIntent = false) {
	return findScrollableAncestor(target, root, axis, allowOverflowIntent) ?? (isScrollable(root, axis, allowOverflowIntent) ? root : null);
}
//#endregion
export { findScrollableTouchTarget as n, isScrollableY as r, findScrollableAncestor as t };
