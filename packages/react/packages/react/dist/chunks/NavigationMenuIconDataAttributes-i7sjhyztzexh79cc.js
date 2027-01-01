"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { i as mergeProps, n as useRenderElement, o as EMPTY_ARRAY, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { c as DROPDOWN_COLLISION_AVOIDANCE, d as ownerVisuallyHidden, f as FocusGuard, p as PopupTriggerMap, t as FloatingPortal, u as POPUP_COLLISION_AVOIDANCE } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { E as isHTMLElement, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, H as getTarget, U as ownerDocument, V as contains, a as getPreviousTabbable, i as getNextTabbable, j as stopEvent, n as enableFocusInside, o as getTabbableNearElement, s as isOutsideEvent, t as disableFocusInside, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { t as mergeCleanups } from "./mergeCleanups-krc2kpwtm4pci3mu.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, N as triggerHover, P as triggerPress, S as listNavigation, T as outsidePress, d as imperativeAction, u as focusOut, x as linkPress } from "./reason-parts-obo7xu8zj57hocn5.js";
import { _ as endingStyle$3, a as usePopupParentNodeId, b as startingStyle$3, d as popupTransitionStateMapping, f as pressableTriggerOpenStateMapping, g as closed$5, h as anchorHidden$2, i as usePopupNodeId, m as align$3, o as usePopupTree, p as triggerOpenStateMapping, r as PopupTreeNode, t as PopupTree, u as popupStateMapping, v as open$5, y as side$3 } from "./PopupTree-dmkkjk0jf5miyztl.js";
import "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { f as popupOpen$2, p as pressed$1 } from "./element-k80ketbe1h0qw4wf.js";
import { n as useDismiss, t as useUnmountAfterClose } from "./useUnmountAfterClose-muu7g6tmcyl00on7.js";
import { t as useId$1 } from "./useId-oqsxe8jrj562gzaa.js";
import { n as useAnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { n as useAnimationsFinished, t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { i as safePolygon, n as useHoverTriggerInteraction, r as getHoverIntent, t as useHoverPopupInteraction } from "./useHoverPopupInteraction-cydu2w2u0vixfji0.js";
import { n as getDisabledMountTransitionStyles, r as useAnchorPositioning, t as usePositioner } from "./usePositioner-nhlcaem06urwa0ol.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { n as FloatingRootStore, t as useFloatingRootStore } from "./useFloatingRootStore-eho6hl89iwx9fb4v.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { t as getCssDimensions } from "./getCssDimensions-1u390dtaifarv9up.js";
import { t as adaptiveOrigin } from "./adaptiveOriginMiddleware-l95t8obzw2l2m50n.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { t as useClick } from "./useClick-cl4dvvc7oiq3tgod.js";
import { t as CompositeRoot } from "./CompositeRoot-hxpuxg2qbj4dcayy.js";
import { t as CompositeItem } from "./CompositeItem-bqx6c1qq5kmc0iqg.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/root/NavigationMenuRootContext.mjs
const NavigationMenuRootContext = /*#__PURE__*/ React$1.createContext(void 0);
NavigationMenuRootContext.displayName = "NavigationMenuRootContext";
NavigationMenuRootContext.displayName = "NavigationMenuRootContext";
function useNavigationMenuRootContext(optional) {
	const context = React$1.useContext(NavigationMenuRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(41, "NavigationMenuRootContext is missing. Navigation Menu parts must be placed within <NavigationMenu.Root>."));
	return context;
}
const NavigationMenuTreeContext = /*#__PURE__*/ React$1.createContext(void 0);
NavigationMenuTreeContext.displayName = "NavigationMenuTreeContext";
function useNavigationMenuTreeContext() {
	return React$1.useContext(NavigationMenuTreeContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/root/NavigationMenuRoot.mjs
const blockedReturnFocusReasons = /* @__PURE__ */ new Set([
	triggerHover,
	outsidePress,
	focusOut
]);
/**
* Groups all parts of the navigation menu.
* Renders a `<nav>` element at the root, or `<div>` element when nested.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuRoot = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuRoot(componentProps, forwardedRef) {
	const { defaultValue = null, value: valueParam, onValueChange, actionsRef, delay = 50, closeDelay = 50, orientation = "horizontal", onOpenChangeComplete, className, render, style, ...elementProps } = componentProps;
	const parentRootContext = useNavigationMenuRootContext(true);
	const nested = parentRootContext != null;
	const popupParentNodeId = usePopupParentNodeId();
	const [value, setValueUnwrapped] = useControlled({
		controlled: valueParam,
		default: defaultValue,
		name: "NavigationMenu",
		state: "value"
	});
	const open = value != null;
	const closeReasonRef = React$1.useRef(void 0);
	const rootRef = React$1.useRef(null);
	const [positionerElement, setPositionerElement] = React$1.useState(null);
	const [popupElement, setPopupElement] = React$1.useState(null);
	const [viewportElement, setViewportElement] = React$1.useState(null);
	const [viewportTargetElement, setViewportTargetElement] = React$1.useState(null);
	const [activationDirection, setActivationDirection] = React$1.useState(null);
	const [floatingRootStore, setFloatingRootStore] = React$1.useState(void 0);
	const [viewportInert, setViewportInert] = React$1.useState(false);
	const prevTriggerElementRef = React$1.useRef(null);
	const currentContentRef = React$1.useRef(null);
	const beforeInsideRef = React$1.useRef(null);
	const afterInsideRef = React$1.useRef(null);
	const beforeOutsideRef = React$1.useRef(null);
	const afterOutsideRef = React$1.useRef(null);
	const [preventUnmountOnClose, setPreventUnmountOnClose] = React$1.useState(false);
	const { mounted, transitionStatus, preventUnmountingOnClose, forceUnmount: handleUnmount } = useUnmountAfterClose({
		open,
		ref: { current: popupElement },
		preventUnmountOnClose,
		setPreventUnmountOnClose,
		onUnmount() {
			const doc = ownerDocument(rootRef.current);
			const activeEl = activeElement(doc);
			if (!blockedReturnFocusReasons.has(closeReasonRef.current) && isHTMLElement(prevTriggerElementRef.current) && (activeEl === ownerDocument(popupElement).body || contains(popupElement, activeEl)) && popupElement) {
				prevTriggerElementRef.current.focus({ preventScroll: true });
				prevTriggerElementRef.current = void 0;
			}
			onOpenChangeComplete?.(false);
			setActivationDirection(null);
			setFloatingRootStore(void 0);
			currentContentRef.current = null;
			closeReasonRef.current = void 0;
		}
	});
	useOpenChangeComplete({
		enabled: mounted && !open && !preventUnmountingOnClose,
		open,
		ref: { current: viewportTargetElement },
		onComplete() {
			if (!open) handleUnmount();
		}
	});
	React$1.useEffect(() => {
		setViewportInert(false);
	}, [value]);
	const setValue = useStableCallback((nextValue, eventDetails) => {
		if (nextValue == null) closeReasonRef.current = eventDetails.reason;
		const changeEventDetails = eventDetails;
		let unmountPrevented = false;
		changeEventDetails.preventUnmountOnClose = () => {
			unmountPrevented = true;
		};
		if (nextValue !== value) onValueChange?.(nextValue, changeEventDetails);
		if (eventDetails.isCanceled) return;
		if (nextValue == null) {
			if (value != null) setPreventUnmountOnClose(unmountPrevented);
			setActivationDirection(null);
			setFloatingRootStore(void 0);
		}
		setValueUnwrapped(nextValue);
		if (parentRootContext && nextValue == null && eventDetails.reason === "link-press") parentRootContext.setValue(null, eventDetails);
	});
	React$1.useImperativeHandle(actionsRef, () => ({
		unmount: handleUnmount,
		close: () => setValue(null, createChangeEventDetails(imperativeAction))
	}), [handleUnmount, setValue]);
	const contextActivationDirection = open ? activationDirection : null;
	const contextValue = React$1.useMemo(() => ({
		open,
		value,
		setValue,
		mounted,
		transitionStatus,
		positionerElement,
		setPositionerElement,
		popupElement,
		setPopupElement,
		viewportElement,
		setViewportElement,
		viewportTargetElement,
		setViewportTargetElement,
		activationDirection: contextActivationDirection,
		setActivationDirection,
		floatingRootStore,
		setFloatingRootStore,
		currentContentRef,
		nested,
		rootRef,
		beforeInsideRef,
		afterInsideRef,
		beforeOutsideRef,
		afterOutsideRef,
		prevTriggerElementRef,
		delay,
		closeDelay,
		orientation,
		viewportInert,
		setViewportInert
	}), [
		open,
		value,
		setValue,
		mounted,
		transitionStatus,
		positionerElement,
		popupElement,
		viewportElement,
		viewportTargetElement,
		contextActivationDirection,
		floatingRootStore,
		nested,
		delay,
		closeDelay,
		orientation,
		viewportInert
	]);
	const jsx$1 = /*#__PURE__*/ jsx(NavigationMenuRootContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ jsx(TreeContext, {
			componentProps,
			elementProps,
			forwardedRef
		})
	});
	return nested || popupParentNodeId != null ? jsx$1 : /*#__PURE__*/ jsx(PopupTree, { children: jsx$1 });
});
NavigationMenuRoot.displayName = "NavigationMenuRoot";
function TreeContext(props) {
	const nodeId = usePopupNodeId();
	const { rootRef, nested, open } = useNavigationMenuRootContext();
	const state = {
		open,
		nested
	};
	const element = useRenderElement(nested ? "div" : "nav", props.componentProps, {
		state,
		ref: [props.forwardedRef, rootRef],
		props: props.elementProps
	});
	return /*#__PURE__*/ jsx(NavigationMenuTreeContext.Provider, {
		value: nodeId,
		children: /*#__PURE__*/ jsx(PopupTreeNode, {
			id: nodeId,
			children: element
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/utils/constants.mjs
const NAVIGATION_MENU_TRIGGER_IDENTIFIER = "data-base-ui-navigation-menu-trigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/list/NavigationMenuDismissContext.mjs
const NavigationMenuDismissContext = /*#__PURE__*/ React$1.createContext(void 0);
NavigationMenuDismissContext.displayName = "NavigationMenuDismissContext";
function useNavigationMenuDismissContext() {
	return React$1.useContext(NavigationMenuDismissContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/floating-root/getEmptyRootStore.mjs
/**
* Creates a closed `FloatingRootStore` with no anchor or elements, for parts that need a store
* before the real one exists, such as a Navigation Menu positioner whose item hasn't opened yet.
*/
function getEmptyRootStore() {
	return new FloatingRootStore({
		open: false,
		positionerElement: null,
		anchorElement: null,
		triggerElements: new PopupTriggerMap(),
		defaultPopupId: void 0,
		onOpenChange: void 0
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/list/NavigationMenuList.mjs
/**
* Contains a list of navigation menu items.
* Renders a `<ul>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuList = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuList(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { orientation, open, floatingRootStore, positionerElement, value, closeDelay, viewportElement, nested } = useNavigationMenuRootContext();
	const fallbackStore = React$1.useMemo(() => getEmptyRootStore(), []);
	const store = floatingRootStore || fallbackStore;
	const interactionsEnabled = positionerElement != null || value == null;
	useHoverPopupInteraction(store, {
		enabled: Boolean(floatingRootStore) && (positionerElement != null || viewportElement != null || value == null),
		closeDelay
	});
	const dismiss = useDismiss(store, {
		enabled: interactionsEnabled,
		outsidePressEvent: "intentional",
		outsidePress(event) {
			const target = getTarget(event);
			return closest(target, `[${NAVIGATION_MENU_TRIGGER_IDENTIFIER}]`) === null;
		}
	});
	const dismissProps = floatingRootStore ? dismiss : void 0;
	const state = { open };
	const defaultProps = nested ? EMPTY_OBJECT : { onKeyDown(event) {
		if (orientation === "horizontal" && (event.key === "ArrowLeft" || event.key === "ArrowRight") || orientation === "vertical" && (event.key === "ArrowUp" || event.key === "ArrowDown")) event.stopPropagation();
	} };
	const props = [
		dismissProps?.floating || EMPTY_OBJECT,
		defaultProps,
		elementProps
	];
	const element = useRenderElement("ul", componentProps, {
		state,
		ref: forwardedRef,
		props,
		enabled: nested
	});
	return /*#__PURE__*/ jsx(NavigationMenuDismissContext.Provider, {
		value: dismissProps,
		children: nested ? element : /*#__PURE__*/ jsx(CompositeRoot, {
			render,
			className,
			style,
			state,
			refs: [forwardedRef],
			props,
			loopFocus: false,
			orientation,
			tag: "ul"
		})
	});
});
NavigationMenuList.displayName = "NavigationMenuList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/item/NavigationMenuItemContext.mjs
const NavigationMenuItemContext = /*#__PURE__*/ React$1.createContext(void 0);
NavigationMenuItemContext.displayName = "NavigationMenuItemContext";
function useNavigationMenuItemContext() {
	const value = React$1.useContext(NavigationMenuItemContext);
	if (!value) throw new Error(formatErrorMessage(39, "NavigationMenuItem parts must be used within a <NavigationMenu.Item>."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/item/NavigationMenuItem.mjs
/**
* An individual navigation menu item.
* Renders a `<li>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuItem = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuItem(componentProps, forwardedRef) {
	const { render, className, style, value: valueProp, ...elementProps } = componentProps;
	const fallbackValue = useBaseUiId();
	const value = valueProp ?? fallbackValue;
	const element = useRenderElement("li", componentProps, {
		ref: forwardedRef,
		props: elementProps
	});
	const contextValue = React$1.useMemo(() => ({ value }), [value]);
	return /*#__PURE__*/ jsx(NavigationMenuItemContext.Provider, {
		value: contextValue,
		children: element
	});
});
NavigationMenuItem.displayName = "NavigationMenuItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/content/NavigationMenuContentDataAttributes.mjs
var NavigationMenuContentDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection,
	closed: () => closed$4,
	endingStyle: () => endingStyle$2,
	open: () => open$4,
	startingStyle: () => startingStyle$2
});
/**
* Present when the popup is open.
*/
const open$4 = open$5;
/**
* Present when the popup is closed.
*/
const closed$4 = closed$5;
/**
* Present when the content begins animating in.
*/
const startingStyle$2 = startingStyle$3;
/**
* Present when the content is animating out.
*/
const endingStyle$2 = endingStyle$3;
/**
* Which direction another trigger was activated from.
* @type {'left' | 'right' | 'up' | 'down'}
*/
const activationDirection = "data-activation-direction";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/content/NavigationMenuContent.mjs
const stateAttributesMapping = {
	...popupTransitionStateMapping,
	activationDirection(value) {
		if (!value) return null;
		return { [activationDirection]: value };
	}
};
/**
* A container for the content of the navigation menu item that is moved into the popup
* when the item is active.
* Renders a `<div>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuContent = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuContent(componentProps, forwardedRef) {
	const { render, className, style, keepMounted = false, ...elementProps } = componentProps;
	const { mounted: popupMounted, viewportElement, value, activationDirection, currentContentRef, viewportTargetElement } = useNavigationMenuRootContext();
	const { value: itemValue } = useNavigationMenuItemContext();
	const nodeId = useNavigationMenuTreeContext();
	const open = popupMounted && value === itemValue;
	const ref = React$1.useRef(null);
	const [hasMountedInPortal, setHasMountedInPortal] = React$1.useState(false);
	const [focusInside, setFocusInside] = React$1.useState(false);
	const { mounted, setMounted, transitionStatus } = useTransitionStatus(open);
	if (mounted && !popupMounted) setMounted(false);
	useOpenChangeComplete({
		ref,
		open,
		onComplete() {
			if (!open) setMounted(false);
		}
	});
	useIsoLayoutEffect(() => {
		if (open && ref.current) currentContentRef.current = ref.current;
	}, [open, currentContentRef]);
	const state = {
		open,
		transitionStatus,
		activationDirection
	};
	const handleCurrentContentRef = useStableCallback((node) => {
		if (node && open) currentContentRef.current = node;
	});
	const commonProps = {
		onFocus(event) {
			if (getTarget(event.nativeEvent)?.hasAttribute("data-base-ui-focus-guard")) return;
			setFocusInside(true);
		},
		onBlur(event) {
			if (!contains(event.currentTarget, event.relatedTarget)) setFocusInside(false);
		}
	};
	const defaultProps = !open && mounted ? {
		style: {
			position: "absolute",
			top: 0,
			left: 0
		},
		inert: inertValue(!focusInside),
		...commonProps
	} : commonProps;
	const portalContainer = viewportTargetElement || viewportElement;
	const hidden = keepMounted && !mounted;
	const shouldRenderInline = keepMounted && !portalContainer && !hasMountedInPortal;
	if (keepMounted && portalContainer && !hasMountedInPortal) setHasMountedInPortal(true);
	if (shouldRenderInline) return /*#__PURE__*/ jsx(CompositeRoot, {
		render,
		className,
		style,
		state,
		refs: [forwardedRef],
		props: [
			defaultProps,
			{ hidden: true },
			elementProps
		],
		stateAttributesMapping
	});
	if (!portalContainer || !mounted && !keepMounted) return null;
	return /*#__PURE__*/ ReactDOM.createPortal(/*#__PURE__*/ jsx(PopupTreeNode, {
		id: nodeId,
		children: /*#__PURE__*/ jsx(CompositeRoot, {
			render,
			className,
			style,
			state,
			refs: [
				forwardedRef,
				ref,
				handleCurrentContentRef
			],
			props: [
				defaultProps,
				hidden ? { hidden: true } : EMPTY_OBJECT,
				elementProps
			],
			stateAttributesMapping
		})
	}), portalContainer);
});
NavigationMenuContent.displayName = "NavigationMenuContent";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/utils/useFocusOutClose.mjs
/**
* Returns a blur handler for triggers and links that closes the menu when focus leaves it.
*/
function useFocusOutClose() {
	const { setValue, popupElement, positionerElement, rootRef } = useNavigationMenuRootContext();
	const nodeId = useNavigationMenuTreeContext();
	const tree = usePopupTree();
	return function handleBlur(event) {
		const relatedTarget = event.relatedTarget;
		if (positionerElement && popupElement && !contains(popupElement, event.currentTarget) && !contains(popupElement, relatedTarget) && !contains(rootRef.current, relatedTarget) && !tree?.descendantContains(nodeId, relatedTarget)) setValue(null, createChangeEventDetails(focusOut, event.nativeEvent));
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/trigger/NavigationMenuTrigger.mjs
/**
* Opens the navigation menu popup when hovered or clicked, revealing the
* associated content.
* Renders a `<button>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuTrigger = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuTrigger(componentProps, forwardedRef) {
	const { render, className, style, nativeButton = true, disabled = false, ...elementProps } = componentProps;
	const { value, setValue, mounted, open, positionerElement, setActivationDirection, setFloatingRootStore, popupElement, viewportElement, rootRef, beforeOutsideRef, afterOutsideRef, afterInsideRef, beforeInsideRef, prevTriggerElementRef, delay, closeDelay, orientation, setViewportInert, nested } = useNavigationMenuRootContext();
	const { value: itemValue } = useNavigationMenuItemContext();
	const nodeId = useNavigationMenuTreeContext();
	const handleBlur = useFocusOutClose();
	const dismissProps = useNavigationMenuDismissContext();
	const direction = useDirection();
	const stickIfOpenTimeout = useTimeout();
	const [triggerElement, setTriggerElement] = React$1.useState(null);
	const [stickIfOpen, setStickIfOpen] = React$1.useState(true);
	const [pointerType, setPointerType] = React$1.useState("");
	const triggerElementRef = React$1.useRef(null);
	const isActiveItem = open && value === itemValue;
	const interactionsEnabled = (positionerElement != null || value == null) && !disabled;
	const hoverPopupElement = positionerElement || viewportElement;
	const hoverInteractionsEnabled = (hoverPopupElement != null || value == null) && !disabled;
	React$1.useEffect(() => {
		if (!open) {
			stickIfOpenTimeout.clear();
			setPointerType("");
		}
	}, [stickIfOpenTimeout, open]);
	function handleOpenChange(nextOpen, eventDetails) {
		const isHover = eventDetails.reason === triggerHover;
		if (!interactionsEnabled || pointerType === "touch" && isHover || !nextOpen && value !== itemValue) return;
		function changeState() {
			if (isHover) {
				setStickIfOpen(true);
				stickIfOpenTimeout.start(500, () => {
					setStickIfOpen(false);
				});
			}
			setValue(nextOpen ? itemValue : null, eventDetails);
			if (!nextOpen) setPointerType("");
		}
		if (isHover) ReactDOM.flushSync(changeState);
		else changeState();
	}
	const floatingRootStore = useFloatingRootStore({
		open,
		onOpenChange: handleOpenChange,
		elements: {
			anchor: triggerElement,
			positionerElement: hoverPopupElement
		},
		nodeId
	});
	const hoverIntent = getHoverIntent(floatingRootStore);
	const shouldBlockSafePolygonPointerEvents = pointerType !== "touch";
	React$1.useEffect(() => {
		if (!open) {
			floatingRootStore.context.openEvent = void 0;
			hoverIntent.reset();
			hoverIntent.cancelPendingOpen();
		}
		return hoverIntent.restoreOutsidePointerEvents;
	}, [
		floatingRootStore,
		hoverIntent,
		open
	]);
	const getInlineHandleCloseContext = useStableCallback(() => {
		const anchor = triggerElementRef.current;
		if (!nested || positionerElement || !anchor || !hoverPopupElement) return null;
		return {
			placement: getPlacementFromElements(anchor, hoverPopupElement),
			elements: {
				domReference: anchor,
				floating: hoverPopupElement
			}
		};
	});
	function getScope() {
		if (nested && positionerElement) return null;
		return closest(triggerElementRef.current, "ul");
	}
	const hoverProps = useHoverTriggerInteraction(floatingRootStore, {
		enabled: hoverInteractionsEnabled,
		move: false,
		handleClose: safePolygon({
			blockPointerEvents: shouldBlockSafePolygonPointerEvents,
			getScope
		}),
		restMs: mounted && positionerElement ? 0 : delay,
		delay: { close: closeDelay },
		triggerElementRef,
		getHandleCloseContext: getInlineHandleCloseContext
	});
	const click = useClick(floatingRootStore, {
		enabled: interactionsEnabled,
		stickIfOpen,
		toggle: isActiveItem
	});
	const referenceProps = React$1.useMemo(() => mergeProps(click.reference, hoverProps), [click.reference, hoverProps]);
	useIsoLayoutEffect(() => {
		if (isActiveItem) {
			setFloatingRootStore(floatingRootStore);
			prevTriggerElementRef.current = triggerElement;
		}
	}, [
		isActiveItem,
		floatingRootStore,
		setFloatingRootStore,
		prevTriggerElementRef,
		triggerElement
	]);
	function handleOpenEvent(event) {
		if (disabled) return;
		ReactDOM.flushSync(() => {
			const currentTarget = event.currentTarget;
			const prevTriggerRect = prevTriggerElementRef.current?.getBoundingClientRect();
			if (mounted && prevTriggerRect && triggerElement) {
				const nextTriggerRect = triggerElement.getBoundingClientRect();
				if (orientation === "horizontal" && nextTriggerRect.left !== prevTriggerRect.left) setActivationDirection(nextTriggerRect.left > prevTriggerRect.left ? "right" : "left");
				else if (orientation === "vertical" && nextTriggerRect.top !== prevTriggerRect.top) setActivationDirection(nextTriggerRect.top > prevTriggerRect.top ? "down" : "up");
			}
			if (event.type !== "click" && value != null) floatingRootStore.context.openEvent = void 0;
			if (pointerType === "touch" && event.type !== "click") return;
			if (value != null && event.type !== "keydown") setValue(itemValue, createChangeEventDetails(event.type === "mouseenter" ? triggerHover : triggerPress, event.nativeEvent));
			if (event.type === "mouseenter" && shouldBlockSafePolygonPointerEvents && (!nested || !positionerElement) && hoverPopupElement) {
				const applyPointerEventsMutation = () => {
					const scopeElement = getScope() ?? currentTarget.ownerDocument.body;
					hoverIntent.blockOutsidePointerEvents({
						scopeElement,
						triggerElement: currentTarget,
						positionerElement: hoverPopupElement
					});
				};
				if (value != null && value !== itemValue) queueMicrotask(applyPointerEventsMutation);
				else applyPointerEventsMutation();
			}
		});
	}
	const state = {
		open: isActiveItem,
		disabled
	};
	function handleSetPointerType(event) {
		setPointerType(event.pointerType);
	}
	const defaultProps = {
		tabIndex: 0,
		onMouseEnter: handleOpenEvent,
		onClick: handleOpenEvent,
		onPointerEnter: handleSetPointerType,
		onPointerDown(event) {
			handleSetPointerType(event);
			hoverIntent.restoreOutsidePointerEvents();
		},
		"aria-expanded": isActiveItem,
		"aria-controls": isActiveItem ? popupElement?.id : void 0,
		[NAVIGATION_MENU_TRIGGER_IDENTIFIER]: "",
		onFocus() {
			if (isActiveItem) setViewportInert(false);
		},
		onMouseLeave() {
			if (value == null) hoverIntent.restoreOutsidePointerEvents();
		},
		onKeyDown(event) {
			if (nested) return;
			const verticalOpenKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			const openHorizontal = orientation === "horizontal" && event.key === "ArrowDown";
			const openVertical = orientation === "vertical" && event.key === verticalOpenKey;
			if (openHorizontal || openVertical) {
				setValue(itemValue, createChangeEventDetails(listNavigation, event.nativeEvent));
				handleOpenEvent(event);
				stopEvent(event);
			}
		},
		onBlur: handleBlur
	};
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled: true,
		native: nativeButton
	});
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [/*#__PURE__*/ jsx(CompositeItem, {
		tag: "button",
		render,
		className,
		style,
		state,
		stateAttributesMapping: pressableTriggerOpenStateMapping,
		refs: [
			forwardedRef,
			triggerElementRef,
			setTriggerElement,
			buttonRef
		],
		props: [
			referenceProps,
			dismissProps?.reference || EMPTY_ARRAY,
			defaultProps,
			elementProps,
			getButtonProps
		]
	}), isActiveItem && /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		/*#__PURE__*/ jsx(FocusGuard, {
			ref: beforeOutsideRef,
			onFocus: (event) => {
				if (hoverPopupElement && isOutsideEvent(event, hoverPopupElement)) beforeInsideRef.current?.focus();
				else getPreviousTabbable(triggerElement)?.focus();
			}
		}),
		/*#__PURE__*/ jsx("span", {
			"aria-owns": viewportElement?.id,
			style: ownerVisuallyHidden
		}),
		/*#__PURE__*/ jsx(FocusGuard, {
			ref: afterOutsideRef,
			onFocus: (event) => {
				if (hoverPopupElement && isOutsideEvent(event, hoverPopupElement)) {
					ReactDOM.flushSync(() => {
						setViewportInert(false);
					});
					(afterInsideRef.current || triggerElement)?.focus();
				} else {
					let nextTabbable = getNextTabbable(triggerElement);
					if (nested && !positionerElement && hoverPopupElement && nextTabbable && contains(hoverPopupElement, nextTabbable)) nextTabbable = getTabbableNearElement(afterInsideRef.current, 1);
					nextTabbable?.focus();
					if ((!nested || positionerElement) && !contains(rootRef.current, nextTabbable)) setValue(null, createChangeEventDetails("focus-out", event.nativeEvent));
				}
			}
		})
	] })] });
});
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";
function getPlacementFromElements(anchorElement, positionerElement) {
	const reference = anchorElement.getBoundingClientRect();
	const floating = positionerElement.getBoundingClientRect();
	const deltaX = floating.left + floating.width / 2 - (reference.left + reference.width / 2);
	const deltaY = floating.top + floating.height / 2 - (reference.top + reference.height / 2);
	if (Math.abs(deltaX) >= Math.abs(deltaY)) return deltaX >= 0 ? "right" : "left";
	return deltaY >= 0 ? "bottom" : "top";
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/portal/NavigationMenuPortalContext.mjs
const NavigationMenuPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
NavigationMenuPortalContext.displayName = "NavigationMenuPortalContext";
function useNavigationMenuPortalContext() {
	const value = React$1.useContext(NavigationMenuPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(40, "<NavigationMenu.Portal> is missing."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/portal/NavigationMenuPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuPortal = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	const { mounted } = useNavigationMenuRootContext();
	if (!mounted && !keepMounted) return null;
	return /*#__PURE__*/ jsx(NavigationMenuPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsx(FloatingPortal, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
NavigationMenuPortal.displayName = "NavigationMenuPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositionerContext.mjs
const NavigationMenuPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
NavigationMenuPositionerContext.displayName = "NavigationMenuPositionerContext";
function useNavigationMenuPositionerContext(optional = false) {
	const context = React$1.useContext(NavigationMenuPositionerContext);
	if (!context && !optional) throw new Error(formatErrorMessage(42, "NavigationMenuPositionerContext is missing. NavigationMenuPositioner parts must be placed within <NavigationMenu.Positioner>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/popup/NavigationMenuPopupCssVars.mjs
var NavigationMenuPopupCssVars_exports = /* @__PURE__ */ __exportAll({
	popupHeight: () => popupHeight,
	popupWidth: () => popupWidth
});
/**
* The fixed width of the popup element.
* @type {number}
*/
const popupWidth = "--popup-width";
/**
* The fixed height of the popup element.
* @type {number}
*/
const popupHeight = "--popup-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositionerCssVars.mjs
var NavigationMenuPositionerCssVars_exports = /* @__PURE__ */ __exportAll({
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
* The fixed width of the positioner element.
* @type {number}
*/
const positionerWidth = "--positioner-width";
/**
* The fixed height of the positioner element.
* @type {number}
*/
const positionerHeight = "--positioner-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/utils/setSharedFixedSize.mjs
function setPopupSize(popup, width, height) {
	popup.style.setProperty(popupWidth, `${width}px`);
	popup.style.setProperty(popupHeight, `${height}px`);
}
function setPositionerSize(positioner, width, height) {
	positioner.style.setProperty(positionerWidth, `${width}px`);
	positioner.style.setProperty(positionerHeight, `${height}px`);
}
function setSharedFixedSize(popup, positioner, width, height) {
	setPopupSize(popup, width, height);
	setPositionerSize(positioner, width, height);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/popup/useNavigationMenuPopupSize.mjs
const EMPTY_SIZE = {
	width: 0,
	height: 0
};
/**
* Owns the popup and positioner size variables for the whole navigation menu.
* The popup is shared by every item, so a single owner runs one size transition at a time:
* starting a new transition (value switch, content mutation, window resize or close) cancels
* the pending work of the previous one.
*/
function useNavigationMenuPopupSize(parameters) {
	const { open, value, mounted, transitionStatus, contentRef } = parameters;
	const [popupElement, setPopupElement] = React$1.useState(null);
	const [positionerElement, setPositionerElement] = React$1.useState(null);
	const sizeFrame = useAnimationFrame();
	const mutationFrame = useAnimationFrame();
	const resizeFrame = useAnimationFrame();
	const runOnceAnimationsFinish = useAnimationsFinished(popupElement);
	const renderedSizeRef = React$1.useRef(EMPTY_SIZE);
	const autoSizeResetRef = React$1.useRef(null);
	const cancelPendingWork = useStableCallback(() => {
		sizeFrame.cancel();
		mutationFrame.cancel();
		autoSizeResetRef.current?.abort();
		autoSizeResetRef.current = null;
	});
	function scheduleAutoSizeReset(popup) {
		const abortController = new AbortController();
		autoSizeResetRef.current = abortController;
		runOnceAnimationsFinish(() => {
			autoSizeResetRef.current = null;
			applyAutoSize(popup);
		}, abortController.signal);
	}
	const transitionToContentSize = useStableCallback((popup, positioner, from) => {
		cancelPendingWork();
		const measured = measureWithoutFixedSizes(popup, positioner);
		const target = {
			width: measured.width || renderedSizeRef.current.width,
			height: measured.height || renderedSizeRef.current.height
		};
		const start = from.width === 0 || from.height === 0 ? target : from;
		setPopupSize(popup, start.width, start.height);
		setPositionerSize(positioner, target.width, target.height);
		sizeFrame.request(() => {
			setPopupSize(popup, target.width, target.height);
			scheduleAutoSizeReset(popup);
		});
	});
	const transitionInterruptedMutation = useStableCallback((popup, positioner, from) => {
		cancelPendingWork();
		if (from.width === 0 || from.height === 0) return;
		setSharedFixedSize(popup, positioner, from.width, from.height);
		mutationFrame.request(() => {
			mutationFrame.request(() => {
				const measured = measureWithoutFixedSizes(popup, positioner);
				const target = {
					width: measured.width || from.width,
					height: measured.height || from.height
				};
				setSharedFixedSize(popup, positioner, from.width, from.height);
				sizeFrame.request(() => {
					setSharedFixedSize(popup, positioner, target.width, target.height);
					scheduleAutoSizeReset(popup);
				});
			});
		});
	});
	const syncToContentSize = useStableCallback((popup, positioner) => {
		cancelPendingWork();
		const measured = measureWithoutFixedSizes(popup, positioner);
		if (measured.width === 0 || measured.height === 0) return;
		renderedSizeRef.current = measured;
		applyAutoSize(popup);
		setPositionerSize(positioner, measured.width, measured.height);
	});
	useIsoLayoutEffect(() => {
		if (mounted) return;
		renderedSizeRef.current = EMPTY_SIZE;
		if (popupElement && positionerElement) clearFixedSizes(popupElement, positionerElement);
	}, [
		mounted,
		popupElement,
		positionerElement
	]);
	useIsoLayoutEffect(() => {
		if (!popupElement || typeof ResizeObserver !== "function") return;
		const resizeObserver = new ResizeObserver(() => {
			renderedSizeRef.current = {
				width: popupElement.offsetWidth,
				height: popupElement.offsetHeight
			};
		});
		resizeObserver.observe(popupElement);
		return () => {
			resizeObserver.disconnect();
		};
	}, [popupElement]);
	const sizedValueRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		if (!open || !popupElement || !positionerElement) {
			sizedValueRef.current = null;
			return;
		}
		const contentReplaced = sizedValueRef.current != null && sizedValueRef.current !== value;
		sizedValueRef.current = value;
		const currentSize = getCurrentSize(popupElement, contentReplaced ? renderedSizeRef.current : null);
		transitionToContentSize(popupElement, positionerElement, currentSize);
	}, [
		open,
		value,
		transitionStatus,
		popupElement,
		positionerElement,
		transitionToContentSize
	]);
	useIsoLayoutEffect(() => {
		if (open || !positionerElement || !popupElement) return;
		cancelPendingWork();
		const { style } = positionerElement;
		const positionerWidth$1 = style.getPropertyValue(positionerWidth);
		const positionerHeight$1 = style.getPropertyValue(positionerHeight);
		const width = parseFloat(positionerWidth$1);
		const height = parseFloat(positionerHeight$1);
		if (width > 0 && height > 0) setSharedFixedSize(popupElement, positionerElement, width, height);
	}, [
		open,
		popupElement,
		positionerElement,
		cancelPendingWork
	]);
	React$1.useEffect(() => {
		if (!open || !popupElement || !positionerElement) return;
		const win = getWindow(positionerElement);
		const unsubscribe = addEventListener(win, "resize", () => {
			resizeFrame.request(() => syncToContentSize(popupElement, positionerElement));
		});
		return () => {
			resizeFrame.cancel();
			unsubscribe();
		};
	}, [
		open,
		popupElement,
		positionerElement,
		resizeFrame,
		syncToContentSize
	]);
	React$1.useEffect(() => {
		const observedElement = contentRef.current;
		if (!open || !observedElement || !popupElement || !positionerElement || typeof MutationObserver !== "function") return;
		const mutationObserver = new MutationObserver(() => {
			if (isStartingTransition(popupElement, transitionStatus)) {
				syncToContentSize(popupElement, positionerElement);
				return;
			}
			if (hasFixedPopupSize(popupElement)) transitionInterruptedMutation(popupElement, positionerElement, {
				width: popupElement.offsetWidth || renderedSizeRef.current.width,
				height: popupElement.offsetHeight || renderedSizeRef.current.height
			});
			else transitionToContentSize(popupElement, positionerElement, renderedSizeRef.current);
		});
		mutationObserver.observe(observedElement, {
			childList: true,
			subtree: true,
			characterData: true,
			attributes: true,
			attributeFilter: ["hidden"]
		});
		return () => {
			mutationObserver.disconnect();
		};
	}, [
		open,
		value,
		contentRef,
		popupElement,
		positionerElement,
		transitionStatus,
		transitionInterruptedMutation,
		transitionToContentSize,
		syncToContentSize
	]);
	React$1.useEffect(() => cancelPendingWork, [cancelPendingWork]);
	return {
		popupRef: setPopupElement,
		positionerRef: setPositionerElement
	};
}
/**
* The status in the observer's closure can be stale, so the popup's starting style
* attribute is checked as well.
*/
function isStartingTransition(popup, transitionStatus) {
	return transitionStatus === "starting" || popup.hasAttribute("data-starting-style");
}
function hasFixedPopupSize(popup) {
	const width = popup.style.getPropertyValue(popupWidth);
	const height = popup.style.getPropertyValue(popupHeight);
	return width !== "" && width !== "auto" && height !== "" && height !== "auto";
}
/**
* While a size transition is running the popup has fixed size variables, so its
* rendered size is the in-flight animated size. Otherwise the popup is sized by its
* content, so after the content was replaced the last observed size is used instead.
*/
function getCurrentSize(popup, sizeBeforeContentChange) {
	return hasFixedPopupSize(popup) || sizeBeforeContentChange == null || sizeBeforeContentChange.width === 0 || sizeBeforeContentChange.height === 0 ? getCssDimensions(popup) : sizeBeforeContentChange;
}
function applyAutoSize(popup) {
	popup.style.setProperty(popupWidth, "auto");
	popup.style.setProperty(popupHeight, "auto");
}
function clearFixedSizes(popup, positioner) {
	popup.style.removeProperty(popupWidth);
	popup.style.removeProperty(popupHeight);
	positioner.style.removeProperty(positionerWidth);
	positioner.style.removeProperty(positionerHeight);
}
function measureWithoutFixedSizes(popup, positioner) {
	clearFixedSizes(popup, positioner);
	return getCssDimensions(popup);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositioner.mjs
/**
* Positions the navigation menu against the currently active trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuPositioner = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuPositioner(componentProps, forwardedRef) {
	const { open, mounted, positionerElement, setPositionerElement, floatingRootStore, nested, transitionStatus, value, currentContentRef } = useNavigationMenuRootContext();
	const { className, render, anchor, positionMethod, side = "bottom", align = "center", sideOffset, alignOffset, collisionBoundary, collisionPadding, collisionAvoidance = nested ? POPUP_COLLISION_AVOIDANCE : DROPDOWN_COLLISION_AVOIDANCE, arrowPadding, sticky, disableAnchorTracking, style, ...elementProps } = componentProps;
	const keepMounted = useNavigationMenuPortalContext();
	const nodeId = useNavigationMenuTreeContext();
	const initialInstantTimeout = useTimeout();
	const resizeTimeout = useTimeout();
	const [instant, setInstant] = React$1.useState(open);
	const needsInitialInstantResetRef = React$1.useRef(open);
	React$1.useEffect(() => {
		if (!positionerElement) return;
		function onFocus(event) {
			if (positionerElement && isOutsideEvent(event)) (event.type === "focusin" ? enableFocusInside : disableFocusInside)(positionerElement);
		}
		return mergeCleanups(addEventListener(positionerElement, "focusin", onFocus, true), addEventListener(positionerElement, "focusout", onFocus, true));
	}, [positionerElement]);
	const fallbackRootStore = useFloatingRootStore({
		open: keepMounted ? mounted : void 0,
		nodeId
	});
	const interactionStore = floatingRootStore || fallbackRootStore;
	const domReference = interactionStore.useState("anchorElement");
	const positioning = useAnchorPositioning({
		anchor: anchor ?? domReference,
		positionMethod,
		mounted,
		side,
		sideOffset,
		align,
		alignOffset,
		arrowPadding,
		collisionBoundary,
		collisionPadding,
		sticky,
		disableAnchorTracking,
		keepMounted,
		interactionStore,
		collisionAvoidance,
		shift: { rootBoundary: "layoutViewport" },
		adaptiveOrigin
	});
	const popupSize = useNavigationMenuPopupSize({
		open,
		value,
		mounted,
		transitionStatus,
		contentRef: currentContentRef
	});
	const positionerContextValue = React$1.useMemo(() => ({
		...positioning,
		popupSizeRef: popupSize.popupRef
	}), [positioning, popupSize.popupRef]);
	const state = {
		open,
		side: positioning.side,
		align: positioning.align,
		anchorHidden: positioning.anchorHidden,
		instant
	};
	React$1.useEffect(() => {
		if (!open) return;
		if (needsInitialInstantResetRef.current) initialInstantTimeout.start(0, () => {
			needsInitialInstantResetRef.current = false;
			if (!resizeTimeout.isStarted()) setInstant(false);
		});
		function handleResize() {
			ReactDOM.flushSync(() => {
				setInstant(true);
			});
			resizeTimeout.start(100, () => {
				setInstant(false);
			});
		}
		const win = getWindow(positionerElement);
		return addEventListener(win, "resize", handleResize);
	}, [
		open,
		initialInstantTimeout,
		resizeTimeout,
		positionerElement
	]);
	const element = usePositioner(componentProps, state, {
		styles: positioning.positionerStyles,
		transitionStatus,
		props: elementProps,
		refs: [
			forwardedRef,
			setPositionerElement,
			popupSize.positionerRef
		],
		hidden: !mounted,
		inert: !open
	});
	return /*#__PURE__*/ jsx(NavigationMenuPositionerContext.Provider, {
		value: positionerContextValue,
		children: element
	});
});
NavigationMenuPositioner.displayName = "NavigationMenuPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/viewport/NavigationMenuViewport.mjs
const EMPTY_ROOT_STORE = getEmptyRootStore();
function Guards({ children }) {
	const { beforeInsideRef, beforeOutsideRef, afterInsideRef, afterOutsideRef, positionerElement, viewportElement, floatingRootStore } = useNavigationMenuRootContext();
	const hasPositioner = Boolean(useNavigationMenuPositionerContext(true));
	const referenceElement = positionerElement || viewportElement;
	if (!floatingRootStore && !hasPositioner) return children;
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		/*#__PURE__*/ jsx(FocusGuard, {
			ref: beforeInsideRef,
			onFocus: (event) => {
				if (referenceElement && isOutsideEvent(event, referenceElement)) getNextTabbable(referenceElement)?.focus();
				else beforeOutsideRef.current?.focus();
			}
		}),
		children,
		/*#__PURE__*/ jsx(FocusGuard, {
			ref: afterInsideRef,
			onFocus: (event) => {
				if (referenceElement && isOutsideEvent(event, referenceElement)) getPreviousTabbable(referenceElement)?.focus();
				else afterOutsideRef.current?.focus();
			}
		})
	] });
}
/**
* The clipping viewport of the navigation menu's current content.
* Renders a `<div>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuViewport = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuViewport(componentProps, forwardedRef) {
	const { render, className, style, children, id: idProp, ...elementProps } = componentProps;
	const id = useId$1(idProp);
	const { setViewportElement, setViewportTargetElement, floatingRootStore, prevTriggerElementRef, viewportInert, setViewportInert } = useNavigationMenuRootContext();
	const hasPositioner = Boolean(useNavigationMenuPositionerContext(true));
	const domReference = (floatingRootStore || EMPTY_ROOT_STORE).useState("anchorElement");
	useIsoLayoutEffect(() => {
		if (domReference) prevTriggerElementRef.current = domReference;
	}, [domReference, prevTriggerElementRef]);
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, setViewportElement],
		props: [{
			id,
			onBlur(event) {
				const relatedTarget = event.relatedTarget;
				if (relatedTarget && !contains(event.currentTarget, relatedTarget) && relatedTarget !== domReference) setViewportInert(true);
			},
			...!hasPositioner && viewportInert && { inert: inertValue(true) },
			children: hasPositioner ? children : /*#__PURE__*/ jsx(Guards, { children: /*#__PURE__*/ jsx("div", {
				ref: setViewportTargetElement,
				children
			}) })
		}, elementProps]
	});
	return hasPositioner ? /*#__PURE__*/ jsx(Guards, { children: element }) : element;
});
NavigationMenuViewport.displayName = "NavigationMenuViewport";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/backdrop/NavigationMenuBackdrop.mjs
/**
* A backdrop for the navigation menu popup.
* Renders a `<div>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuBackdrop = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuBackdrop(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { open, mounted, transitionStatus } = useNavigationMenuRootContext();
	return useRenderElement("div", componentProps, {
		state: {
			open,
			transitionStatus
		},
		ref: forwardedRef,
		props: [{
			role: "presentation",
			hidden: !mounted,
			style: {
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, elementProps],
		stateAttributesMapping: popupTransitionStateMapping
	});
});
NavigationMenuBackdrop.displayName = "NavigationMenuBackdrop";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/popup/NavigationMenuPopup.mjs
/**
* A container for the navigation menu contents.
* Renders a `<nav>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuPopup = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuPopup(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const { open, transitionStatus, setPopupElement } = useNavigationMenuRootContext();
	const positioning = useNavigationMenuPositionerContext();
	const direction = useDirection();
	const id = useBaseUiId(idProp);
	const state = {
		open,
		transitionStatus,
		side: positioning.side,
		align: positioning.align,
		anchorHidden: positioning.anchorHidden
	};
	const isPhysicalLeft = positioning.side === "left" || positioning.side === (direction === "rtl" ? "inline-end" : "inline-start");
	const isOriginSide = positioning.side === "top" || isPhysicalLeft;
	return useRenderElement("nav", componentProps, {
		state,
		ref: [
			forwardedRef,
			setPopupElement,
			positioning.popupSizeRef
		],
		props: [
			{
				id,
				tabIndex: -1,
				style: isOriginSide ? {
					position: "absolute",
					[positioning.side === "top" ? "bottom" : "top"]: "0",
					[isPhysicalLeft ? "right" : "left"]: "0"
				} : {}
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupTransitionStateMapping
	});
});
NavigationMenuPopup.displayName = "NavigationMenuPopup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/arrow/NavigationMenuArrow.mjs
/**
* Displays an element pointing toward the navigation menu's current anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuArrow = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuArrow(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { open, transitionStatus } = useNavigationMenuRootContext();
	const { arrowRef, side, align, arrowUncentered, arrowStyles } = useNavigationMenuPositionerContext();
	return useRenderElement("div", componentProps, {
		state: {
			open,
			side,
			align,
			uncentered: arrowUncentered
		},
		ref: [forwardedRef, arrowRef],
		props: [
			{
				style: arrowStyles,
				"aria-hidden": true
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupStateMapping
	});
});
NavigationMenuArrow.displayName = "NavigationMenuArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/link/NavigationMenuLink.mjs
/**
* A link in the navigation menu that can be used to navigate to a different page or section.
* Renders an `<a>` element.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuLink = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuLink(componentProps, forwardedRef) {
	const { className, render, active = false, closeOnClick = false, style, ...elementProps } = componentProps;
	const { setValue } = useNavigationMenuRootContext();
	const handleBlur = useFocusOutClose();
	return /*#__PURE__*/ jsx(CompositeItem, {
		tag: "a",
		render,
		className,
		style,
		state: { active },
		refs: [forwardedRef],
		props: [{
			"aria-current": active ? "page" : void 0,
			tabIndex: void 0,
			onClick(event) {
				if (closeOnClick) setValue(null, createChangeEventDetails(linkPress, event.nativeEvent));
			},
			onBlur: handleBlur
		}, elementProps]
	});
});
NavigationMenuLink.displayName = "NavigationMenuLink";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/icon/NavigationMenuIcon.mjs
/**
* An icon that indicates that the trigger button opens a menu.
*
* Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
*/
const NavigationMenuIcon = /*#__PURE__*/ React$1.forwardRef(function NavigationMenuIcon(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { value: itemValue } = useNavigationMenuItemContext();
	const { open, value } = useNavigationMenuRootContext();
	return useRenderElement("span", componentProps, {
		state: { open: open && value === itemValue },
		ref: forwardedRef,
		props: [{
			"aria-hidden": true,
			children: "▼"
		}, elementProps],
		stateAttributesMapping: triggerOpenStateMapping
	});
});
NavigationMenuIcon.displayName = "NavigationMenuIcon";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Arrow: () => NavigationMenuArrow,
	Backdrop: () => NavigationMenuBackdrop,
	Content: () => NavigationMenuContent,
	Icon: () => NavigationMenuIcon,
	Item: () => NavigationMenuItem,
	Link: () => NavigationMenuLink,
	List: () => NavigationMenuList,
	Popup: () => NavigationMenuPopup,
	Portal: () => NavigationMenuPortal,
	Positioner: () => NavigationMenuPositioner,
	Root: () => NavigationMenuRoot,
	Trigger: () => NavigationMenuTrigger,
	Viewport: () => NavigationMenuViewport
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/trigger/NavigationMenuTriggerDataAttributes.mjs
var NavigationMenuTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	popupOpen: () => popupOpen$1,
	pressed: () => pressed
});
/**
* Present when the corresponding navigation menu is open.
*/
const popupOpen$1 = popupOpen$2;
/**
* Present when the trigger is pressed.
*/
const pressed = pressed$1;
/**
* Present when the trigger is disabled.
*/
const disabled = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositionerDataAttributes.mjs
var NavigationMenuPositionerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$2,
	anchorHidden: () => anchorHidden$1,
	closed: () => closed$3,
	instant: () => instant,
	open: () => open$3,
	side: () => side$2
});
/**
* Present when the popup is open.
*/
const open$3 = open$5;
/**
* Present when the popup is closed.
*/
const closed$3 = closed$5;
/**
* Present when the anchor is hidden.
*/
const anchorHidden$1 = anchorHidden$2;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$2 = side$3;
/**
* Indicates how the popup is aligned relative to the specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$2 = align$3;
/**
* Present if animations should be instant.
*/
const instant = "data-instant";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/backdrop/NavigationMenuBackdropDataAttributes.mjs
var NavigationMenuBackdropDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed$2,
	endingStyle: () => endingStyle$1,
	open: () => open$2,
	startingStyle: () => startingStyle$1
});
/**
* Present when the popup is open.
*/
const open$2 = open$5;
/**
* Present when the popup is closed.
*/
const closed$2 = closed$5;
/**
* Present when the popup begins animating in.
*/
const startingStyle$1 = startingStyle$3;
/**
* Present when the popup is animating out.
*/
const endingStyle$1 = endingStyle$3;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/popup/NavigationMenuPopupDataAttributes.mjs
var NavigationMenuPopupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$1,
	anchorHidden: () => anchorHidden,
	closed: () => closed$1,
	endingStyle: () => endingStyle,
	open: () => open$1,
	side: () => side$1,
	startingStyle: () => startingStyle
});
/**
* Present when the popup is open.
*/
const open$1 = open$5;
/**
* Present when the popup is closed.
*/
const closed$1 = closed$5;
/**
* Present when the popup begins animating in.
*/
const startingStyle = startingStyle$3;
/**
* Present when the popup is animating out.
*/
const endingStyle = endingStyle$3;
/**
* Present when the anchor is hidden.
*/
const anchorHidden = anchorHidden$2;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$1 = side$3;
/**
* Indicates how the popup is aligned relative to the specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$1 = align$3;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/arrow/NavigationMenuArrowDataAttributes.mjs
var NavigationMenuArrowDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align,
	closed: () => closed,
	open: () => open,
	side: () => side,
	uncentered: () => uncentered
});
/**
* Present when the popup is open.
*/
const open = open$5;
/**
* Present when the popup is closed.
*/
const closed = closed$5;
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
* Present when the popup arrow is uncentered.
*/
const uncentered = "data-uncentered";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/link/NavigationMenuLinkDataAttributes.mjs
var NavigationMenuLinkDataAttributes_exports = /* @__PURE__ */ __exportAll({ active: () => active });
/**
* Present when the link is the currently active page.
*/
const active = "data-active";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/navigation-menu/icon/NavigationMenuIconDataAttributes.mjs
var NavigationMenuIconDataAttributes_exports = /* @__PURE__ */ __exportAll({ popupOpen: () => popupOpen });
/**
* Present when the navigation menu is open and the item is active.
*/
const popupOpen = popupOpen$2;
//#endregion
export { NavigationMenuBackdropDataAttributes_exports as a, index_parts_exports as c, NavigationMenuContentDataAttributes_exports as d, NavigationMenuPopupDataAttributes_exports as i, NavigationMenuPositionerCssVars_exports as l, NavigationMenuLinkDataAttributes_exports as n, NavigationMenuPositionerDataAttributes_exports as o, NavigationMenuArrowDataAttributes_exports as r, NavigationMenuTriggerDataAttributes_exports as s, NavigationMenuIconDataAttributes_exports as t, NavigationMenuPopupCssVars_exports as u };
