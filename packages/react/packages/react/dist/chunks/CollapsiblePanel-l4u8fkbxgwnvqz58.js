"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { a as resolveStyle, l as warn, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { c as useCollapsibleRoot, n as collapsibleOpenStateMapping, o as CollapsibleRootContext, r as triggerOpenStateMapping, s as useCollapsibleRootContext, t as useCollapsiblePanel } from "./useCollapsiblePanel-emt9ipj7i25sbc9u.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/root/stateAttributesMapping.mjs
const collapsibleStateAttributesMapping = {
	...collapsibleOpenStateMapping,
	...transitionStatusMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/root/CollapsibleRoot.mjs
/**
* Groups all parts of the collapsible.
* Renders a `<div>` element.
*
* Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
*/
const CollapsibleRoot = /*#__PURE__*/ React$1.forwardRef(function CollapsibleRoot(componentProps, forwardedRef) {
	const { render, className, defaultOpen = false, disabled = false, onOpenChange: onOpenChangeProp, open, style, ...elementProps } = componentProps;
	const onOpenChange = useStableCallback(onOpenChangeProp);
	const collapsible = useCollapsibleRoot({
		open,
		defaultOpen,
		onOpenChange,
		disabled
	});
	const element = useRenderElement("div", componentProps, {
		state: collapsible.state,
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: collapsibleStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(CollapsibleRootContext.Provider, {
		value: collapsible,
		children: element
	});
});
CollapsibleRoot.displayName = "CollapsibleRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/trigger/CollapsibleTrigger.mjs
const stateAttributesMapping = {
	...triggerOpenStateMapping,
	...transitionStatusMapping
};
/**
* A button that opens and closes the collapsible panel.
* Renders a `<button>` element.
*
* Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
*/
const CollapsibleTrigger = /*#__PURE__*/ React$1.forwardRef(function CollapsibleTrigger(componentProps, forwardedRef) {
	const { panelId, open, handleTrigger, state, disabled: contextDisabled } = useCollapsibleRootContext();
	const { className, disabled: disabledProp, render, nativeButton = true, style, ...elementProps } = componentProps;
	const disabled = disabledProp || contextDisabled;
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	return useRenderElement("button", componentProps, {
		state: {
			...state,
			disabled
		},
		ref: [forwardedRef, buttonRef],
		props: [
			{
				"aria-controls": open ? panelId : void 0,
				"aria-expanded": open,
				onClick: handleTrigger
			},
			elementProps,
			getButtonProps
		],
		stateAttributesMapping
	});
});
CollapsibleTrigger.displayName = "CollapsibleTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.mjs
var CollapsiblePanelCssVars_exports = /* @__PURE__ */ __exportAll({
	collapsiblePanelHeight: () => collapsiblePanelHeight,
	collapsiblePanelWidth: () => collapsiblePanelWidth
});
/**
* The collapsible panel's height.
* @type {number}
*/
const collapsiblePanelHeight = "--collapsible-panel-height";
/**
* The collapsible panel's width.
* @type {number}
*/
const collapsiblePanelWidth = "--collapsible-panel-width";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanel.mjs
/**
* A panel with the collapsible contents.
* Renders a `<div>` element.
*
* Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
*/
const CollapsiblePanel = /*#__PURE__*/ React$1.forwardRef(function CollapsiblePanel(componentProps, forwardedRef) {
	const { className, hiddenUntilFound: hiddenUntilFoundProp, keepMounted: keepMountedProp, render, id: idProp, style, ...elementProps } = componentProps;
	React$1.useEffect(() => {
		if (hiddenUntilFoundProp && keepMountedProp === false) warn("The `keepMounted={false}` prop on `Collapsible.Panel` is ignored when `hiddenUntilFound` is enabled, since the panel must remain mounted while closed.");
	}, [hiddenUntilFoundProp, keepMountedProp]);
	const { state } = useCollapsibleRootContext();
	const { height, props, ref, shouldPreventOpenAnimation, shouldRender, transitionStatus: panelTransitionStatus, width } = useCollapsiblePanel({
		externalRef: forwardedRef,
		hiddenUntilFound: hiddenUntilFoundProp ?? false,
		id: idProp || void 0,
		keepMounted: keepMountedProp ?? false
	});
	const panelState = {
		...state,
		transitionStatus: panelTransitionStatus
	};
	const resolvedStyle = resolveStyle(style, panelState);
	const element = useRenderElement("div", {
		...componentProps,
		style: void 0
	}, {
		state: panelState,
		ref,
		props: [
			props,
			{ style: {
				[collapsiblePanelHeight]: height === void 0 ? "auto" : `${height}px`,
				[collapsiblePanelWidth]: width === void 0 ? "auto" : `${width}px`
			} },
			elementProps,
			resolvedStyle ? { style: resolvedStyle } : void 0,
			shouldPreventOpenAnimation ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: collapsibleStateAttributesMapping
	});
	return shouldRender ? element : null;
});
CollapsiblePanel.displayName = "CollapsiblePanel";
//#endregion
export { CollapsibleRoot as i, CollapsiblePanelCssVars_exports as n, CollapsibleTrigger as r, CollapsiblePanel as t };
