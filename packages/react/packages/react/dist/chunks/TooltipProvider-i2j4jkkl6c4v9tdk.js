"use client";
import { n as useRenderElement, p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { o as TooltipProviderContext, r as useTooltipPositionerContext, s as scheduleTooltipDelayGroupReset, u as useTooltipRootContext } from "./TooltipPopup-cw8mu2xm5vqrmv0b.js";
import { t as useOnMount } from "./useOnMount-m0d2itbgbg5dn1ty.js";
import { t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { u as popupStateMapping } from "./PopupTree-dmkkjk0jf5miyztl.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/arrow/TooltipArrow.mjs
/**
* Displays an element positioned against the tooltip anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipArrow = /*#__PURE__*/ React$1.forwardRef(function TooltipArrow(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = useTooltipRootContext();
	const { arrowRef, side, align, arrowUncentered, arrowStyles } = useTooltipPositionerContext();
	const state = {
		open: store.useState("open"),
		side,
		align,
		uncentered: arrowUncentered,
		instant: store.useState("instantType")
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: [forwardedRef, arrowRef],
		props: [{
			style: arrowStyles,
			"aria-hidden": true
		}, elementProps],
		stateAttributesMapping: popupStateMapping
	});
});
TooltipArrow.displayName = "TooltipArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/provider/TooltipProvider.mjs
/**
* Provides a shared delay for multiple tooltips. The grouping logic ensures that
* once a tooltip becomes visible, the adjacent tooltips will be shown instantly.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipProvider = function TooltipProvider(props) {
	const { delay, closeDelay, timeout = 400 } = props;
	const group = useRefWithInit(() => ({
		delay,
		closeDelay,
		timeout,
		timer: new Timeout(),
		current: null
	})).current;
	useOnMount(() => () => {
		group.timer.clear();
		group.current = null;
	});
	useIsoLayoutEffect(() => {
		group.delay = delay;
		group.closeDelay = closeDelay;
		if (group.timeout !== timeout) {
			group.timeout = timeout;
			if (group.timer.isStarted()) scheduleTooltipDelayGroupReset(group);
		}
	}, [
		group,
		delay,
		closeDelay,
		timeout
	]);
	return /*#__PURE__*/ jsx(TooltipProviderContext.Provider, {
		value: group,
		children: props.children
	});
};
TooltipProvider.displayName = "TooltipProvider";
//#endregion
export { TooltipArrow as n, TooltipProvider as t };
