"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { c as DROPDOWN_COLLISION_AVOIDANCE, t as FloatingPortal } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { H as getTarget, V as contains } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { d as popupTransitionStateMapping } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { n as getDisabledMountTransitionStyles } from "./usePositioner-nhlcaem06urwa0ol.js";
import { t as usePopupPositioner } from "./popupPositioner-mdla4sdgqlccdn3t.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { r as InternalBackdrop, t as FloatingFocusManager } from "./FloatingFocusManager-e6mmmshqvgs5trx9.js";
import { T as getComboboxPopupId, f as useListEmpty, g as useComboboxPositionerContext, h as ComboboxPositionerContext, k as useComboboxRootContext, m as ComboboxInternalDismissButton } from "./ComboboxEmpty-dte5pys1p4m1y6ne.js";
import { t as useAnchoredPopupScrollLock } from "./useAnchoredPopupScrollLock-eafjzegdw48g8iuw.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
const ComboboxPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxPortalContext.displayName = "ComboboxPortalContext";
function useComboboxPortalContext() {
	const context = React$1.useContext(ComboboxPortalContext);
	if (context === void 0) throw new Error(formatErrorMessage(20, "<Combobox.Portal> is missing."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxPortal = /*#__PURE__*/ React$1.forwardRef(function ComboboxPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	const store = useComboboxRootContext();
	const mounted = store.useState("mounted");
	const forceMounted = store.useState("forceMounted");
	if (!(mounted || keepMounted || forceMounted)) return null;
	return /*#__PURE__*/ jsx(ComboboxPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsx(FloatingPortal, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
ComboboxPortal.displayName = "ComboboxPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
/**
* Positions the popup against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxPositioner = /*#__PURE__*/ React$1.forwardRef(function ComboboxPositioner(componentProps, forwardedRef) {
	const store = useComboboxRootContext();
	const keepMounted = useComboboxPortalContext();
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const positionerElement = store.useState("positionerElement");
	const triggerElement = store.useState("triggerElement");
	const inputElement = store.useState("inputElement");
	const inputGroupElement = store.useState("inputGroupElement");
	const inputInsidePopup = store.useState("inputInsidePopup");
	const empty = useListEmpty();
	const { element, positioning, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted,
		positioning: {
			anchor: componentProps.anchor ?? (inputInsidePopup ? triggerElement : inputGroupElement ?? inputElement),
			collisionAvoidance: componentProps.collisionAvoidance ?? DROPDOWN_COLLISION_AVOIDANCE,
			lazyFlip: true
		},
		state: { empty }
	});
	useAnchoredPopupScrollLock(open && modal, openMethod === "touch", positionerElement, triggerElement);
	useIsoLayoutEffect(() => {
		store.set("popupSide", positioning.side);
	}, [store, positioning.side]);
	return /*#__PURE__*/ jsxs(ComboboxPositionerContext.Provider, {
		value: positioning,
		children: [mounted && modal && /*#__PURE__*/ jsx(InternalBackdrop, {
			inert: inertValue(!open),
			cutout: inputGroupElement ?? inputElement ?? triggerElement
		}), element]
	});
});
ComboboxPositioner.displayName = "ComboboxPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/popup/ComboboxPopup.mjs
/**
* A container for the list.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxPopup = /*#__PURE__*/ React$1.forwardRef(function ComboboxPopup(componentProps, forwardedRef) {
	const { render, className, style, initialFocus, finalFocus, ...elementProps } = componentProps;
	const store = useComboboxRootContext();
	const positioning = useComboboxPositionerContext();
	const mounted = store.useState("mounted");
	const open = store.useState("open");
	const openMethod = store.useState("openMethod");
	const instantType = store.useState("instantType");
	const popupProps = store.useState("popupProps");
	const transitionStatus = store.useState("transitionStatus");
	const inputInsidePopup = store.useState("inputInsidePopup");
	const inputElement = store.useState("inputElement");
	const modal = store.useState("modal");
	const rootId = store.useState("id");
	const empty = useListEmpty();
	const popupId = elementProps.id ?? (inputInsidePopup ? getComboboxPopupId(rootId) : void 0);
	useIsoLayoutEffect(() => {
		store.set("popupElementId", store.context.popupRef.current?.id || popupId);
		return () => {
			store.set("popupElementId", void 0);
		};
	}, [store, popupId]);
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	const state = {
		open,
		side: positioning.side,
		align: positioning.align,
		anchorHidden: positioning.anchorHidden,
		transitionStatus,
		empty,
		instant: instantType
	};
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			store.context.popupRef,
			store.useStateSetter("popupElement")
		],
		props: [
			popupProps,
			{
				id: popupId,
				role: inputInsidePopup ? "dialog" : "presentation",
				onFocus(event) {
					const target = getTarget(event.nativeEvent);
					if (openMethod !== "touch" && (contains(store.state.listElement, target) || target === event.currentTarget)) store.context.inputRef.current?.focus();
				}
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupTransitionStateMapping
	});
	const resolvedInitialFocus = initialFocus === void 0 ? inputInsidePopup ? (interactionType) => interactionType === "touch" ? store.context.popupRef.current : inputElement : false : initialFocus;
	const resolvedFinalFocus = finalFocus ?? (inputInsidePopup ? void 0 : false);
	const focusManagerModal = !inputInsidePopup || modal;
	return /*#__PURE__*/ jsx(FloatingFocusManager, {
		store: store.interactions,
		disabled: !mounted,
		modal: focusManagerModal,
		openInteractionType: openMethod,
		initialFocus: resolvedInitialFocus,
		returnFocus: resolvedFinalFocus,
		getInsideElements: () => [store.context.startDismissRef.current, store.context.endDismissRef.current],
		children: /*#__PURE__*/ jsxs(React$1.Fragment, { children: [element, focusManagerModal && /*#__PURE__*/ jsx(ComboboxInternalDismissButton, { ref: store.context.endDismissRef })] })
	});
});
ComboboxPopup.displayName = "ComboboxPopup";
//#endregion
export { ComboboxPositioner as n, ComboboxPortal as r, ComboboxPopup as t };
