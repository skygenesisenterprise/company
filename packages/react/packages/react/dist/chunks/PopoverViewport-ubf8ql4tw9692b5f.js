"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { b as fastComponentRef, f as FocusGuard, o as CLICK_TRIGGER_IDENTIFIER, t as FloatingPortal, y as fastComponent } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { E as isHTMLElement } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, i as closePress } from "./reason-parts-obo7xu8zj57hocn5.js";
import { d as popupTransitionStateMapping, f as pressableTriggerOpenStateMapping, p as triggerOpenStateMapping, r as PopupTreeNode, s as useRegisterPopupNode, t as PopupTree, u as popupStateMapping } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { n as useDismiss } from "./useUnmountAfterClose-muu7g6tmcyl00on7.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { a as getPressPopupInstantType, c as FOCUSABLE_POPUP_PROPS, d as useTriggerDataForwarding, h as usePopupRootSync, l as createDefaultInitialFocus, m as usePopupRoot, n as createInitialPopupStoreState, p as renderPopupRootChildren, r as createPopupStoreContext, s as popupStoreSelectors, t as BasePopupStore, u as usePopupInteractionProps } from "./store-eklejlcwrtuvzwv5.js";
import { t as NullStore } from "./NullStore-lx159rbct0ctm9bk.js";
import { t as usePopupHandleStore } from "./usePopupHandleStore-rleh9ejkxu87asky.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { i as safePolygon, n as useHoverTriggerInteraction, t as useHoverPopupInteraction } from "./useHoverPopupInteraction-cydu2w2u0vixfji0.js";
import { n as getDisabledMountTransitionStyles } from "./usePositioner-nhlcaem06urwa0ol.js";
import { t as usePopupPositioner } from "./popupPositioner-mdla4sdgqlccdn3t.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { n as usePopupViewport, t as popupViewportStateMapping } from "./usePopupViewport-6415tsahcjsey6z6.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import { t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { a as useOpenMethodTriggerProps, r as InternalBackdrop, t as FloatingFocusManager } from "./FloatingFocusManager-e6mmmshqvgs5trx9.js";
import { t as useClick } from "./useClick-cl4dvvc7oiq3tgod.js";
import { t as useStoreIdSetter } from "./useStoreIdSetter-lacah6otmwlt52jr.js";
import { t as useAnchoredPopupScrollLock } from "./useAnchoredPopupScrollLock-eafjzegdw48g8iuw.js";
import { n as useToolbarRootContext } from "./ToolbarRootContext-nhrxil3uz8i24qet.js";
import { a as COMPOSITE_KEYS } from "./composite-fj5at5ezpm9jwin6.js";
import { t as useTriggerSwitchTransition } from "./useTriggerSwitchTransition-k9888xbh42uf95q0.js";
import { t as useTriggerFocusGuards } from "./useTriggerFocusGuards-c1svf0fs3a4zxt90.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/root/PopoverRootContext.mjs
const PopoverRootContext = /*#__PURE__*/ React$1.createContext(void 0);
PopoverRootContext.displayName = "PopoverRootContext";
function usePopoverRootContext(optional) {
	const context = React$1.useContext(PopoverRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(47, "PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/store/PopoverStore.mjs
const selectors = {
	...popupStoreSelectors,
	disabled: (state) => state.disabled,
	instantType: (state) => state.instantType === "trigger-change" && !popupStoreSelectors.open(state) ? void 0 : state.instantType,
	openMethod: (state) => state.openMethod,
	openChangeReason: (state) => state.openChangeReason,
	isPressOpenedByTrigger: (state, triggerId) => state.openChangeReason === "trigger-press" && popupStoreSelectors.isOpenedByTrigger(state, triggerId),
	isTouchPressOpen: (state, openOnHover) => openOnHover && state.openMethod === "touch" && state.openChangeReason === "trigger-press",
	hasTriggerFocusGuards: (state, triggerId) => popupStoreSelectors.isOpenedByTrigger(state, triggerId) && !state.focusManagerModal && state.openChangeReason !== "trigger-hover",
	modal: (state) => state.modal,
	titleElementId: (state) => state.titleElementId,
	descriptionElementId: (state) => state.descriptionElementId,
	openOnHover: (state) => state.openOnHover,
	closeDelay: (state) => state.closeDelay,
	adaptiveOrigin: (state) => state.adaptiveOrigin
};
/**
* The store view that detached handle-backed triggers read from. Both the real `PopoverStore` and
* the inert fallback store satisfy it, so a trigger can read from whichever store the handle
* currently exposes. Narrowed to the members a trigger actually uses — the trigger-data members plus
* `setOpen` (called by the focus guards) — so the exposed surface can't bypass the open-change
* pipeline; on the detached fallback store every one of these mutations is a no-op.
*/
var PopoverStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		super(createInitialState(initialState, defaultPopupId), createInitialContext(), selectors);
	}
	prepareOpenChange(nextOpen, eventDetails) {
		const reason = eventDetails.reason;
		if (reason === "trigger-hover") {
			this.context.stickIfOpen = true;
			this.context.stickIfOpenTimeout.start(500, () => {
				this.context.stickIfOpen = false;
			});
		}
		return { instantType: reason === "focus-out" ? "focus" : getPressPopupInstantType(nextOpen, reason, eventDetails.event) };
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
	prepareUnmount() {
		this.context.stickIfOpen = true;
		return { openChangeReason: null };
	}
};
/**
* Creates the inert fallback store used by detached handle-backed triggers while no
* `Popover.Root` is attached. It preserves a popover-specific trigger registry in context so
* detached triggers can register before migrating to the live root store. `NullStore` supplies
* the no-op `setOpen` alongside inert reads/writes, so a trigger can hand the store to focus-guard
* helpers that expect `setOpen` without it ever taking effect while detached.
*/
function createNullPopoverStore() {
	return new NullStore(createInitialState(void 0), createInitialContext(), selectors);
}
function createInitialState(initialState, defaultPopupId) {
	const state = {
		...createInitialPopupStoreState(defaultPopupId),
		disabled: false,
		modal: false,
		focusManagerModal: false,
		instantType: void 0,
		openMethod: null,
		openChangeReason: null,
		titleElementId: void 0,
		descriptionElementId: void 0,
		openOnHover: false,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...initialState
	};
	if (state.open && initialState?.mounted === void 0) state.mounted = true;
	return state;
}
function createInitialContext() {
	return {
		...createPopupStoreContext(),
		triggerFocusTargetRef: /*#__PURE__*/ React$1.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ React$1.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ React$1.createRef(),
		stickIfOpenTimeout: new Timeout(),
		stickIfOpen: true
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
const PopoverRootComponent = fastComponent(function PopoverRootComponent({ props }) {
	const { children, modal = false, handle } = props;
	const { store, open, mounted, payload } = usePopupRoot(props, (initialState, defaultPopupId) => new PopoverStore({
		...initialState,
		modal
	}, defaultPopupId), { ownsTreeNode: true });
	React$1.useEffect(() => store.context.stickIfOpenTimeout.disposeEffect(), [store]);
	usePopupRootSync(store, open);
	store.useSyncedValues({ modal });
	React$1.useEffect(() => {
		if (!open) store.context.stickIfOpenTimeout.clear();
	}, [store, open]);
	const shouldRenderInteractions = open || mounted || handle != null;
	return /*#__PURE__*/ jsx(PopoverRootContext.Provider, {
		value: store,
		children: renderPopupRootChildren({
			store,
			handle,
			interactions: shouldRenderInteractions && /*#__PURE__*/ jsx(PopoverInteractions, {
				store,
				modal
			}),
			children,
			payload
		})
	});
});
PopoverRootComponent.displayName = "PopoverRootComponent";
function PopoverRoot(props) {
	if (usePopoverRootContext(true)) return /*#__PURE__*/ jsx(PopoverRootComponent, { props });
	return /*#__PURE__*/ jsx(PopupTree, { children: /*#__PURE__*/ jsx(PopoverRootComponent, { props }) });
}
function PopoverInteractions({ store, modal }) {
	const dismiss = useDismiss(store, { outsidePressEvent: {
		mouse: modal === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} });
	const triggerProps = dismiss.reference;
	const popupProps = dismiss.floating;
	usePopupInteractionProps(store, {
		activeTriggerProps: triggerProps,
		inactiveTriggerProps: triggerProps,
		popupProps
	});
	return null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/trigger/PopoverTrigger.mjs
/**
* A button that opens the popover.
* Renders a `<button>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverTrigger = fastComponentRef(function PopoverTrigger(componentProps, forwardedRef) {
	const { render, className, style, disabled = false, nativeButton = true, handle, payload, openOnHover = false, delay = 300, closeDelay = 0, id: idProp, ...elementProps } = componentProps;
	const rootStore = usePopoverRootContext(true);
	const store = usePopupHandleStore(handle) ?? rootStore;
	if (!store) throw new Error(formatErrorMessage(74, "<Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle."));
	const thisTriggerId = useBaseUiId(idProp);
	const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
	const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
	const popupId = store.useState("triggerPopupId", thisTriggerId);
	const triggerElementRef = React$1.useRef(null);
	const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
		payload,
		disabled,
		openOnHover,
		closeDelay
	});
	const isPressOpenedByThisTrigger = store.useState("isPressOpenedByTrigger", thisTriggerId);
	const isTouchPressOpen = store.useState("isTouchPressOpen", openOnHover);
	const hasFocusGuards = store.useState("hasTriggerFocusGuards", thisTriggerId);
	const hoverProps = useHoverTriggerInteraction(store, {
		enabled: !disabled && openOnHover && !isTouchPressOpen,
		mouseOnly: true,
		move: false,
		handleClose: safePolygon(),
		restMs: delay,
		delay: { close: closeDelay },
		triggerElementRef,
		isActiveTrigger: isTriggerActive
	});
	const getStickIfOpen = useStableCallback(() => store.context.stickIfOpen);
	const click = useClick(store, { stickIfOpen: getStickIfOpen });
	const interactionTypeProps = useOpenMethodTriggerProps(() => store.select("open"), (interactionType) => {
		store.set("openMethod", interactionType);
	});
	const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const { handlePreFocusGuardFocus, handleFocusTargetFocus } = useTriggerFocusGuards(store, triggerElementRef);
	const element = useRenderElement("button", componentProps, {
		state: {
			disabled,
			open: isOpenedByThisTrigger
		},
		ref: [
			buttonRef,
			forwardedRef,
			registerTrigger,
			triggerElementRef
		],
		props: [
			click.reference,
			hoverProps,
			rootTriggerProps,
			interactionTypeProps,
			{
				[CLICK_TRIGGER_IDENTIFIER]: "",
				id: thisTriggerId,
				"aria-haspopup": "dialog",
				"aria-expanded": isOpenedByThisTrigger,
				"aria-controls": popupId
			},
			elementProps,
			getButtonProps
		],
		stateAttributesMapping: isPressOpenedByThisTrigger ? pressableTriggerOpenStateMapping : triggerOpenStateMapping
	});
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		hasFocusGuards && /*#__PURE__*/ jsx(FocusGuard, {
			ref: store.context.beforeTriggerFocusGuardRef,
			onFocus: handlePreFocusGuardFocus
		}),
		element,
		hasFocusGuards && /*#__PURE__*/ jsx(FocusGuard, {
			ref: store.context.triggerFocusTargetRef,
			onFocus: handleFocusTargetFocus
		})
	] });
});
PopoverTrigger.displayName = "PopoverTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/portal/PopoverPortalContext.mjs
const PopoverPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
PopoverPortalContext.displayName = "PopoverPortalContext";
function usePopoverPortalContext() {
	const value = React$1.useContext(PopoverPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(45, "<Popover.Portal> is missing."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverPortal = /*#__PURE__*/ React$1.forwardRef(function PopoverPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	if (!usePopoverRootContext().useState("mounted") && !keepMounted) return null;
	return /*#__PURE__*/ jsx(PopoverPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsx(FloatingPortal, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
PopoverPortal.displayName = "PopoverPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
const PopoverPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
PopoverPositionerContext.displayName = "PopoverPositionerContext";
function usePopoverPositionerContext() {
	const context = React$1.useContext(PopoverPositionerContext);
	if (!context) throw new Error(formatErrorMessage(46, "PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
/**
* Positions the popover against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverPositioner = /*#__PURE__*/ React$1.forwardRef(function PopoverPositioner(componentProps, forwardedRef) {
	const store = usePopoverRootContext();
	const keepMounted = usePopoverPortalContext();
	const nodeId = store.useState("popupNodeId");
	useRegisterPopupNode(nodeId);
	const { element, positioning, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted
	});
	const openReason = store.useState("openChangeReason");
	const triggerElement = store.useState("activeTriggerElement");
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const positionerElement = store.useState("positionerElement");
	const domReference = store.useState("anchorElement");
	useTriggerSwitchTransition({
		store,
		domReference,
		positionerElement,
		open
	});
	const trueModalNonHover = modal === true && openReason !== "trigger-hover";
	useAnchoredPopupScrollLock(open && trueModalNonHover, openMethod === "touch", positionerElement, triggerElement);
	return /*#__PURE__*/ jsxs(PopoverPositionerContext.Provider, {
		value: positioning,
		children: [mounted && trueModalNonHover && /*#__PURE__*/ jsx(InternalBackdrop, {
			inert: inertValue(!open),
			cutout: triggerElement
		}), /*#__PURE__*/ jsx(PopupTreeNode, {
			id: nodeId,
			children: element
		})]
	});
});
PopoverPositioner.displayName = "PopoverPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/utils/closePart.mjs
const ClosePartContext = /*#__PURE__*/ React$1.createContext(void 0);
ClosePartContext.displayName = "ClosePartContext";
function useClosePartCount() {
	const [closePartCount, setClosePartCount] = React$1.useState(0);
	return {
		register: useStableCallback(() => {
			setClosePartCount((count) => count + 1);
			return () => setClosePartCount((count) => count - 1);
		}),
		hasClosePart: closePartCount > 0
	};
}
function useClosePartRegistration() {
	const register = React$1.useContext(ClosePartContext);
	useIsoLayoutEffect(() => register?.(), [register]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
/**
* A container for the popover contents.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverPopup = /*#__PURE__*/ React$1.forwardRef(function PopoverPopup(componentProps, forwardedRef) {
	const { render, className, style, initialFocus, finalFocus, id: idProp, ...elementProps } = componentProps;
	const store = usePopoverRootContext();
	const positioner = usePopoverPositionerContext();
	const insideToolbar = useToolbarRootContext(true) != null;
	const { register: registerClosePart, hasClosePart } = useClosePartCount();
	const open = store.useState("open");
	const openMethod = store.useState("openMethod");
	const instantType = store.useState("instantType");
	const transitionStatus = store.useState("transitionStatus");
	const popupProps = store.useState("popupProps");
	const titleId = store.useState("titleElementId");
	const descriptionId = store.useState("descriptionElementId");
	const modal = store.useState("modal");
	const mounted = store.useState("mounted");
	const openReason = store.useState("openChangeReason");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const defaultPopupId = store.useState("defaultPopupId");
	const disabled = store.useState("disabled");
	const openOnHover = store.useState("openOnHover");
	const closeDelay = store.useState("closeDelay");
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	useHoverPopupInteraction(store, {
		enabled: openOnHover && !disabled,
		closeDelay
	});
	const resolvedInitialFocus = initialFocus === void 0 ? createDefaultInitialFocus(store.context.popupRef) : initialFocus;
	const focusManagerModal = modal !== false && hasClosePart;
	store.useSyncedValue("focusManagerModal", focusManagerModal);
	const setPopupElement = store.useStateSetter("popupElement");
	const state = {
		open,
		side: positioner.side,
		align: positioner.align,
		instant: instantType,
		transitionStatus
	};
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			store.context.popupRef,
			setPopupElement
		],
		props: [
			popupProps,
			{
				id: idProp ?? defaultPopupId,
				role: "dialog",
				...FOCUSABLE_POPUP_PROPS,
				"aria-labelledby": titleId,
				"aria-describedby": descriptionId,
				onKeyDown(event) {
					if (insideToolbar && COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
				}
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupTransitionStateMapping
	});
	return /*#__PURE__*/ jsx(FloatingFocusManager, {
		store,
		openInteractionType: openMethod,
		modal: focusManagerModal,
		disabled: !mounted || openReason === "trigger-hover",
		initialFocus: resolvedInitialFocus,
		returnFocus: finalFocus,
		restoreFocus: "popup",
		getInsideElements: () => [store.context.beforeTriggerFocusGuardRef.current],
		previousFocusableElement: isHTMLElement(activeTriggerElement) ? activeTriggerElement : void 0,
		nextFocusableElement: store.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ jsx(ClosePartContext.Provider, {
			value: registerClosePart,
			children: element
		})
	});
});
PopoverPopup.displayName = "PopoverPopup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/arrow/PopoverArrow.mjs
/**
* Displays an element positioned against the popover anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverArrow = /*#__PURE__*/ React$1.forwardRef(function PopoverArrow(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const open = usePopoverRootContext().useState("open");
	const { arrowRef, side, align, arrowUncentered, arrowStyles } = usePopoverPositionerContext();
	return useRenderElement("div", componentProps, {
		state: {
			open,
			side,
			align,
			uncentered: arrowUncentered
		},
		ref: [forwardedRef, arrowRef],
		props: [{
			style: arrowStyles,
			"aria-hidden": true
		}, elementProps],
		stateAttributesMapping: popupStateMapping
	});
});
PopoverArrow.displayName = "PopoverArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/backdrop/PopoverBackdrop.mjs
/**
* An overlay displayed beneath the popover.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverBackdrop = /*#__PURE__*/ React$1.forwardRef(function PopoverBackdrop(props, forwardedRef) {
	const { render, className, style, ...elementProps } = props;
	const store = usePopoverRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const transitionStatus = store.useState("transitionStatus");
	const openReason = store.useState("openChangeReason");
	return useRenderElement("div", props, {
		state: {
			open,
			transitionStatus
		},
		ref: forwardedRef,
		props: [{
			role: "presentation",
			hidden: !mounted,
			style: {
				pointerEvents: openReason === "trigger-hover" ? "none" : void 0,
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, elementProps],
		stateAttributesMapping: popupTransitionStateMapping
	});
});
PopoverBackdrop.displayName = "PopoverBackdrop";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/title/PopoverTitle.mjs
/**
* A heading that labels the popover.
* Renders an `<h2>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverTitle = /*#__PURE__*/ React$1.forwardRef(function PopoverTitle(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const store = usePopoverRootContext();
	const setTitleId = useStoreIdSetter(store, "titleElementId");
	const id = useRegisteredLabelId(componentProps, setTitleId);
	return useRenderElement("h2", componentProps, {
		ref: forwardedRef,
		props: [{ id }, elementProps]
	});
});
PopoverTitle.displayName = "PopoverTitle";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/description/PopoverDescription.mjs
/**
* A paragraph with additional information about the popover.
* Renders a `<p>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverDescription = /*#__PURE__*/ React$1.forwardRef(function PopoverDescription(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const store = usePopoverRootContext();
	const setDescriptionId = useStoreIdSetter(store, "descriptionElementId");
	const id = useRegisteredLabelId(componentProps, setDescriptionId);
	return useRenderElement("p", componentProps, {
		ref: forwardedRef,
		props: [{ id }, elementProps]
	});
});
PopoverDescription.displayName = "PopoverDescription";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/close/PopoverClose.mjs
/**
* A button that closes the popover.
* Renders a `<button>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverClose = /*#__PURE__*/ React$1.forwardRef(function PopoverClose(componentProps, forwardedRef) {
	const { render, className, style, disabled = false, nativeButton = true, ...elementProps } = componentProps;
	const { buttonRef, getButtonProps } = useButton({
		disabled,
		focusableWhenDisabled: false,
		native: nativeButton
	});
	const store = usePopoverRootContext();
	useClosePartRegistration();
	return useRenderElement("button", componentProps, {
		ref: [forwardedRef, buttonRef],
		props: [
			{ onClick(event) {
				store.setOpen(false, createChangeEventDetails(closePress, event.nativeEvent));
			} },
			elementProps,
			getButtonProps
		]
	});
});
PopoverClose.displayName = "PopoverClose";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/popover/viewport/PopoverViewport.mjs
/**
* A viewport for displaying content transitions.
* This component is only required if one popup can be opened by multiple triggers, its content
* changes based on the trigger, and switching between them is animated.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
const PopoverViewport = /*#__PURE__*/ React$1.forwardRef(function PopoverViewport(componentProps, forwardedRef) {
	const { render, className, style, children, ...elementProps } = componentProps;
	const store = usePopoverRootContext();
	const { side } = usePopoverPositionerContext();
	const instantType = store.useState("instantType");
	const { children: childrenToRender, state: viewportState } = usePopupViewport({
		store,
		side,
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
PopoverViewport.displayName = "PopoverViewport";
//#endregion
export { PopoverBackdrop as a, PopoverPositioner as c, PopoverRoot as d, createNullPopoverStore as f, PopoverTitle as i, PopoverPortal as l, PopoverClose as n, PopoverArrow as o, PopoverDescription as r, PopoverPopup as s, PopoverViewport as t, PopoverTrigger as u };
