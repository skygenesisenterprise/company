"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { b as fastComponentRef, y as fastComponent } from "./FloatingPortal-d8c52g07ivt3o0jk.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { T as isElement } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import "./reason-parts-obo7xu8zj57hocn5.js";
import { _ as endingStyle$2, b as startingStyle$2, d as popupTransitionStateMapping, g as closed$4, h as anchorHidden$1, m as align$3, p as triggerOpenStateMapping, r as PopupTreeNode, s as useRegisterPopupNode, t as PopupTree, u as popupStateMapping, v as open$4, y as side$3 } from "./PopupTree-ent95ennb1dvdap5.js";
import { f as popupOpen$1 } from "./element-frweub583y6y33kh.js";
import { n as useDismiss } from "./useUnmountAfterClose-irlr5i9we0sxhsc2.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { c as FOCUSABLE_POPUP_PROPS, d as useTriggerDataForwarding, i as getHoverPopupInstantType, m as usePopupRoot, n as createInitialPopupStoreState, p as renderPopupRootChildren, r as createPopupStoreContext, s as popupStoreSelectors, t as BasePopupStore, u as usePopupInteractionProps } from "./store-kp2s9gx06xnhzdb9.js";
import { t as NullStore } from "./NullStore-jpzm0n52dc7aqeil.js";
import { t as usePopupHandleStore } from "./usePopupHandleStore-rleh9ejkxu87asky.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { i as safePolygon, n as useHoverTriggerInteraction, t as useHoverPopupInteraction } from "./useHoverPopupInteraction-jjbr5zuino1aynt7.js";
import { t as useFocus } from "./useFocus-g9m7afztveufuzpg.js";
import { t as FloatingPortalLite } from "./FloatingPortalLite-oh4hk4vqi0qad1z6.js";
import { n as getDisabledMountTransitionStyles } from "./usePositioner-en8f5abwv9w07ujw.js";
import { t as usePopupPositioner } from "./popupPositioner-cusxdoodfdrw681w.js";
import { n as usePopupViewport, t as popupViewportStateMapping } from "./usePopupViewport-mfwc1rsu14jejjd3.js";
import { t as BasePopupHandle } from "./popupHandle-bqn29hyw5je18rmy.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/root/PreviewCardContext.mjs
const PreviewCardRootContext = /*#__PURE__*/ React$1.createContext(void 0);
PreviewCardRootContext.displayName = "PreviewCardRootContext";
function usePreviewCardRootContext(optional) {
	const context = React$1.useContext(PreviewCardRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(50, "PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/inlineRect.mjs
function createRect(left, top, right, bottom) {
	return {
		left,
		top,
		right,
		bottom,
		x: left,
		y: top,
		width: right - left,
		height: bottom - top
	};
}
function getLineRects(rects) {
	const lines = [];
	let previousRect;
	for (const rect of Array.from(rects).sort((a, b) => a.top - b.top)) {
		if (!previousRect || rect.top - previousRect.top > previousRect.height / 2) lines.push({
			left: rect.left,
			top: rect.top,
			right: rect.right,
			bottom: rect.bottom
		});
		else {
			const line = lines[lines.length - 1];
			line.left = Math.min(line.left, rect.left);
			line.right = Math.max(line.right, rect.right);
			line.bottom = Math.max(line.bottom, rect.bottom);
		}
		previousRect = rect;
	}
	return lines;
}
function findLineIndex(lines, x, y) {
	return lines.findIndex((lineRect) => x > lineRect.left - 2 && x < lineRect.right + 2 && y > lineRect.top - 2 && y < lineRect.bottom + 2);
}
function getInlineReferenceRect(reference, placement, coords) {
	const lines = getLineRects(reference.getClientRects());
	if (lines.length < 2) return null;
	const line = coords && (lines[coords.lineIndex ?? -1] || lines[findLineIndex(lines, coords.x, coords.y)]);
	if (line) return createRect(line.left, line.top, line.right, line.bottom);
	const firstRect = lines[0];
	const lastRect = lines[lines.length - 1];
	if (coords && lines.length === 2 && firstRect.left > lastRect.right) return createRect(lastRect.left, firstRect.top, firstRect.right, Math.max(firstRect.bottom, lastRect.bottom));
	const side = placement[0];
	if (side === "t" || side === "b") {
		const targetRect = side === "t" ? firstRect : lastRect;
		return createRect(targetRect.left, firstRect.top, targetRect.right, lastRect.bottom);
	}
	const isLeft = side === "l";
	let left = firstRect.left;
	let right = firstRect.right;
	let edge = isLeft ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
	let targetFirstRect = firstRect;
	let targetLastRect = firstRect;
	for (const rect of lines) {
		left = Math.min(left, rect.left);
		right = Math.max(right, rect.right);
		const nextEdge = isLeft ? rect.left : rect.right;
		if (isLeft && nextEdge < edge || !isLeft && nextEdge > edge) {
			edge = nextEdge;
			targetFirstRect = rect;
			targetLastRect = rect;
		} else if (nextEdge === edge) targetLastRect = rect;
	}
	return createRect(left, targetFirstRect.top, right, targetLastRect.bottom);
}
function getContextElement(reference) {
	if ("contextElement" in reference && reference.contextElement) return reference.contextElement;
	return isElement(reference) ? reference : void 0;
}
function getInlineRectTriggerProps(coordsRef, isOpen) {
	function updateCoordsIfClosed(event) {
		if (!isOpen) updateInlineRectCoords(coordsRef, event.currentTarget, event.clientX, event.clientY);
	}
	return {
		onFocus() {
			coordsRef.current = void 0;
		},
		onMouseEnter: updateCoordsIfClosed,
		onMouseMove: updateCoordsIfClosed
	};
}
function updateInlineRectCoords(coordsRef, element, clientX, clientY) {
	const lines = getLineRects(element.getClientRects());
	const lineIndex = findLineIndex(lines, clientX, clientY);
	coordsRef.current = lines.length < 2 ? void 0 : {
		x: clientX,
		y: clientY,
		lineIndex: lineIndex === -1 ? void 0 : lineIndex,
		element
	};
}
function createInlineMiddleware(coordsRef) {
	return {
		name: "inline",
		async fn(state) {
			const reference = state.elements.reference;
			if (typeof reference?.getClientRects !== "function") return {};
			const contextElement = getContextElement(reference);
			const coords = coordsRef.current;
			const currentCoords = coords?.element === reference || coords?.element === contextElement ? coords : void 0;
			const rect = getInlineReferenceRect(reference, state.placement, currentCoords);
			if (!rect || typeof state.platform.getElementRects !== "function") return {};
			const resetRects = await state.platform.getElementRects({
				reference: {
					contextElement,
					getBoundingClientRect() {
						return rect;
					}
				},
				floating: state.elements.floating,
				strategy: state.strategy
			});
			if (state.rects.reference.x === resetRects.reference.x && state.rects.reference.y === resetRects.reference.y && state.rects.reference.width === resetRects.reference.width && state.rects.reference.height === resetRects.reference.height) return {};
			return { reset: { rects: resetRects } };
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/store/PreviewCardStore.mjs
const selectors = {
	...popupStoreSelectors,
	instantType: (state) => state.instantType,
	adaptiveOrigin: (state) => state.adaptiveOrigin,
	closeDelay: (state) => state.closeDelay
};
/**
* The store view that detached handle-backed triggers read from. Both the real `PreviewCardStore`
* and the inert fallback store satisfy it, so a trigger can read from whichever store the handle
* currently exposes. Narrowed to the trigger-data members a trigger uses, plus `setOpen`, which
* the inert fallback provides as a no-op.
*/
var PreviewCardStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		super(createInitialState(initialState, defaultPopupId), createInitialContext(), selectors);
	}
	prepareOpenChange(nextOpen, eventDetails) {
		const { inlineRectCoordsRef } = this.context;
		const event = eventDetails.event;
		if (nextOpen && eventDetails.reason === "trigger-hover" && eventDetails.trigger && "clientX" in event && "clientY" in event && inlineRectCoordsRef.current?.element !== eventDetails.trigger) updateInlineRectCoords(inlineRectCoordsRef, eventDetails.trigger, event.clientX, event.clientY);
		return getHoverPopupInstantType(nextOpen, eventDetails.reason);
	}
	prepareUnmount() {
		this.context.inlineRectCoordsRef.current = void 0;
		return {};
	}
};
/**
* Creates the inert fallback store used by detached handle-backed triggers while no
* `PreviewCard.Root` is attached. It preserves a preview-card-specific trigger registry in context
* so detached triggers can register before migrating to the live root store.
*/
function createNullPreviewCardStore() {
	return new NullStore(createInitialState(void 0), createInitialContext(), selectors);
}
function createInitialState(initialState, defaultPopupId) {
	return {
		...createInitialPopupStoreState(defaultPopupId),
		instantType: void 0,
		adaptiveOrigin: void 0,
		closeDelay: 300,
		...initialState
	};
}
function createInitialContext() {
	return {
		...createPopupStoreContext(),
		inlineRectCoordsRef: { current: void 0 }
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/root/PreviewCardRoot.mjs
function PreviewCardRootComponent(props) {
	const { handle, children } = props;
	const { store, open, mounted, payload } = usePopupRoot(props, (initialState, defaultPopupId) => new PreviewCardStore(initialState, defaultPopupId), {
		closeOnActiveTriggerUnmount: true,
		ownsTreeNode: true
	});
	const activeTriggerId = store.useState("activeTriggerId");
	useIsoLayoutEffect(() => {
		if (open && activeTriggerId == null) store.set("payload", void 0);
	}, [
		store,
		activeTriggerId,
		open
	]);
	const shouldRenderInteractions = open || mounted || handle != null;
	return /*#__PURE__*/ jsx(PreviewCardRootContext.Provider, {
		value: store,
		children: renderPopupRootChildren({
			store,
			handle,
			interactions: shouldRenderInteractions && /*#__PURE__*/ jsx(PreviewCardInteractions, { store }),
			children,
			payload
		})
	});
}
function PreviewCardInteractions({ store }) {
	const dismiss = useDismiss(store);
	usePopupInteractionProps(store, {
		activeTriggerProps: dismiss.reference,
		inactiveTriggerProps: dismiss.trigger,
		popupProps: dismiss.floating
	});
	return null;
}
/**
* Groups all parts of the preview card.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardRoot = fastComponent(function PreviewCardRoot(props) {
	if (usePreviewCardRootContext(true)) return /*#__PURE__*/ jsx(PreviewCardRootComponent, { ...props });
	return /*#__PURE__*/ jsx(PopupTree, { children: /*#__PURE__*/ jsx(PreviewCardRootComponent, { ...props }) });
});
PreviewCardRoot.displayName = "PreviewCardRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/portal/PreviewCardPortalContext.mjs
const PreviewCardPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
PreviewCardPortalContext.displayName = "PreviewCardPortalContext";
function usePreviewCardPortalContext() {
	const value = React$1.useContext(PreviewCardPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(48, "<PreviewCard.Portal> is missing."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/portal/PreviewCardPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardPortal = /*#__PURE__*/ React$1.forwardRef(function PreviewCardPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	if (!usePreviewCardRootContext().useState("mounted") && !keepMounted) return null;
	return /*#__PURE__*/ jsx(PreviewCardPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsx(FloatingPortalLite, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
PreviewCardPortal.displayName = "PreviewCardPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/trigger/PreviewCardTrigger.mjs
/**
* A link that opens the preview card.
* Renders an `<a>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardTrigger = fastComponentRef(function PreviewCardTrigger(componentProps, forwardedRef) {
	const { render, className, delay, closeDelay, id: idProp, payload, handle, style, ...elementProps } = componentProps;
	const rootStore = usePreviewCardRootContext(true);
	const store = usePopupHandleStore(handle) ?? rootStore;
	if (!store) throw new Error(formatErrorMessage(89, "<PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle."));
	const thisTriggerId = useBaseUiId(idProp);
	const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
	const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
	const inlineRectCoordsRef = store.context.inlineRectCoordsRef;
	const triggerElementRef = React$1.useRef(null);
	const delayWithDefault = delay ?? 600;
	const closeDelayWithDefault = closeDelay ?? 300;
	const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
		payload,
		closeDelay: closeDelayWithDefault
	});
	const hoverProps = useHoverTriggerInteraction(store, {
		mouseOnly: true,
		move: false,
		handleClose: safePolygon(),
		delay: () => ({
			open: delayWithDefault,
			close: closeDelayWithDefault
		}),
		triggerElementRef,
		isActiveTrigger: isTriggerActive
	});
	const focusProps = useFocus(store, { delay: delayWithDefault });
	const state = { open: isOpenedByThisTrigger };
	const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
	const inlineRectTriggerProps = getInlineRectTriggerProps(inlineRectCoordsRef, isOpenedByThisTrigger);
	return useRenderElement("a", componentProps, {
		state,
		ref: [
			forwardedRef,
			registerTrigger,
			triggerElementRef
		],
		props: [
			hoverProps,
			focusProps.reference,
			rootTriggerProps,
			inlineRectTriggerProps,
			{ id: thisTriggerId },
			elementProps
		],
		stateAttributesMapping: triggerOpenStateMapping
	});
});
PreviewCardTrigger.displayName = "PreviewCardTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositionerContext.mjs
const PreviewCardPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
PreviewCardPositionerContext.displayName = "PreviewCardPositionerContext";
function usePreviewCardPositionerContext() {
	const context = React$1.useContext(PreviewCardPositionerContext);
	if (context === void 0) throw new Error(formatErrorMessage(49, "PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositioner.mjs
/**
* Positions the popup against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardPositioner = /*#__PURE__*/ React$1.forwardRef(function PreviewCardPositioner(componentProps, forwardedRef) {
	const store = usePreviewCardRootContext();
	const keepMounted = usePreviewCardPortalContext();
	const nodeId = store.useState("popupNodeId");
	useRegisterPopupNode(nodeId);
	const inlineRectCoordsRef = store.context.inlineRectCoordsRef;
	const { element, positioning, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted,
		positioning: { inline: createInlineMiddleware(inlineRectCoordsRef) }
	});
	const updatePosition = positioning.update;
	useIsoLayoutEffect(() => {
		if (open && mounted) updatePosition();
	}, [
		open,
		mounted,
		updatePosition
	]);
	return /*#__PURE__*/ jsx(PreviewCardPositionerContext.Provider, {
		value: positioning,
		children: /*#__PURE__*/ jsx(PopupTreeNode, {
			id: nodeId,
			children: element
		})
	});
});
PreviewCardPositioner.displayName = "PreviewCardPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/popup/PreviewCardPopup.mjs
/**
* A container for the preview card contents.
* Renders a `<div>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardPopup = /*#__PURE__*/ React$1.forwardRef(function PreviewCardPopup(componentProps, forwardedRef) {
	const { className, render, style, ...elementProps } = componentProps;
	const store = usePreviewCardRootContext();
	const { side, align } = usePreviewCardPositionerContext();
	const open = store.useState("open");
	const instantType = store.useState("instantType");
	const transitionStatus = store.useState("transitionStatus");
	const popupProps = store.useState("popupProps");
	const closeDelay = store.useState("closeDelay");
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	useHoverPopupInteraction(store, { closeDelay });
	return useRenderElement("div", componentProps, {
		state: {
			open,
			side,
			align,
			instant: instantType,
			transitionStatus
		},
		ref: [
			forwardedRef,
			store.context.popupRef,
			store.useStateSetter("popupElement")
		],
		props: [
			FOCUSABLE_POPUP_PROPS,
			popupProps,
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupTransitionStateMapping
	});
});
PreviewCardPopup.displayName = "PreviewCardPopup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/arrow/PreviewCardArrow.mjs
/**
* Displays an element positioned against the preview card anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardArrow = /*#__PURE__*/ React$1.forwardRef(function PreviewCardArrow(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = usePreviewCardRootContext();
	const { arrowRef, side, align, arrowUncentered, arrowStyles } = usePreviewCardPositionerContext();
	const state = {
		open: store.useState("open"),
		side,
		align,
		uncentered: arrowUncentered
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: [arrowRef, forwardedRef],
		props: [{
			style: arrowStyles,
			"aria-hidden": true
		}, elementProps],
		stateAttributesMapping: popupStateMapping
	});
});
PreviewCardArrow.displayName = "PreviewCardArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/backdrop/PreviewCardBackdrop.mjs
/**
* A presentational overlay displayed beneath the popup.
* Renders a `<div>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardBackdrop = /*#__PURE__*/ React$1.forwardRef(function PreviewCardBackdrop(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = usePreviewCardRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const state = {
		open,
		transitionStatus: store.useState("transitionStatus")
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			role: "presentation",
			hidden: !mounted,
			style: {
				pointerEvents: "none",
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, elementProps],
		stateAttributesMapping: popupTransitionStateMapping
	});
});
PreviewCardBackdrop.displayName = "PreviewCardBackdrop";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/viewport/PreviewCardViewport.mjs
/**
* A viewport for displaying content transitions.
* This component is only required if one popup can be opened by multiple triggers, its content
* changes based on the trigger, and switching between them is animated.
* Renders a `<div>` element.
*
* Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
*/
const PreviewCardViewport = /*#__PURE__*/ React$1.forwardRef(function PreviewCardViewport(componentProps, forwardedRef) {
	const { render, className, style, children, ...elementProps } = componentProps;
	const store = usePreviewCardRootContext();
	const positioner = usePreviewCardPositionerContext();
	const instantType = store.useState("instantType");
	const { children: childrenToRender, state: viewportState } = usePopupViewport({
		store,
		side: positioner.side,
		children
	});
	const state = {
		...viewportState,
		instant: instantType
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [elementProps, { children: childrenToRender }],
		stateAttributesMapping: popupViewportStateMapping
	});
});
PreviewCardViewport.displayName = "PreviewCardViewport";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/store/PreviewCardHandle.mjs
/**
* Controls a PreviewCard imperatively and associates detached `PreviewCard.Trigger` components with
* a `PreviewCard.Root`. Create one with `PreviewCard.createHandle()` and pass it to the `handle`
* prop of the root and of any triggers rendered outside of it.
*
* The imperative methods take effect only while a root using this handle is mounted; calls made
* before a root attaches (or after it unmounts) are ignored.
*/
var PreviewCardHandle = class extends BasePopupHandle {
	constructor() {
		super(createNullPreviewCardStore(), "PreviewCard");
	}
};
/**
* Creates a new handle to connect a PreviewCard.Root with detached PreviewCard.Trigger components.
*/
function createPreviewCardHandle() {
	return new PreviewCardHandle();
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Arrow: () => PreviewCardArrow,
	Backdrop: () => PreviewCardBackdrop,
	Handle: () => PreviewCardHandle,
	Popup: () => PreviewCardPopup,
	Portal: () => PreviewCardPortal,
	Positioner: () => PreviewCardPositioner,
	Root: () => PreviewCardRoot,
	Trigger: () => PreviewCardTrigger,
	Viewport: () => PreviewCardViewport,
	createHandle: () => createPreviewCardHandle
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/trigger/PreviewCardTriggerDataAttributes.mjs
var PreviewCardTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({ popupOpen: () => popupOpen });
/**
* Present when the corresponding preview card is open.
*/
const popupOpen = popupOpen$1;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositionerCssVars.mjs
var PreviewCardPositionerCssVars_exports = /* @__PURE__ */ __exportAll({
	anchorHeight: () => anchorHeight,
	anchorWidth: () => anchorWidth,
	availableHeight: () => availableHeight,
	availableWidth: () => availableWidth,
	positionerHeight: () => positionerHeight,
	positionerWidth: () => positionerWidth,
	transformOrigin: () => transformOrigin
});
/**
* The available width between the trigger and the edge of the viewport.
* @type {number}
*/
const availableWidth = "--available-width";
/**
* The available height between the trigger and the edge of the viewport.
* @type {number}
*/
const availableHeight = "--available-height";
/**
* The anchor's width.
* @type {number}
*/
const anchorWidth = "--anchor-width";
/**
* The anchor's height.
* @type {number}
*/
const anchorHeight = "--anchor-height";
/**
* The coordinates that this element is anchored to. Used for animations and transitions.
* @type {string}
*/
const transformOrigin = "--transform-origin";
/**
* The width of the preview card's positioner.
* It is important to set `width` to this value when using CSS to animate size changes.
* @type {number}
*/
const positionerWidth = "--positioner-width";
/**
* The height of the preview card's positioner.
* It is important to set `height` to this value when using CSS to animate size changes.
* @type {number}
*/
const positionerHeight = "--positioner-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositionerDataAttributes.mjs
var PreviewCardPositionerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$2,
	anchorHidden: () => anchorHidden,
	closed: () => closed$3,
	open: () => open$3,
	side: () => side$2
});
/**
* Present when the preview card is open.
*/
const open$3 = open$4;
/**
* Present when the preview card is closed.
*/
const closed$3 = closed$4;
/**
* Present when the anchor is hidden.
*/
const anchorHidden = anchorHidden$1;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$2 = side$3;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$2 = align$3;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/popup/PreviewCardPopupDataAttributes.mjs
var PreviewCardPopupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$1,
	closed: () => closed$2,
	endingStyle: () => endingStyle$1,
	open: () => open$2,
	side: () => side$1,
	startingStyle: () => startingStyle$1
});
/**
* Present when the preview card is open.
*/
const open$2 = open$4;
/**
* Present when the preview card is closed.
*/
const closed$2 = closed$4;
/**
* Present when the preview card begins animating in.
*/
const startingStyle$1 = startingStyle$2;
/**
* Present when the preview card is animating out.
*/
const endingStyle$1 = endingStyle$2;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$1 = side$3;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$1 = align$3;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/arrow/PreviewCardArrowDataAttributes.mjs
var PreviewCardArrowDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align,
	closed: () => closed$1,
	open: () => open$1,
	side: () => side,
	uncentered: () => uncentered
});
/**
* Present when the preview card is open.
*/
const open$1 = open$4;
/**
* Present when the preview card is closed.
*/
const closed$1 = closed$4;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side = side$3;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align = align$3;
/**
* Present when the preview card arrow is uncentered.
*/
const uncentered = "data-uncentered";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/backdrop/PreviewCardBackdropDataAttributes.mjs
var PreviewCardBackdropDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed,
	endingStyle: () => endingStyle,
	open: () => open,
	startingStyle: () => startingStyle
});
/**
* Present when the preview card is open.
*/
const open = open$4;
/**
* Present when the preview card is closed.
*/
const closed = closed$4;
/**
* Present when the preview card begins animating in.
*/
const startingStyle = startingStyle$2;
/**
* Present when the preview card is animating out.
*/
const endingStyle = endingStyle$2;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/viewport/PreviewCardViewportCssVars.mjs
var PreviewCardViewportCssVars_exports = /* @__PURE__ */ __exportAll({
	popupHeight: () => popupHeight,
	popupWidth: () => popupWidth
});
/**
* The width of the parent popup.
* This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered.
* It can be used to freeze the dimensions of the popup when animating between different content.
*/
const popupWidth = "--popup-width";
/**
* The height of the parent popup.
* This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered.
* It can be used to freeze the dimensions of the popup when animating between different content.
*/
const popupHeight = "--popup-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/preview-card/viewport/PreviewCardViewportDataAttributes.mjs
var PreviewCardViewportDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection,
	current: () => current,
	instant: () => instant,
	previous: () => previous,
	transitioning: () => transitioning
});
/**
* Applied to the direct child of the viewport when no transitions are present or the new content when it's entering.
*/
const current = "data-current";
/**
* Applied to the direct child of the viewport that contains the exiting content when transitions are present.
*/
const previous = "data-previous";
/**
* Indicates the direction from which the popup was activated.
* This can be used to create directional animations based on how the popup was triggered.
* Contains space-separated values for both horizontal and vertical axes.
* @type {`${'left' | 'right' | ''} ${'down' | 'up' | ''}`}
*/
const activationDirection = "data-activation-direction";
/**
* Indicates that the viewport is currently transitioning between old and new content.
*/
const transitioning = "data-transitioning";
/**
* Present if animations should be instant.
* @type {'dismiss' | 'focus'}
*/
const instant = "data-instant";
//#endregion
export { PreviewCardPopupDataAttributes_exports as a, PreviewCardTriggerDataAttributes_exports as c, PreviewCardArrowDataAttributes_exports as i, index_parts_exports as l, PreviewCardViewportCssVars_exports as n, PreviewCardPositionerDataAttributes_exports as o, PreviewCardBackdropDataAttributes_exports as r, PreviewCardPositionerCssVars_exports as s, PreviewCardViewportDataAttributes_exports as t };
