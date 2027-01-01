"use client";
import { n as useFloatingPortalNode } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/portal/FloatingPortalLite.mjs
/**
* `FloatingPortal` includes tabbable logic handling for focus management.
* For components that don't need tabbable logic, use `FloatingPortalLite`.
* @internal
*/
const FloatingPortalLite = /*#__PURE__*/ React$1.forwardRef(function FloatingPortalLite(componentProps, forwardedRef) {
	const { children, container, className, render, style, ...elementProps } = componentProps;
	const { subtree } = useFloatingPortalNode({
		container,
		ref: forwardedRef,
		componentProps,
		elementProps,
		children
	});
	return subtree;
});
FloatingPortalLite.displayName = "FloatingPortalLite";
//#endregion
export { FloatingPortalLite as t };
