"use client";
import { c as NOOP, i as mergeProps, n as useRenderElement, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { b as fastComponentRef, m as dispatchOpenChange, y as fastComponent } from "./FloatingPortal-d8c52g07ivt3o0jk.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { T as isElement, w as getWindow } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { B as closest, E as isMouseLikePointerType, H as getTarget, V as contains } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useTimeout, t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, N as triggerHover, P as triggerPress, s as disabled, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { d as popupTransitionStateMapping, p as triggerOpenStateMapping } from "./PopupTree-ent95ennb1dvdap5.js";
import { d as triggerDisabled } from "./element-frweub583y6y33kh.js";
import { n as useDismiss } from "./useUnmountAfterClose-irlr5i9we0sxhsc2.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { c as FOCUSABLE_POPUP_PROPS, d as useTriggerDataForwarding, i as getHoverPopupInstantType, m as usePopupRoot, n as createInitialPopupStoreState, p as renderPopupRootChildren, r as createPopupStoreContext, s as popupStoreSelectors, t as BasePopupStore, u as usePopupInteractionProps } from "./store-kp2s9gx06xnhzdb9.js";
import { t as NullStore } from "./NullStore-jpzm0n52dc7aqeil.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { t as usePopupHandleStore } from "./usePopupHandleStore-rleh9ejkxu87asky.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { i as safePolygon, n as useHoverTriggerInteraction, r as getHoverIntent, t as useHoverPopupInteraction } from "./useHoverPopupInteraction-jjbr5zuino1aynt7.js";
import { t as useFocus } from "./useFocus-g9m7afztveufuzpg.js";
import { t as FloatingPortalLite } from "./FloatingPortalLite-oh4hk4vqi0qad1z6.js";
import { n as getDisabledMountTransitionStyles } from "./usePositioner-en8f5abwv9w07ujw.js";
import { t as usePopupPositioner } from "./popupPositioner-cusxdoodfdrw681w.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/root/TooltipRootContext.mjs
const TooltipRootContext = /*#__PURE__*/ React$1.createContext(void 0);
TooltipRootContext.displayName = "TooltipRootContext";
function useTooltipRootContext(optional) {
	const context = React$1.useContext(TooltipRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(72, "TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/useClientPoint.mjs
function createVirtualElement(domElement, data) {
	let offsetX = null;
	let offsetY = null;
	let isAutoUpdateEvent = false;
	return {
		contextElement: domElement || void 0,
		getBoundingClientRect() {
			const domRect = domElement?.getBoundingClientRect() || {
				width: 0,
				height: 0,
				x: 0,
				y: 0
			};
			const isXAxis = data.axis === "x" || data.axis === "both";
			const isYAxis = data.axis === "y" || data.axis === "both";
			const canTrackCursorOnAutoUpdate = ["mouseenter", "mousemove"].includes(data.storeContext.openEvent?.type || "") && data.pointerType !== "touch";
			const width = data.axis === "y" ? domRect.width : 0;
			const height = data.axis === "x" ? domRect.height : 0;
			let x = domRect.x;
			let y = domRect.y;
			if (offsetX == null && data.x && isXAxis) offsetX = domRect.x - data.x;
			if (offsetY == null && data.y && isYAxis) offsetY = domRect.y - data.y;
			x -= offsetX || 0;
			y -= offsetY || 0;
			if (!isAutoUpdateEvent || canTrackCursorOnAutoUpdate) {
				x = isXAxis && data.x != null ? data.x : x;
				y = isYAxis && data.y != null ? data.y : y;
			}
			isAutoUpdateEvent = true;
			return {
				width,
				height,
				x,
				y,
				top: y,
				right: x + width,
				bottom: y + height,
				left: x
			};
		}
	};
}
function isMouseBasedEvent(event) {
	return event != null && event.clientX != null;
}
/**
* Positions the floating element relative to a client point (in the viewport),
* such as the mouse position. By default, it follows the mouse cursor.
* @see https://floating-ui.com/docs/useClientPoint
*/
function useClientPoint(store, props = {}) {
	const { enabled = true, axis = "both" } = props;
	const open = store.useState("open");
	const floating = store.useState("positionerElement");
	const domReference = store.useState("anchorElement");
	const storeContext = store.context;
	const initialRef = React$1.useRef(false);
	const cleanupListenerRef = React$1.useRef(null);
	const [pointerType, setPointerType] = React$1.useState();
	const [reactive, setReactive] = React$1.useState([]);
	const resetReference = useStableCallback((reference) => {
		store.set("anchorOverride", reference);
	});
	const setReference = useStableCallback((newX, newY, referenceElement) => {
		if (initialRef.current) return;
		if (storeContext.openEvent && !isMouseBasedEvent(storeContext.openEvent)) return;
		store.set("anchorOverride", createVirtualElement(referenceElement ?? domReference, {
			x: newX,
			y: newY,
			axis,
			storeContext,
			pointerType
		}));
	});
	const handleReferenceEnterOrMove = useStableCallback((event) => {
		if (!open) setReference(event.clientX, event.clientY, event.currentTarget);
		else if (!cleanupListenerRef.current) {
			setReference(event.clientX, event.clientY, event.currentTarget);
			setReactive([]);
		}
	});
	const openCheck = isMouseLikePointerType(pointerType) ? floating : open;
	React$1.useEffect(() => {
		if (!enabled) {
			resetReference(domReference);
			return;
		}
		if (!openCheck) return;
		function cleanupListener() {
			cleanupListenerRef.current?.();
			cleanupListenerRef.current = null;
		}
		const win = getWindow(floating);
		function handleMouseMove(event) {
			const target = getTarget(event);
			if (!contains(floating, target)) setReference(event.clientX, event.clientY);
			else cleanupListener();
		}
		if (!storeContext.openEvent || isMouseBasedEvent(storeContext.openEvent)) cleanupListenerRef.current = addEventListener(win, "mousemove", handleMouseMove);
		else resetReference(domReference);
		return cleanupListener;
	}, [
		openCheck,
		enabled,
		floating,
		storeContext,
		domReference,
		store,
		setReference,
		resetReference,
		reactive
	]);
	React$1.useEffect(() => () => {
		store.set("anchorOverride", null);
	}, [store]);
	React$1.useEffect(() => {
		if (enabled && !floating) initialRef.current = false;
	}, [enabled, floating]);
	React$1.useEffect(() => {
		if (!enabled && open) initialRef.current = true;
	}, [enabled, open]);
	const reference = React$1.useMemo(() => {
		function setPointerTypeRef(event) {
			setPointerType(event.pointerType);
		}
		return {
			onPointerDown: setPointerTypeRef,
			onPointerEnter: setPointerTypeRef,
			onMouseMove: handleReferenceEnterOrMove,
			onMouseEnter: handleReferenceEnterOrMove
		};
	}, [handleReferenceEnterOrMove]);
	return React$1.useMemo(() => enabled ? { reference } : {}, [enabled, reference]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/store/TooltipStore.mjs
const selectors = {
	...popupStoreSelectors,
	disabled: (state) => state.disabled,
	instantType: (state) => state.instantType,
	isInstantPhase: (state) => state.isInstantPhase,
	trackCursorAxis: (state) => state.trackCursorAxis,
	disableHoverablePopup: (state) => state.disableHoverablePopup,
	lastOpenChangeReason: (state) => state.openChangeReason,
	closeOnClick: (state) => state.closeOnClick,
	appliedTriggerProps: (state, apply) => apply ? state.activeTriggerProps : void 0,
	closeDelay: (state) => state.closeDelay,
	adaptiveOrigin: (state) => state.adaptiveOrigin
};
/**
* The store view that detached handle-backed triggers read from. Both the real `TooltipStore` and
* the inert fallback store satisfy it, so a trigger can read from whichever store the handle
* currently exposes. Narrowed to the members a trigger actually uses — the trigger-data members plus
* `setOpen`/`cancelPendingOpen` (called by the trigger) and `closeForSibling` (called by the delay
* group) — so the exposed surface can't bypass the open-change pipeline; on the detached fallback
* store every one of these mutations is a no-op.
*/
var TooltipStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		super(createInitialState(initialState, defaultPopupId), createPopupStoreContext(), selectors);
	}
	prepareOpenChange(nextOpen, eventDetails) {
		return getHoverPopupInstantType(nextOpen, eventDetails.reason);
	}
	/**
	* Closes the tooltip because another tooltip in its delay group opened. A tooltip that is already
	* closing records the reason instead, so `Tooltip.Root` skips the rest of its exit transition.
	*/
	closeForSibling = () => {
		if (!this.select("open") && this.state.mounted) this.set("openChangeReason", none);
		this.setOpen(false, createChangeEventDetails(none));
	};
	cancelPendingOpen(event) {
		dispatchOpenChange(this.context, this.select("open"), false, createChangeEventDetails(triggerPress, event));
	}
};
/**
* Creates the inert fallback store used by detached handle-backed triggers while no `Tooltip.Root`
* is attached. It preserves a tooltip-specific trigger registry in context so detached triggers can
* register before migrating to the live root store. `NullStore` supplies the no-op `setOpen`
* alongside inert reads/writes, and this factory attaches no-op `cancelPendingOpen` and
* `closeForSibling` methods so a trigger can call them from hover/click handlers while detached
* without any effect.
*/
function createNullTooltipStore() {
	const store = new NullStore(createInitialState(void 0), createPopupStoreContext(), selectors);
	return Object.assign(store, {
		cancelPendingOpen: NOOP,
		closeForSibling: NOOP
	});
}
function createInitialState(initialState, defaultPopupId) {
	return {
		...createInitialPopupStoreState(defaultPopupId),
		disabled: false,
		instantType: void 0,
		isInstantPhase: false,
		trackCursorAxis: "none",
		disableHoverablePopup: false,
		openChangeReason: null,
		closeOnClick: true,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...initialState
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/root/TooltipRoot.mjs
/**
* Groups all parts of the tooltip.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipRoot = fastComponent(function TooltipRoot(props) {
	const { disabled: disabled$1 = false, disableHoverablePopup = false, trackCursorAxis = "none", handle, children } = props;
	const { store, open, mounted, payload, transitionStatus } = usePopupRoot(props, (initialState, defaultPopupId) => new TooltipStore(initialState, defaultPopupId), {
		closeOnActiveTriggerUnmount: true,
		disabled: disabled$1
	});
	const openState = store.useState("open");
	const activeTriggerId = store.useState("activeTriggerId");
	store.useSyncedValues({
		trackCursorAxis,
		disableHoverablePopup,
		disabled: disabled$1
	});
	const isInstantPhase = store.useState("isInstantPhase");
	const instantType = store.useState("instantType");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const previousInstantTypeRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		if (openState && disabled$1) store.setOpen(false, createChangeEventDetails(disabled));
	}, [
		openState,
		disabled$1,
		store
	]);
	useIsoLayoutEffect(() => {
		if (transitionStatus === "ending" && lastOpenChangeReason === "none" || transitionStatus !== "ending" && isInstantPhase) {
			if (instantType !== "delay") previousInstantTypeRef.current = instantType;
			store.set("instantType", "delay");
		} else if (previousInstantTypeRef.current !== null) {
			store.set("instantType", previousInstantTypeRef.current);
			previousInstantTypeRef.current = null;
		}
	}, [
		transitionStatus,
		isInstantPhase,
		lastOpenChangeReason,
		instantType,
		store
	]);
	useIsoLayoutEffect(() => {
		if (open) {
			if (activeTriggerId == null) store.set("payload", void 0);
		}
	}, [
		store,
		activeTriggerId,
		open
	]);
	const shouldRenderInteractions = open || mounted || !disabled$1 && trackCursorAxis !== "none";
	return /*#__PURE__*/ jsx(TooltipRootContext.Provider, {
		value: store,
		children: renderPopupRootChildren({
			store,
			handle,
			interactions: shouldRenderInteractions && /*#__PURE__*/ jsx(TooltipInteractions, {
				store,
				disabled: disabled$1,
				trackCursorAxis
			}),
			children,
			payload
		})
	});
});
TooltipRoot.displayName = "TooltipRoot";
function TooltipInteractions({ store, disabled, trackCursorAxis }) {
	const dismiss = useDismiss(store, {
		enabled: !disabled,
		referencePress: () => store.select("closeOnClick")
	});
	const clientPoint = useClientPoint(store, {
		enabled: !disabled && trackCursorAxis !== "none",
		axis: trackCursorAxis === "none" ? void 0 : trackCursorAxis
	});
	const triggerProps = React$1.useMemo(() => mergeProps(clientPoint.reference, dismiss.reference), [clientPoint.reference, dismiss.reference]);
	usePopupInteractionProps(store, {
		activeTriggerProps: triggerProps,
		inactiveTriggerProps: triggerProps,
		popupProps: dismiss.floating ?? EMPTY_OBJECT
	});
	return null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/provider/TooltipProviderContext.mjs
/**
* The shared state of a `Tooltip.Provider`. Once a tooltip in the group opens, the others open
* instantly until `timeout` passes after it closes.
*/
/**
* Tooltips outside a provider share this group, so only one of them is open at a time. They don't
* open instantly.
*/
const DEFAULT_DELAY_GROUP = {
	delay: void 0,
	closeDelay: void 0,
	timeout: 0,
	timer: new Timeout(),
	current: null
};
const TooltipProviderContext = /*#__PURE__*/ React$1.createContext(DEFAULT_DELAY_GROUP);
TooltipProviderContext.displayName = "TooltipProviderContext";
function scheduleTooltipDelayGroupReset(group) {
	const reset = () => {
		group.current = null;
	};
	if (group.timeout) group.timer.start(group.timeout, reset);
	else {
		group.timer.clear();
		reset();
	}
}
/**
* Joins a trigger to its provider's delay group, or to the default group outside a provider.
* @param store The store of the trigger's tooltip.
* @param open Whether the tooltip is open and was opened by this trigger.
*/
function useTooltipDelayGroup(store, open) {
	const group = React$1.useContext(TooltipProviderContext);
	useIsoLayoutEffect(() => {
		if (!open) return;
		const session = { store };
		const previous = group.current?.store;
		const reopened = group.timer.isStarted() && previous?.select("open");
		group.timer.clear();
		group.current = session;
		const instant = previous != null && previous !== store;
		store.set("isInstantPhase", instant);
		if (instant && !reopened) {
			previous.set("isInstantPhase", true);
			previous.closeForSibling();
		}
		return () => {
			if (group.current !== session) return;
			if (store.select("open")) group.current = null;
			else {
				store.set("isInstantPhase", false);
				scheduleTooltipDelayGroupReset(group);
			}
		};
	}, [
		group,
		store,
		open
	]);
	return group;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/trigger/TooltipTrigger.mjs
const TOOLTIP_TRIGGER_IDENTIFIER = "data-base-ui-tooltip-trigger";
function getTargetElement(event) {
	const target = getTarget(event);
	return isElement(target) ? target : null;
}
/**
* An element to attach the tooltip to.
* Renders a `<button>` element.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipTrigger = fastComponentRef(function TooltipTrigger(componentProps, forwardedRef) {
	const { render, className, style, handle, payload, disabled: disabledProp, delay, closeOnClick = true, closeDelay, id: idProp, ...elementProps } = componentProps;
	const rootStore = useTooltipRootContext(true);
	const store = usePopupHandleStore(handle) ?? rootStore;
	if (!store) throw new Error(formatErrorMessage(82, "<Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle."));
	const thisTriggerId = useBaseUiId(idProp);
	const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
	const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
	const triggerElementRef = React$1.useRef(null);
	const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
		payload,
		closeOnClick,
		closeDelay: closeDelay ?? 0
	});
	const group = useTooltipDelayGroup(store, isOpenedByThisTrigger);
	const hoverIntent = getHoverIntent(store);
	const rootDisabled = store.useState("disabled");
	const disabled = disabledProp || rootDisabled;
	const disabledRef = useValueAsRef(disabled);
	const trackCursorAxis = store.useState("trackCursorAxis");
	const disableHoverablePopup = store.useState("disableHoverablePopup");
	const isNestedTriggerHoveredRef = React$1.useRef(false);
	const nestedTriggerOpenTimeout = useTimeout();
	const pointerTypeRef = React$1.useRef(void 0);
	function getOpenDelay() {
		if (group !== DEFAULT_DELAY_GROUP && group.current) return 0;
		return delay ?? group.delay ?? 600;
	}
	function isEnabledNestedTriggerTarget(target) {
		const triggerEl = triggerElementRef.current;
		const nearestTrigger = closest(target, `[${TOOLTIP_TRIGGER_IDENTIFIER}]`);
		return nearestTrigger !== triggerEl && contains(triggerEl, nearestTrigger);
	}
	const hoverProps = useHoverTriggerInteraction(store, {
		enabled: !disabled,
		mouseOnly: true,
		move: false,
		handleClose: !disableHoverablePopup && trackCursorAxis !== "both" ? safePolygon() : null,
		restMs: getOpenDelay,
		delay: () => ({ close: closeDelay ?? group.closeDelay }),
		triggerElementRef,
		isActiveTrigger: isTriggerActive,
		shouldOpen() {
			return !isNestedTriggerHoveredRef.current;
		}
	});
	const focusProps = useFocus(store, { enabled: !disabled }).reference;
	const handleNestedTriggerHover = (event) => {
		const wasNestedTriggerHovered = isNestedTriggerHoveredRef.current;
		const target = getTargetElement(event);
		const nestedTriggerHovered = isEnabledNestedTriggerTarget(target);
		const triggerEl = triggerElementRef.current;
		isNestedTriggerHoveredRef.current = nestedTriggerHovered;
		if (nestedTriggerHovered) {
			hoverIntent.cancelPendingOpen();
			nestedTriggerOpenTimeout.clear();
			if (store.select("open") && store.select("lastOpenChangeReason") === "trigger-hover") store.setOpen(false, createChangeEventDetails(triggerHover, event));
			return;
		}
		if (wasNestedTriggerHovered && triggerEl && contains(triggerEl, target) && !disabledRef.current && !store.select("open") && isMouseLikePointerType(pointerTypeRef.current)) {
			const open = () => {
				if (!isNestedTriggerHoveredRef.current && !disabledRef.current && !store.select("open")) store.setOpen(true, createChangeEventDetails(triggerHover, event, triggerEl));
			};
			const openDelay = getOpenDelay();
			if (openDelay === 0) {
				nestedTriggerOpenTimeout.clear();
				open();
			} else nestedTriggerOpenTimeout.start(openDelay, open);
		}
	};
	const rootTriggerProps = store.useState("appliedTriggerProps", isMountedByThisTrigger || trackCursorAxis !== "none");
	return useRenderElement("button", componentProps, {
		state: { open: isOpenedByThisTrigger },
		ref: [
			forwardedRef,
			registerTrigger,
			triggerElementRef
		],
		props: [
			hoverProps,
			focusProps,
			rootTriggerProps,
			{
				onMouseOver(event) {
					handleNestedTriggerHover(event.nativeEvent);
				},
				onFocus(event) {
					if (isEnabledNestedTriggerTarget(getTargetElement(event.nativeEvent))) event.preventBaseUIHandler();
				},
				onMouseLeave() {
					isNestedTriggerHoveredRef.current = false;
					nestedTriggerOpenTimeout.clear();
					pointerTypeRef.current = void 0;
				},
				onPointerEnter(event) {
					pointerTypeRef.current = event.pointerType;
				},
				onPointerDown(event) {
					pointerTypeRef.current = event.pointerType;
					store.set("closeOnClick", closeOnClick);
					if (closeOnClick && !store.select("open")) store.cancelPendingOpen(event.nativeEvent);
				},
				onClick(event) {
					if (closeOnClick && !store.select("open")) store.cancelPendingOpen(event.nativeEvent);
				},
				id: thisTriggerId,
				[triggerDisabled]: disabled ? "" : void 0,
				[TOOLTIP_TRIGGER_IDENTIFIER]: disabled ? void 0 : ""
			},
			elementProps
		],
		stateAttributesMapping: triggerOpenStateMapping
	});
});
TooltipTrigger.displayName = "TooltipTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/portal/TooltipPortalContext.mjs
const TooltipPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
TooltipPortalContext.displayName = "TooltipPortalContext";
function useTooltipPortalContext() {
	const value = React$1.useContext(TooltipPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(70, "<Tooltip.Portal> is missing."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/portal/TooltipPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipPortal = /*#__PURE__*/ React$1.forwardRef(function TooltipPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	if (!(useTooltipRootContext().useState("mounted") || keepMounted)) return null;
	return /*#__PURE__*/ jsx(TooltipPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsx(FloatingPortalLite, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
TooltipPortal.displayName = "TooltipPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/positioner/TooltipPositionerContext.mjs
const TooltipPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
TooltipPositionerContext.displayName = "TooltipPositionerContext";
function useTooltipPositionerContext() {
	const context = React$1.useContext(TooltipPositionerContext);
	if (context === void 0) throw new Error(formatErrorMessage(71, "TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/positioner/TooltipPositioner.mjs
/**
* Positions the tooltip against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipPositioner = /*#__PURE__*/ React$1.forwardRef(function TooltipPositioner(componentProps, forwardedRef) {
	const store = useTooltipRootContext();
	const keepMounted = useTooltipPortalContext();
	const open = store.useState("open");
	const trackCursorAxis = store.useState("trackCursorAxis");
	const disableHoverablePopup = store.useState("disableHoverablePopup");
	const instantType = store.useState("instantType");
	const { element, positioning } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted,
		positioning: { side: componentProps.side ?? "top" },
		state: { instant: trackCursorAxis !== "none" ? "tracking-cursor" : instantType },
		inert: !open || trackCursorAxis === "both" || disableHoverablePopup
	});
	return /*#__PURE__*/ jsx(TooltipPositionerContext.Provider, {
		value: positioning,
		children: element
	});
});
TooltipPositioner.displayName = "TooltipPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/popup/TooltipPopup.mjs
/**
* A container for the tooltip contents.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
*/
const TooltipPopup = /*#__PURE__*/ React$1.forwardRef(function TooltipPopup(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = useTooltipRootContext();
	const { side, align } = useTooltipPositionerContext();
	const open = store.useState("open");
	const instantType = store.useState("instantType");
	const transitionStatus = store.useState("transitionStatus");
	const popupProps = store.useState("popupProps");
	const disabled = store.useState("disabled");
	const closeDelay = store.useState("closeDelay");
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	useHoverPopupInteraction(store, {
		enabled: !disabled,
		closeDelay
	});
	const setPopupElement = store.useStateSetter("popupElement");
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
			setPopupElement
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
TooltipPopup.displayName = "TooltipPopup";
//#endregion
export { TooltipTrigger as a, TooltipRoot as c, TooltipPortal as i, createNullTooltipStore as l, TooltipPositioner as n, TooltipProviderContext as o, useTooltipPositionerContext as r, scheduleTooltipDelayGroupReset as s, TooltipPopup as t, useTooltipRootContext as u };
