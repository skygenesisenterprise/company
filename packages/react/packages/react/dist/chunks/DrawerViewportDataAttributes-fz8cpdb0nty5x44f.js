"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, n as useRenderElement, p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { C as getParentNode, E as isHTMLElement, b as getComputedStyle, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, F as android, H as getTarget, U as ownerDocument, V as contains, k as isVirtualClick, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { A as swipe, L as createChangeEventDetails } from "./reason-parts-obo7xu8zj57hocn5.js";
import { _ as endingStyle$2, b as startingStyle$2, g as closed$3, v as open$3 } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { i as isInteractiveElement } from "./element-k80ketbe1h0qw4wf.js";
import { n as useAnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { f as useTriggerRegistration } from "./store-eklejlcwrtuvzwv5.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { n as findScrollableTouchTarget } from "./scrollable-k8qqu3ctjyzh8qo0.js";
import { c as getElementAtPoint, i as getDisplacement, s as useSwipeDismiss } from "./useSwipeDismiss-e3dww0bthwxdxkro.js";
import { t as getElementTransform } from "./getElementTransform-bmert4fdbtz7v540.js";
import { c as useDialogRootContext } from "./useRenderDialogRoot-ml14ha4exj77tuak.js";
import { n as DialogHandle } from "./DialogCloseDataAttributes-dnysae601oatcwsg.js";
import { S as swipeMovementY, a as DrawerRoot, b as height, c as useDrawerRootContext, d as DrawerProviderContext, f as useDrawerProviderContext, g as DrawerBackdrop, h as DrawerClose, i as DrawerTitle, m as DrawerContent, n as DrawerVirtualKeyboardContext, o as DrawerPortal, p as DrawerDescription, r as DrawerTrigger, s as DrawerPopup, t as DrawerViewport, u as swiping$1, v as swipeProgress, x as swipeMovementX } from "./DrawerViewport-nq9jrzb29361x1j5.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/indent/DrawerIndent.mjs
const stateAttributesMapping$2 = { active(value) {
	if (value) return { "data-active": "" };
	return { "data-inactive": "" };
} };
/**
* A wrapper element intended to contain your app's main UI.
* Applies `data-active` when any drawer within the nearest `<Drawer.Provider>` is open.
* Renders a `<div>` element.
*
* Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
*/
const DrawerIndent = /*#__PURE__*/ React$1.forwardRef(function DrawerIndent(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const providerContext = useDrawerProviderContext();
	const active = providerContext?.active ?? false;
	const visualStateStore = providerContext?.visualStateStore;
	const indentRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		const element = indentRef.current;
		if (!element || !visualStateStore) return;
		const syncVisualState = () => {
			const { swipeProgress: swipeProgress$1, frontmostHeight } = visualStateStore.getSnapshot();
			element.style.setProperty(swipeProgress, swipeProgress$1 <= 0 ? "0" : `${swipeProgress$1}`);
			if (frontmostHeight <= 0) element.style.removeProperty(height);
			else element.style.setProperty(height, `${frontmostHeight}px`);
		};
		syncVisualState();
		const unsubscribe = visualStateStore.subscribe(syncVisualState);
		return () => {
			unsubscribe();
			element.style.setProperty(swipeProgress, "0");
			element.style.removeProperty(height);
		};
	}, [visualStateStore]);
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, indentRef],
		state: { active },
		props: [{ style: { [swipeProgress]: "0" } }, elementProps],
		stateAttributesMapping: stateAttributesMapping$2
	});
});
DrawerIndent.displayName = "DrawerIndent";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/indent-background/DrawerIndentBackground.mjs
const stateAttributesMapping$1 = { active(value) {
	if (value) return { "data-active": "" };
	return { "data-inactive": "" };
} };
/**
* An element placed before `<Drawer.Indent>` to render a background layer that can be styled based on whether any drawer is open.
* Renders a `<div>` element.
*
* Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
*/
const DrawerIndentBackground = /*#__PURE__*/ React$1.forwardRef(function DrawerIndentBackground(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const state = { active: useDrawerProviderContext()?.active ?? false };
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		state,
		props: elementProps,
		stateAttributesMapping: stateAttributesMapping$1
	});
});
DrawerIndentBackground.displayName = "DrawerIndentBackground";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/provider/DrawerProvider.mjs
/**
* Provides a shared context for coordinating global Drawer UI, such as indent/background effects based on whether any Drawer is open.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
*/
function DrawerProvider(props) {
	const { children } = props;
	const openDrawersRef = useRefWithInit(() => /* @__PURE__ */ new Set());
	const [active, setActive] = React$1.useState(false);
	const [visualStateStore] = React$1.useState(createVisualStateStore);
	const setDrawerOpen = useStableCallback((drawer, open) => {
		const openDrawers = openDrawersRef.current;
		if (openDrawers.has(drawer) === open) return;
		const wasActive = openDrawers.size > 0;
		if (open) openDrawers.add(drawer);
		else openDrawers.delete(drawer);
		const isActive = openDrawers.size > 0;
		if (isActive !== wasActive) setActive(isActive);
	});
	const removeDrawer = useStableCallback((drawer) => {
		setDrawerOpen(drawer, false);
	});
	const contextValue = React$1.useMemo(() => ({
		setDrawerOpen,
		removeDrawer,
		active,
		visualStateStore
	}), [
		active,
		removeDrawer,
		setDrawerOpen,
		visualStateStore
	]);
	return /*#__PURE__*/ jsx(DrawerProviderContext.Provider, {
		value: contextValue,
		children
	});
}
function createVisualStateStore() {
	let state = {
		swipeProgress: 0,
		frontmostHeight: 0
	};
	const listeners = /* @__PURE__ */ new Set();
	return {
		getSnapshot: () => state,
		set(nextState) {
			let nextSwipeProgress = state.swipeProgress;
			if (nextState.swipeProgress !== void 0) nextSwipeProgress = Number.isFinite(nextState.swipeProgress) ? nextState.swipeProgress : 0;
			let nextFrontmostHeight = state.frontmostHeight;
			if (nextState.frontmostHeight !== void 0) nextFrontmostHeight = Number.isFinite(nextState.frontmostHeight) ? nextState.frontmostHeight : 0;
			if (nextSwipeProgress === state.swipeProgress && nextFrontmostHeight === state.frontmostHeight) return;
			state = {
				swipeProgress: nextSwipeProgress,
				frontmostHeight: nextFrontmostHeight
			};
			listeners.forEach((listener) => {
				listener();
			});
		},
		subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/swipe-area/DrawerSwipeAreaDataAttributes.mjs
var DrawerSwipeAreaDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed$2,
	disabled: () => disabled,
	open: () => open$2,
	swipeDirection: () => swipeDirection,
	swiping: () => swiping
});
/**
* Present when the drawer is open.
*/
const open$2 = open$3;
/**
* Present when the drawer is closed.
*/
const closed$2 = closed$3;
/**
* Present when the swipe area is disabled.
*/
const disabled = "data-disabled";
/**
* Indicates the swipe direction.
* @type {'up' | 'down' | 'left' | 'right'}
*/
const swipeDirection = "data-swipe-direction";
/**
* Present when the drawer is being swiped.
*/
const swiping = "data-swiping";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/swipe-area/DrawerSwipeArea.mjs
const DEFAULT_SWIPE_OPEN_RATIO = .5;
const MIN_SWIPE_START_DISTANCE = 1;
const VELOCITY_THRESHOLD = .1;
const FALLBACK_SWIPE_OPEN_THRESHOLD = 40;
const SWIPE_AREA_OPEN_HOOK = { [open$2]: "" };
const SWIPE_AREA_CLOSED_HOOK = { [closed$2]: "" };
const SWIPE_AREA_SWIPING_HOOK = { [swiping]: "" };
const SWIPE_AREA_DISABLED_HOOK = { [disabled]: "" };
const stateAttributesMapping = {
	open(value) {
		return value ? SWIPE_AREA_OPEN_HOOK : SWIPE_AREA_CLOSED_HOOK;
	},
	swiping(value) {
		return value ? SWIPE_AREA_SWIPING_HOOK : null;
	},
	swipeDirection(value) {
		return { [swipeDirection]: value };
	},
	disabled(value) {
		return value ? SWIPE_AREA_DISABLED_HOOK : null;
	}
};
const oppositeSwipeDirection = {
	up: "down",
	down: "up",
	left: "right",
	right: "left"
};
function ignoreTouchPointer(handler) {
	return (event) => {
		if (event.pointerType !== "touch") handler?.(event);
	};
}
/**
* An invisible area that listens for swipe gestures to open the drawer.
* Renders a `<div>` element.
*
* Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
*/
const DrawerSwipeArea = /*#__PURE__*/ React$1.forwardRef(function DrawerSwipeArea(componentProps, forwardedRef) {
	const { render, className, style, disabled = false, swipeDirection: swipeDirectionProp, ...elementProps } = componentProps;
	const store = useDialogRootContext();
	const { swipeDirection, frontmostHeight, swipeAreaActiveRef } = useDrawerRootContext();
	const providerContext = useDrawerProviderContext();
	const [swipeActive, setSwipeActive] = React$1.useState(false);
	const swipeAreaRef = React$1.useRef(null);
	const swipeStartEventRef = React$1.useRef(null);
	const openedBySwipeRef = React$1.useRef(false);
	const dragDeltaRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const closedOffsetRef = React$1.useRef(null);
	const swipePopupElementRef = React$1.useRef(null);
	const swipeBackdropElementRef = React$1.useRef(null);
	const popupTransitionRef = React$1.useRef(null);
	const releaseGuardCleanupRef = React$1.useRef(NOOP);
	const swipeAreaId = useBaseUiId(componentProps.id);
	const registerTrigger = useTriggerRegistration(swipeAreaId, store);
	useIsoLayoutEffect(() => {
		registerTrigger(swipeAreaRef.current);
		return () => registerTrigger(null);
	}, [
		registerTrigger,
		swipeAreaId,
		store
	]);
	const open = store.useState("open");
	const resetDragDelta = useStableCallback(() => {
		dragDeltaRef.current.x = 0;
		dragDeltaRef.current.y = 0;
	});
	const resolvedSwipeDirection = swipeDirectionProp ?? oppositeSwipeDirection[swipeDirection];
	const dismissDirection = oppositeSwipeDirection[resolvedSwipeDirection];
	const isHorizontal = dismissDirection === "left" || dismissDirection === "right";
	const enabled = !disabled && (!open || swipeActive);
	const enableDismissAfterRelease = useStableCallback(() => {
		releaseGuardCleanupRef.current();
		const doc = ownerDocument(swipeAreaRef.current);
		function restore(event) {
			if (event?.type === "click" && event.detail !== 0 && !isVirtualClick(event)) return;
			releaseGuardCleanupRef.current = NOOP;
			doc.removeEventListener("pointerdown", restore, true);
			doc.removeEventListener("click", restore, true);
			store.context.outsidePressEnabledRef.current = true;
		}
		releaseGuardCleanupRef.current = restore;
		doc.addEventListener("pointerdown", restore, true);
		doc.addEventListener("click", restore, true);
	});
	function getPopupSize(popupElement) {
		if (!popupElement) return null;
		const size = isHorizontal ? popupElement.offsetWidth : popupElement.offsetHeight;
		return size > 0 ? size : null;
	}
	function resolveClosedOffset(popupElement) {
		const offset = getPopupSize(popupElement);
		if (offset == null) return null;
		const transform = getElementTransform(popupElement);
		const transformOffset = isHorizontal ? transform.x : transform.y;
		if (Number.isFinite(transformOffset) && Math.abs(transformOffset) > .5) return Math.min(offset, Math.abs(transformOffset));
		return offset;
	}
	function applySwipeMovement() {
		const popupElement = store.context.popupRef.current;
		if (!popupElement) return;
		if (!store.select("open") || !store.select("mounted")) return;
		if (closedOffsetRef.current == null) closedOffsetRef.current = resolveClosedOffset(popupElement);
		const closedOffset = closedOffsetRef.current;
		if (closedOffset === null) return;
		const { x, y } = dragDeltaRef.current;
		const displacement = getDisplacement(resolvedSwipeDirection, x, y);
		const clampedDisplacement = Math.max(0, displacement);
		const movement = (closedOffset - (clampedDisplacement > closedOffset ? closedOffset + Math.sqrt(clampedDisplacement - closedOffset) : clampedDisplacement)) * (dismissDirection === "left" || dismissDirection === "up" ? -1 : 1);
		const movementX = isHorizontal ? movement : 0;
		const movementY = isHorizontal ? 0 : movement;
		const openProgress = clamp(clampedDisplacement / closedOffset, 0, 1);
		popupElement.style.setProperty(swipeMovementX, `${movementX}px`);
		popupElement.style.setProperty(swipeMovementY, `${movementY}px`);
		popupElement.setAttribute(swiping$1, "");
		swipePopupElementRef.current = popupElement;
		if (popupTransitionRef.current === null) popupTransitionRef.current = popupElement.style.transition;
		popupElement.style.transition = "none";
		const backdropElement = store.context.backdropRef.current;
		if (backdropElement) {
			backdropElement.setAttribute(swiping$1, "");
			swipeBackdropElementRef.current = backdropElement;
			backdropElement.style.setProperty(swipeProgress, `${1 - openProgress}`);
			if (openProgress > 0 && frontmostHeight > 0) backdropElement.style.setProperty(height, `${frontmostHeight}px`);
			else backdropElement.style.removeProperty(height);
		}
		providerContext?.visualStateStore.set({
			swipeProgress: openProgress,
			frontmostHeight: openProgress > 0 ? frontmostHeight : 0
		});
		swipeAreaActiveRef.current = true;
	}
	const clearSwipeStyles = useStableCallback(() => {
		const popupElement = swipePopupElementRef.current;
		if (popupElement) {
			popupElement.style.removeProperty(swipeMovementX);
			popupElement.style.removeProperty(swipeMovementY);
			popupElement.removeAttribute(swiping$1);
		}
		if (popupElement && popupTransitionRef.current !== null) {
			popupElement.style.transition = popupTransitionRef.current;
			popupTransitionRef.current = null;
		}
		const backdropElement = swipeBackdropElementRef.current;
		if (backdropElement) {
			backdropElement.removeAttribute(swiping$1);
			backdropElement.style.setProperty(swipeProgress, "0");
			backdropElement.style.removeProperty(height);
		}
		providerContext?.visualStateStore.set({
			swipeProgress: 0,
			frontmostHeight: 0
		});
		swipePopupElementRef.current = null;
		swipeBackdropElementRef.current = null;
		swipeAreaActiveRef.current = false;
	});
	function setDrawerOpen(nextOpen, event) {
		if (nextOpen) openedBySwipeRef.current = true;
		store.setOpen(nextOpen, createChangeEventDetails(swipe, event, swipeAreaRef.current));
	}
	function resetSwipeInteractionState() {
		swipeStartEventRef.current = null;
		openedBySwipeRef.current = false;
		closedOffsetRef.current = null;
		setSwipeActive(false);
	}
	function finishSwipeInteraction() {
		resetSwipeInteractionState();
		enableDismissAfterRelease();
		resetDragDelta();
		clearSwipeStyles();
	}
	const swipe$1 = useSwipeDismiss({
		enabled,
		directions: [resolvedSwipeDirection],
		elementRef: swipeAreaRef,
		trackDrag: false,
		movementCssVars: {
			x: swipeMovementX,
			y: swipeMovementY
		},
		onSwipeStart(event) {
			releaseGuardCleanupRef.current();
			store.context.outsidePressEnabledRef.current = false;
			swipeStartEventRef.current = event;
			openedBySwipeRef.current = false;
			setSwipeActive(true);
			resetDragDelta();
		},
		onProgress(_progress, details) {
			const swipeStartEvent = swipeStartEventRef.current;
			if (!details || !swipeStartEvent) return;
			dragDeltaRef.current.x = details.deltaX;
			dragDeltaRef.current.y = details.deltaY;
			if (details.direction !== resolvedSwipeDirection) return;
			const displacement = getDisplacement(resolvedSwipeDirection, details.deltaX, details.deltaY);
			if (!openedBySwipeRef.current) {
				if (displacement < MIN_SWIPE_START_DISTANCE) return;
				if (!store.select("open")) setDrawerOpen(true, swipeStartEvent);
			}
			applySwipeMovement();
		},
		onRelease({ event, direction, deltaX, deltaY, releaseVelocityX, releaseVelocityY }) {
			const displacement = getDisplacement(resolvedSwipeDirection, deltaX, deltaY);
			const releaseVelocity = getDisplacement(resolvedSwipeDirection, releaseVelocityX, releaseVelocityY);
			const popupSize = getPopupSize(store.context.popupRef.current);
			const threshold = popupSize == null ? FALLBACK_SWIPE_OPEN_THRESHOLD : popupSize * DEFAULT_SWIPE_OPEN_RATIO;
			const shouldOpen = direction === resolvedSwipeDirection && (displacement >= threshold || releaseVelocity >= VELOCITY_THRESHOLD) && !disabled;
			if (shouldOpen ? !store.select("open") : openedBySwipeRef.current && store.select("open")) setDrawerOpen(shouldOpen, event);
			finishSwipeInteraction();
			return false;
		},
		onCancel: finishSwipeInteraction
	});
	const resetSwipe = swipe$1.reset;
	useIsoLayoutEffect(() => {
		if (swipeActive && swipePopupElementRef.current) applySwipeMovement();
	});
	useIsoLayoutEffect(() => {
		if (!enabled) {
			if (swipeActive) enableDismissAfterRelease();
			resetSwipe();
			resetDragDelta();
			clearSwipeStyles();
			resetSwipeInteractionState();
		}
	}, [
		clearSwipeStyles,
		enableDismissAfterRelease,
		enabled,
		resetDragDelta,
		resetSwipe,
		swipeActive
	]);
	React$1.useEffect(() => {
		return () => {
			releaseGuardCleanupRef.current();
			store.context.outsidePressEnabledRef.current = true;
		};
	}, [store]);
	const state = {
		open,
		swiping: swipe$1.swiping,
		swipeDirection: resolvedSwipeDirection,
		disabled
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			swipeAreaRef,
			registerTrigger
		],
		stateAttributesMapping,
		props: [
			{
				role: "presentation",
				"aria-hidden": true,
				style: {
					pointerEvents: !enabled ? "none" : void 0,
					touchAction: isHorizontal ? "pan-y" : "pan-x"
				},
				onPointerDown(event) {
					if (event.pointerType === "touch") return;
					swipe$1.pointerProps.onPointerDown?.(event);
					if (event.cancelable) event.preventDefault();
				},
				onPointerMove: ignoreTouchPointer(swipe$1.pointerProps.onPointerMove),
				onPointerUp: ignoreTouchPointer(swipe$1.pointerProps.onPointerUp),
				onPointerCancel: ignoreTouchPointer(swipe$1.pointerProps.onPointerCancel)
			},
			swipe$1.touchProps,
			swipeAreaId ? { id: swipeAreaId } : void 0,
			elementProps
		]
	});
});
DrawerSwipeArea.displayName = "DrawerSwipeArea";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/viewport/DrawerViewportCssVars.mjs
var DrawerViewportCssVars_exports = /* @__PURE__ */ __exportAll({ keyboardInset: () => keyboardInset });
/**
* The software keyboard inset, measured from the bottom edge of the layout viewport.
* Present only when the drawer is wrapped in `Drawer.VirtualKeyboardProvider`.
* @type {CSS length}
*/
const keyboardInset = "--drawer-keyboard-inset";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/virtual-keyboard-provider/DrawerVirtualKeyboardProvider.mjs
const KEYBOARD_RESIZE_THRESHOLD = 60;
const KEYBOARD_VISIBILITY_MARGIN = 16;
const KEYBOARD_REALIGN_INTERVAL = 150;
const KEYBOARD_REALIGN_MAX_PASSES = 4;
const KEYBOARD_SETTLE_FRAME_LIMIT = 60;
const KEYBOARD_SCROLL_STALL_FRAMES = 3;
const KEYBOARD_SCROLL_MAX_REISSUES = 3;
const INPUT_TAP_MOVE_THRESHOLD = 10;
const INPUT_TAP_HIT_SLOP = 16;
const KEYBOARD_INPUT_TYPES = /* @__PURE__ */ new Set([
	"email",
	"number",
	"password",
	"search",
	"tel",
	"text",
	"url"
]);
const KEYBOARD_TAP_BLOCKED = Symbol("KeyboardTapBlocked");
/**
* Provides keyboard-aware focus and scroll handling for bottom-sheet drawers with form fields.
*
* Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
*/
function DrawerVirtualKeyboardProvider(props) {
	const { children } = props;
	const store = useDialogRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const modal = store.useState("modal");
	const nestedOpenDialogCount = store.useState("nestedOpenDialogCount");
	const rootElement = store.useState("viewportElement");
	const nestedDrawerOpen = nestedOpenDialogCount > 0;
	const pendingKeyboardFocusMovedRef = React$1.useRef(false);
	const keyboardTouchStartRef = React$1.useRef(null);
	const focusedKeyboardTargetRef = React$1.useRef(null);
	const keyboardScrollAdjustmentRef = React$1.useRef(null);
	const programmaticKeyboardFocusRef = React$1.useRef(false);
	const getKeyboardViewportRef = React$1.useRef(null);
	const keyboardFocusFrame = useAnimationFrame();
	const keyboardRealignTimeout = useTimeout();
	const restoreKeyboardScrollAdjustment = useStableCallback(() => {
		const adjustment = keyboardScrollAdjustmentRef.current;
		if (!adjustment) return;
		adjustment.element.style.overflowAnchor = adjustment.overflowAnchor;
		adjustment.element.style.paddingBottom = adjustment.paddingBottom;
		adjustment.element.style.scrollPaddingBottom = adjustment.scrollPaddingBottom;
		keyboardScrollAdjustmentRef.current = null;
	});
	const setKeyboardScrollSlack = useStableCallback((element, slack) => {
		const roundedSlack = Math.max(0, Math.ceil(slack));
		let adjustment = keyboardScrollAdjustmentRef.current;
		if (roundedSlack === 0) {
			restoreKeyboardScrollAdjustment();
			return;
		}
		if (adjustment && (!adjustment.element.isConnected || adjustment.element !== element)) {
			restoreKeyboardScrollAdjustment();
			adjustment = null;
		}
		if (!adjustment) {
			const styles = getComputedStyle(element);
			adjustment = {
				element,
				overflowAnchor: element.style.overflowAnchor,
				paddingBottom: element.style.paddingBottom,
				scrollPaddingBottom: element.style.scrollPaddingBottom,
				computedPaddingBottom: Number.parseFloat(styles.paddingBottom) || 0,
				computedScrollPaddingBottom: Number.parseFloat(styles.scrollPaddingBottom) || 0
			};
			keyboardScrollAdjustmentRef.current = adjustment;
		}
		element.style.overflowAnchor = "none";
		element.style.paddingBottom = `${roundedSlack + Math.max(adjustment.computedPaddingBottom, KEYBOARD_VISIBILITY_MARGIN)}px`;
		element.style.scrollPaddingBottom = `${adjustment.computedScrollPaddingBottom + KEYBOARD_VISIBILITY_MARGIN}px`;
	});
	const resetTouchTrackingState = useStableCallback(() => {
		pendingKeyboardFocusMovedRef.current = false;
		keyboardTouchStartRef.current = null;
	});
	React$1.useEffect(() => {
		if (!mounted || !open) {
			focusedKeyboardTargetRef.current = null;
			restoreKeyboardScrollAdjustment();
			keyboardFocusFrame.cancel();
			return;
		}
		if (!rootElement) {
			restoreKeyboardScrollAdjustment();
			return;
		}
		const doc = ownerDocument(rootElement);
		const win = getWindow(rootElement);
		const visualViewport = win.visualViewport;
		let keyboardScrollElement = null;
		let keyboardScrollDestination = 0;
		let keyboardScrollChecks = 0;
		let keyboardScrollObserved = -1;
		let keyboardScrollStalledFrames = 0;
		let keyboardScrollReissues = 0;
		let keyboardVisualHeight = -1;
		let tallestLayoutHeight = win.innerHeight;
		let layoutWidth = win.innerWidth;
		let smallViewportProbe = null;
		const getKeyboardViewport = () => {
			if (!visualViewport || visualViewport.scale !== 1) return null;
			const layoutHeight = win.innerHeight;
			const visualHeight = visualViewport.height;
			let layoutShrunk = false;
			if (android) {
				if (win.innerWidth !== layoutWidth) {
					layoutWidth = win.innerWidth;
					tallestLayoutHeight = layoutHeight;
				}
				tallestLayoutHeight = Math.max(tallestLayoutHeight, layoutHeight);
				layoutShrunk = tallestLayoutHeight - layoutHeight > KEYBOARD_RESIZE_THRESHOLD;
			}
			if (layoutHeight - visualHeight > KEYBOARD_RESIZE_THRESHOLD || layoutShrunk) keyboardVisualHeight = visualHeight;
			else if (Math.abs(visualHeight - keyboardVisualHeight) > KEYBOARD_RESIZE_THRESHOLD) {
				keyboardVisualHeight = -1;
				return null;
			}
			if (!smallViewportProbe) {
				smallViewportProbe = doc.createElement("div");
				smallViewportProbe.style.cssText = "position:fixed;top:0;height:100svh;visibility:hidden";
				doc.body.appendChild(smallViewportProbe);
			}
			const layoutFollowsKeyboard = smallViewportProbe.offsetHeight - visualHeight <= KEYBOARD_RESIZE_THRESHOLD;
			const top = Math.max(0, visualViewport.offsetTop);
			return {
				top,
				bottom: layoutFollowsKeyboard ? layoutHeight : Math.min(layoutHeight, top + visualHeight),
				resizing: layoutFollowsKeyboard && Math.abs(layoutHeight - visualHeight) >= 1
			};
		};
		getKeyboardViewportRef.current = getKeyboardViewport;
		const setDrawerKeyboardInset = (inset) => {
			rootElement.style.setProperty(keyboardInset, `${Math.max(0, Math.ceil(inset))}px`);
		};
		const baseScrollX = win.scrollX;
		const baseScrollY = win.scrollY;
		const restoreWindowScroll = () => {
			if (modal !== true || nestedDrawerOpen || !focusedKeyboardTargetRef.current || win.scrollX === baseScrollX && win.scrollY === baseScrollY || getKeyboardViewport() == null) return false;
			win.scrollTo({
				left: baseScrollX,
				top: baseScrollY,
				behavior: "instant"
			});
			return true;
		};
		let restorePreemptedFocus = null;
		const consumePreemptedFocus = () => {
			restorePreemptedFocus?.();
			restorePreemptedFocus = null;
		};
		const preemptFocusReveal = (target, keyboardViewport) => {
			consumePreemptedFocus();
			const rect = target.getBoundingClientRect();
			restorePreemptedFocus = overrideGeometryDuringFocus(target, (keyboardViewport.top + keyboardViewport.bottom - rect.top - rect.bottom) / 2);
		};
		const alignFocusedKeyboardTarget = () => {
			consumePreemptedFocus();
			const target = focusedKeyboardTargetRef.current;
			if (nestedDrawerOpen || !target || !contains(rootElement, target)) {
				setDrawerKeyboardInset(0);
				restoreKeyboardScrollAdjustment();
				return;
			}
			restoreWindowScroll();
			const keyboardViewport = getKeyboardViewport();
			if (!keyboardViewport) {
				setDrawerKeyboardInset(0);
				restoreKeyboardScrollAdjustment();
				return;
			}
			setDrawerKeyboardInset(win.innerHeight - keyboardViewport.bottom);
			const scrollTarget = findKeyboardScrollTarget(target, rootElement);
			if (!scrollTarget) {
				restoreKeyboardScrollAdjustment();
				return;
			}
			const scrollTargetRect = scrollTarget.getBoundingClientRect();
			const clippedBottom = Math.min(scrollTargetRect.bottom, keyboardViewport.bottom);
			const overlap = scrollTargetRect.bottom - keyboardViewport.bottom;
			setKeyboardScrollSlack(scrollTarget, overlap > 1 ? overlap : 0);
			const maxScrollTop = Math.max(0, scrollTarget.scrollHeight - scrollTarget.clientHeight);
			if (maxScrollTop <= 0) return;
			const clippedTop = Math.max(scrollTargetRect.top, keyboardViewport.top);
			const visibleTop = clippedTop + KEYBOARD_VISIBILITY_MARGIN;
			const visibleBottom = clippedBottom - KEYBOARD_VISIBILITY_MARGIN;
			if (visibleBottom <= visibleTop) return;
			const android$1 = android;
			const targetRect = target.getBoundingClientRect();
			let offset = (targetRect.top + targetRect.bottom - visibleTop - visibleBottom) / 2;
			if (android$1) {
				const margin = clamp((clippedBottom - clippedTop - targetRect.height) / 2, 0, KEYBOARD_VISIBILITY_MARGIN);
				offset = 0;
				if (targetRect.top < clippedTop) offset = targetRect.top - clippedTop - margin;
				else if (targetRect.bottom > clippedBottom) offset = Math.min(targetRect.bottom - clippedBottom + margin, targetRect.top - clippedTop - margin);
			}
			const destination = Math.round(clamp(scrollTarget.scrollTop + offset, 0, maxScrollTop));
			if (android$1 && Math.abs(scrollTarget.scrollTop - destination) <= 1) {
				keyboardScrollElement = null;
				return;
			}
			if (!(keyboardScrollElement === scrollTarget && !keyboardViewport.resizing && Math.abs(keyboardScrollDestination - destination) <= 1)) {
				const checks = keyboardScrollElement === scrollTarget ? keyboardScrollChecks + 1 : 1;
				keyboardScrollElement = scrollTarget;
				keyboardScrollDestination = destination;
				keyboardScrollChecks = checks;
				keyboardScrollObserved = -1;
				keyboardScrollReissues = 0;
				if (checks <= KEYBOARD_SETTLE_FRAME_LIMIT) {
					keyboardFocusFrame.request(alignFocusedKeyboardTarget);
					return;
				}
			} else if (keyboardScrollObserved >= 0) {
				const current = scrollTarget.scrollTop;
				if (!android$1) {
					if (Math.abs(current - destination) <= 1) return;
					if (current !== keyboardScrollObserved) {
						keyboardScrollObserved = current;
						return;
					}
				} else {
					if (current !== keyboardScrollObserved) {
						keyboardScrollObserved = current;
						keyboardScrollStalledFrames = 0;
						keyboardFocusFrame.request(alignFocusedKeyboardTarget);
						return;
					}
					keyboardScrollStalledFrames += 1;
					if (keyboardScrollStalledFrames < KEYBOARD_SCROLL_STALL_FRAMES) {
						keyboardFocusFrame.request(alignFocusedKeyboardTarget);
						return;
					}
					if (keyboardScrollReissues >= KEYBOARD_SCROLL_MAX_REISSUES) return;
					keyboardScrollReissues += 1;
				}
			}
			keyboardScrollElement = scrollTarget;
			keyboardScrollDestination = destination;
			keyboardScrollChecks = 0;
			keyboardScrollObserved = scrollTarget.scrollTop;
			keyboardScrollStalledFrames = 0;
			animateKeyboardScroll(scrollTarget, destination);
			if (android$1) keyboardFocusFrame.request(alignFocusedKeyboardTarget);
		};
		const scheduleKeyboardFocusAlignment = () => {
			keyboardFocusFrame.request(alignFocusedKeyboardTarget);
		};
		const scheduleDelayedKeyboardRealign = () => {
			let remainingPasses = KEYBOARD_REALIGN_MAX_PASSES;
			const realign = () => {
				alignFocusedKeyboardTarget();
				remainingPasses -= 1;
				if (remainingPasses > 0) keyboardRealignTimeout.start(KEYBOARD_REALIGN_INTERVAL, realign);
			};
			keyboardRealignTimeout.start(KEYBOARD_REALIGN_INTERVAL, realign);
		};
		const releaseFocusedKeyboardTarget = () => {
			focusedKeyboardTargetRef.current = null;
			keyboardVisualHeight = -1;
			keyboardRealignTimeout.clear();
			scheduleKeyboardFocusAlignment();
		};
		const captureFocusedKeyboardTarget = (eventTarget) => {
			if (nestedDrawerOpen) return false;
			const target = resolveKeyboardInputTarget(eventTarget);
			if (!target || !contains(rootElement, target)) return false;
			if (focusedKeyboardTargetRef.current !== target) keyboardScrollElement = null;
			focusedKeyboardTargetRef.current = target;
			return true;
		};
		const handleFocus = (event) => {
			const target = focusedKeyboardTargetRef.current;
			if (restorePreemptedFocus && target && target === getTarget(event)) target.focus({ preventScroll: true });
		};
		const handleFocusIn = (event) => {
			programmaticKeyboardFocusRef.current = false;
			consumePreemptedFocus();
			if (!captureFocusedKeyboardTarget(getTarget(event))) {
				releaseFocusedKeyboardTarget();
				return;
			}
			if (getKeyboardViewport() != null) scheduleDelayedKeyboardRealign();
			scheduleKeyboardFocusAlignment();
		};
		const handleFocusOut = (event) => {
			if (programmaticKeyboardFocusRef.current) return;
			if (captureFocusedKeyboardTarget(event.relatedTarget)) {
				const target = focusedKeyboardTargetRef.current;
				const keyboardViewport = getKeyboardViewport();
				if (target && keyboardViewport) preemptFocusReveal(target, keyboardViewport);
				scheduleKeyboardFocusAlignment();
				return;
			}
			releaseFocusedKeyboardTarget();
		};
		const handleViewportUpdate = () => {
			if (focusedKeyboardTargetRef.current || captureFocusedKeyboardTarget(activeElement(doc))) scheduleKeyboardFocusAlignment();
		};
		const cleanupListeners = [];
		if (visualViewport) cleanupListeners.push(addEventListener(visualViewport, "resize", handleViewportUpdate), addEventListener(visualViewport, "scroll", handleViewportUpdate), addEventListener(win, "resize", handleViewportUpdate));
		const handleWindowScroll = () => {
			if (restoreWindowScroll()) scheduleKeyboardFocusAlignment();
		};
		const cancelKeyboardRealignOnPointerDown = () => {
			if (focusedKeyboardTargetRef.current) keyboardFocusFrame.cancel();
			keyboardRealignTimeout.clear();
			keyboardScrollElement = null;
		};
		cleanupListeners.push(addEventListener(doc, "focus", handleFocus, true), addEventListener(doc, "focusin", handleFocusIn, true), addEventListener(doc, "focusout", handleFocusOut, true), addEventListener(win, "scroll", handleWindowScroll), addEventListener(doc, "pointerdown", cancelKeyboardRealignOnPointerDown, true));
		if (captureFocusedKeyboardTarget(activeElement(doc))) scheduleKeyboardFocusAlignment();
		return () => {
			cleanupListeners.forEach((cleanup) => cleanup());
			consumePreemptedFocus();
			focusedKeyboardTargetRef.current = null;
			restoreKeyboardScrollAdjustment();
			keyboardFocusFrame.cancel();
			keyboardRealignTimeout.clear();
			getKeyboardViewportRef.current = null;
			smallViewportProbe?.remove();
			rootElement.style.removeProperty(keyboardInset);
		};
	}, [
		keyboardFocusFrame,
		keyboardRealignTimeout,
		modal,
		mounted,
		nestedDrawerOpen,
		open,
		restoreKeyboardScrollAdjustment,
		rootElement,
		setKeyboardScrollSlack
	]);
	const onTouchStart = useStableCallback((event) => {
		const touch = event.touches[0];
		pendingKeyboardFocusMovedRef.current = false;
		keyboardTouchStartRef.current = {
			x: touch.clientX,
			y: touch.clientY
		};
	});
	const onTouchMove = useStableCallback((event) => {
		const touch = event.touches[0];
		const touchStart = keyboardTouchStartRef.current;
		if (!touch || !touchStart || pendingKeyboardFocusMovedRef.current) return;
		if (Math.abs(touch.clientX - touchStart.x) > INPUT_TAP_MOVE_THRESHOLD || Math.abs(touch.clientY - touchStart.y) > INPUT_TAP_MOVE_THRESHOLD) pendingKeyboardFocusMovedRef.current = true;
	});
	function focusTappedKeyboardInput(event) {
		if (!open || !mounted || nestedDrawerOpen || !rootElement || !keyboardTouchStartRef.current || pendingKeyboardFocusMovedRef.current) return;
		const touch = event.changedTouches[0] ?? event.touches[0];
		const root = rootElement.getRootNode();
		const nativeEventTarget = getTarget(event.nativeEvent);
		const pointTarget = touch ? resolveKeyboardTouchTargetFromPoint(root, touch.clientX, touch.clientY) : null;
		if (pointTarget === KEYBOARD_TAP_BLOCKED) return;
		const keyboardTarget = touch && (pointTarget ?? resolveKeyboardTouchTarget(nativeEventTarget));
		if (!keyboardTarget || !contains(rootElement, keyboardTarget.focusTarget) || !contains(rootElement, keyboardTarget.clickTarget)) return;
		const { clickTarget: keyboardClickTarget, focusTarget: keyboardFocusTarget } = keyboardTarget;
		const win = getWindow(keyboardFocusTarget);
		if (win.visualViewport && win.visualViewport.scale !== 1) return;
		if (activeElement(ownerDocument(keyboardFocusTarget)) === keyboardFocusTarget && (android || !win.visualViewport || getKeyboardViewportRef.current?.() != null)) return;
		event.preventDefault();
		programmaticKeyboardFocusRef.current = true;
		try {
			focusKeyboardInputWithoutPageScroll(keyboardFocusTarget);
		} finally {
			programmaticKeyboardFocusRef.current = false;
		}
		dispatchKeyboardClick(keyboardClickTarget, touch);
		if (activeElement(ownerDocument(keyboardFocusTarget)) === keyboardFocusTarget) keyboardFocusTarget.focus({ preventScroll: true });
	}
	const onTouchEnd = useStableCallback((event) => {
		focusTappedKeyboardInput(event);
		resetTouchTrackingState();
	});
	const contextValue = React$1.useMemo(() => ({
		onTouchStart,
		onTouchMove,
		onTouchEnd,
		onTouchCancel: resetTouchTrackingState
	}), [
		onTouchEnd,
		onTouchMove,
		onTouchStart,
		resetTouchTrackingState
	]);
	return /*#__PURE__*/ jsx(DrawerVirtualKeyboardContext.Provider, {
		value: contextValue,
		children
	});
}
function isKeyboardInputElement(element) {
	if (element.isContentEditable) return true;
	const win = getWindow(element);
	if (element instanceof win.HTMLTextAreaElement || element instanceof win.HTMLInputElement && KEYBOARD_INPUT_TYPES.has(element.type)) return !element.matches(":disabled");
	return false;
}
function resolveKeyboardInputTarget(target) {
	if (!isHTMLElement(target)) return null;
	if (isKeyboardInputElement(target)) return target.isContentEditable ? getContentEditableHost(target) : target;
	const control = closest(target, "label")?.control ?? null;
	return isHTMLElement(control) && isKeyboardInputElement(control) ? control : null;
}
function resolveKeyboardTouchTarget(target) {
	if (!isHTMLElement(target)) return null;
	const focusTarget = resolveKeyboardInputTarget(target);
	if (!focusTarget) return null;
	return {
		focusTarget,
		clickTarget: target
	};
}
function getContentEditableHost(element) {
	let host = element;
	while (host.parentElement?.isContentEditable) host = host.parentElement;
	return host;
}
function resolveKeyboardTouchTargetFromPoint(root, clientX, clientY) {
	const exactTarget = getElementAtPoint(root, clientX, clientY);
	const exactKeyboardTarget = resolveKeyboardTouchTarget(exactTarget);
	if (exactKeyboardTarget) return exactKeyboardTarget;
	if (isInteractiveElement(exactTarget) || closest(exactTarget, "label") != null) return KEYBOARD_TAP_BLOCKED;
	for (const [offsetX, offsetY] of [
		[0, INPUT_TAP_HIT_SLOP],
		[0, -16],
		[INPUT_TAP_HIT_SLOP, 0],
		[-16, 0]
	]) {
		const keyboardTarget = resolveKeyboardInputTarget(getElementAtPoint(root, clientX + offsetX, clientY + offsetY));
		if (keyboardTarget) return {
			focusTarget: keyboardTarget,
			clickTarget: keyboardTarget
		};
	}
	return null;
}
function dispatchKeyboardClick(target, touch) {
	const win = getWindow(target);
	const ClickEvent = win.PointerEvent ?? win.MouseEvent;
	target.dispatchEvent(new ClickEvent("click", {
		bubbles: true,
		cancelable: true,
		clientX: touch.clientX,
		clientY: touch.clientY,
		detail: 1,
		view: win
	}));
}
function animateKeyboardScroll(element, scrollTop) {
	const behavior = getWindow(element).matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth";
	element.scrollTo({
		top: scrollTop,
		behavior
	});
}
function focusKeyboardInputWithoutPageScroll(target) {
	const wasFocused = activeElement(ownerDocument(target)) === target;
	const restoreStyles = overrideGeometryDuringFocus(target, -2e3);
	try {
		if (wasFocused) target.blur();
		target.focus({ preventScroll: true });
	} finally {
		restoreStyles();
	}
}
function overrideGeometryDuringFocus(target, translateY) {
	const previousOpacity = target.style.opacity;
	const previousTransform = target.style.transform;
	const previousTransition = target.style.transition;
	target.style.transition = "none";
	target.style.opacity = "0";
	target.style.transform = `translateY(${translateY}px)`;
	return () => {
		target.style.opacity = previousOpacity;
		target.style.transform = previousTransform;
		target.style.transition = previousTransition;
	};
}
function findKeyboardScrollTarget(target, root) {
	const scrollStart = getParentNode(target);
	return findScrollableTouchTarget(scrollStart, root, "vertical") ?? findScrollableTouchTarget(scrollStart, root, "vertical", true);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/handle.mjs
/**
* Controls a Drawer imperatively and associates detached `Drawer.Trigger` components with a
* `Drawer.Root`. Create one with `Drawer.createHandle()` and pass it to the `handle` prop of the
* root and of any triggers rendered outside of it.
*
* The imperative methods take effect only while a root using this handle is mounted; calls made
* before a root attaches (or after it unmounts) are ignored.
*/
var DrawerHandle = class extends DialogHandle {};
/**
* Creates a new handle to connect a Drawer.Root with detached Drawer.Trigger components.
*/
function createDrawerHandle() {
	return new DrawerHandle();
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Backdrop: () => DrawerBackdrop,
	Close: () => DrawerClose,
	Content: () => DrawerContent,
	Description: () => DrawerDescription,
	Handle: () => DrawerHandle,
	Indent: () => DrawerIndent,
	IndentBackground: () => DrawerIndentBackground,
	Popup: () => DrawerPopup,
	Portal: () => DrawerPortal,
	Provider: () => DrawerProvider,
	Root: () => DrawerRoot,
	SwipeArea: () => DrawerSwipeArea,
	Title: () => DrawerTitle,
	Trigger: () => DrawerTrigger,
	Viewport: () => DrawerViewport,
	VirtualKeyboardProvider: () => DrawerVirtualKeyboardProvider,
	createHandle: () => createDrawerHandle
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/backdrop/DrawerBackdropDataAttributes.mjs
var DrawerBackdropDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed$1,
	endingStyle: () => endingStyle$1,
	open: () => open$1,
	startingStyle: () => startingStyle$1
});
/**
* Present when the drawer is open.
*/
const open$1 = open$3;
/**
* Present when the drawer is closed.
*/
const closed$1 = closed$3;
/**
* Present when the drawer begins animating in.
*/
const startingStyle$1 = startingStyle$2;
/**
* Present when the drawer is animating out.
*/
const endingStyle$1 = endingStyle$2;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/drawer/viewport/DrawerViewportDataAttributes.mjs
var DrawerViewportDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed,
	endingStyle: () => endingStyle,
	nested: () => nested,
	open: () => open,
	startingStyle: () => startingStyle
});
/**
* Present when the drawer is open.
*/
const open = open$3;
/**
* Present when the drawer is closed.
*/
const closed = closed$3;
/**
* Present when the drawer begins animating in.
*/
const startingStyle = startingStyle$2;
/**
* Present when the drawer is animating out.
*/
const endingStyle = endingStyle$2;
/**
* Present when the drawer is nested within another drawer.
*/
const nested = "data-nested";
//#endregion
export { DrawerSwipeAreaDataAttributes_exports as a, DrawerViewportCssVars_exports as i, DrawerBackdropDataAttributes_exports as n, index_parts_exports as r, DrawerViewportDataAttributes_exports as t };
