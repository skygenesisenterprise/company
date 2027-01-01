"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as FloatingPortalLite } from "./FloatingPortalLite-oh4hk4vqi0qad1z6.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { a as ToastDescription, c as ToastRoot, d as useToastRootContext, f as ToastViewport, h as useToastProviderContext, i as useToastPositionerContext, m as ToastProvider, n as useToastManager, o as useToastLabelPart, r as ToastPositioner, s as hasRenderableChildren, t as createToastManager } from "./createToastManager-e8c95goxiy0c75h9.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/content/ToastContent.mjs
/**
* A container for the contents of a toast.
* Renders a `<div>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastContent = /*#__PURE__*/ React$1.forwardRef(function ToastContent(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { visibleIndex, expanded, recalculateHeight } = useToastRootContext();
	const contentRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		recalculateHeight();
		const node = contentRef.current;
		if (!node || typeof ResizeObserver !== "function" || typeof MutationObserver !== "function") return;
		const resizeObserver = new ResizeObserver(() => recalculateHeight(true));
		const mutationObserver = new MutationObserver(() => recalculateHeight(true));
		resizeObserver.observe(node);
		mutationObserver.observe(node, {
			childList: true,
			subtree: true,
			characterData: true
		});
		return () => {
			resizeObserver.disconnect();
			mutationObserver.disconnect();
		};
	}, [recalculateHeight]);
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, contentRef],
		state: {
			expanded,
			behind: visibleIndex > 0
		},
		props: elementProps
	});
});
ToastContent.displayName = "ToastContent";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/title/ToastTitle.mjs
/**
* A title that labels the toast.
* Renders an `<h2>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastTitle = /*#__PURE__*/ React$1.forwardRef(function ToastTitle(componentProps, forwardedRef) {
	return useToastLabelPart(componentProps, forwardedRef, "h2");
});
ToastTitle.displayName = "ToastTitle";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/close/ToastClose.mjs
/**
* Closes the toast when clicked.
* Renders a `<button>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastClose = /*#__PURE__*/ React$1.forwardRef(function ToastClose(componentProps, forwardedRef) {
	const { render, className, style, disabled, nativeButton = true, ...elementProps } = componentProps;
	const store = useToastProviderContext();
	const { toast, expanded } = useToastRootContext();
	const [hasFocus, setHasFocus] = React$1.useState(false);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const state = { type: toast.type };
	return useRenderElement("button", componentProps, {
		ref: [forwardedRef, buttonRef],
		state,
		props: [
			{
				"aria-hidden": !expanded && !hasFocus,
				onClick() {
					store.closeToast(toast.id);
				},
				onFocus() {
					setHasFocus(true);
				},
				onBlur() {
					setHasFocus(false);
				}
			},
			elementProps,
			getButtonProps
		]
	});
});
ToastClose.displayName = "ToastClose";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/action/ToastAction.mjs
/**
* Performs an action when clicked.
* Renders a `<button>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastAction = /*#__PURE__*/ React$1.forwardRef(function ToastAction(componentProps, forwardedRef) {
	const { render, className, style, disabled, nativeButton = true, ...elementProps } = componentProps;
	const { toast } = useToastRootContext();
	const computedChildren = toast.actionProps?.children ?? elementProps.children;
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const state = { type: toast.type };
	const element = useRenderElement("button", componentProps, {
		ref: [forwardedRef, buttonRef],
		state,
		props: [
			elementProps,
			toast.actionProps,
			getButtonProps,
			{ children: computedChildren }
		]
	});
	return hasRenderableChildren(element) ? element : null;
});
ToastAction.displayName = "ToastAction";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/portal/ToastPortal.mjs
/**
* A portal element that moves the viewport to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastPortal = /*#__PURE__*/ React$1.forwardRef(function ToastPortal(props, forwardedRef) {
	return /*#__PURE__*/ jsx(FloatingPortalLite, {
		ref: forwardedRef,
		...props
	});
});
ToastPortal.displayName = "ToastPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/arrow/ToastArrow.mjs
/**
* Displays an element positioned against the toast anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastArrow = /*#__PURE__*/ React$1.forwardRef(function ToastArrow(componentProps, forwardedRef) {
	const { className, render, style, ...elementProps } = componentProps;
	const { arrowRef, side, align, arrowUncentered, arrowStyles } = useToastPositionerContext();
	return useRenderElement("div", componentProps, {
		state: {
			side,
			align,
			uncentered: arrowUncentered
		},
		ref: [forwardedRef, arrowRef],
		props: [{
			style: arrowStyles,
			"aria-hidden": true
		}, elementProps]
	});
});
ToastArrow.displayName = "ToastArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Action: () => ToastAction,
	Arrow: () => ToastArrow,
	Close: () => ToastClose,
	Content: () => ToastContent,
	Description: () => ToastDescription,
	Portal: () => ToastPortal,
	Positioner: () => ToastPositioner,
	Provider: () => ToastProvider,
	Root: () => ToastRoot,
	Title: () => ToastTitle,
	Viewport: () => ToastViewport,
	createToastManager: () => createToastManager,
	useToastManager: () => useToastManager
});
//#endregion
export { ToastContent as a, ToastTitle as i, ToastPortal as n, ToastClose as r, index_parts_exports as t };
