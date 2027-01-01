"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as useMergedRefs, l as warn } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, P as triggerPress, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { n as endingStyle$1, r as startingStyle$1 } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as AnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { n as useAnimationsFinished, t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
function useCollapsibleRoot(parameters) {
	const { open: openParam, defaultOpen = false, onOpenChange, disabled } = parameters;
	const [open, setOpen] = useControlled({
		controlled: openParam,
		default: defaultOpen,
		name: "Collapsible",
		state: "open"
	});
	const { mounted, setMounted, transitionStatus } = useTransitionStatus(open, true, true);
	const defaultPanelId = useBaseUiId();
	const [registeredPanelId, setPanelIdState] = React$1.useState();
	const panelId = registeredPanelId === null ? void 0 : registeredPanelId ?? defaultPanelId;
	const handleTrigger = useStableCallback((event) => {
		const nextOpen = !open;
		const eventDetails = createChangeEventDetails(triggerPress, event.nativeEvent);
		onOpenChange(nextOpen, eventDetails);
		if (eventDetails.isCanceled) return;
		setOpen(nextOpen);
	});
	return React$1.useMemo(() => ({
		defaultPanelId,
		disabled,
		handleTrigger,
		mounted,
		onOpenChange,
		open,
		panelId,
		setMounted,
		setOpen,
		setPanelIdState,
		state: {
			open,
			disabled,
			transitionStatus
		},
		transitionStatus
	}), [
		defaultPanelId,
		disabled,
		handleTrigger,
		mounted,
		onOpenChange,
		open,
		panelId,
		setMounted,
		setOpen,
		setPanelIdState,
		transitionStatus
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/root/CollapsibleRootContext.mjs
const CollapsibleRootContext = /*#__PURE__*/ React$1.createContext(void 0);
CollapsibleRootContext.displayName = "CollapsibleRootContext";
function useCollapsibleRootContext() {
	const context = React$1.useContext(CollapsibleRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(15, "CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelDataAttributes.mjs
var CollapsiblePanelDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed,
	endingStyle: () => endingStyle,
	open: () => open,
	startingStyle: () => startingStyle
});
/**
* Present when the collapsible panel is open.
*/
const open = "data-open";
/**
* Present when the collapsible panel is closed.
*/
const closed = "data-closed";
/**
* Present when the panel begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the panel is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/trigger/CollapsibleTriggerDataAttributes.mjs
var CollapsibleTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	panelOpen: () => panelOpen
});
/**
* Present when the collapsible panel is open.
*/
const panelOpen = "data-panel-open";
/**
* Present when the trigger or the collapsible is disabled.
*/
const disabled = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/collapsibleOpenStateMapping.mjs
const PANEL_OPEN_HOOK = { [open]: "" };
const PANEL_CLOSED_HOOK = { [closed]: "" };
const triggerOpenStateMapping = { open(value) {
	if (value) return { [panelOpen]: "" };
	return null;
} };
const collapsibleOpenStateMapping = { open(value) {
	if (value) return PANEL_OPEN_HOOK;
	return PANEL_CLOSED_HOOK;
} };
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.mjs
const EMPTY_DIMENSIONS = {
	height: void 0,
	width: void 0
};
function useCollapsiblePanel(parameters) {
	const { externalRef, hiddenUntilFound, id: idParam, keepMounted } = parameters;
	const { defaultPanelId, mounted, onOpenChange, open, setMounted, setOpen, setPanelIdState, transitionStatus } = useCollapsibleRootContext();
	const registeredId = idParam || void 0;
	useIsoLayoutEffect(() => {
		setPanelIdState((currentId) => registeredId ?? (currentId === null ? void 0 : currentId));
		return () => {
			setPanelIdState((currentId) => currentId === registeredId ? null : currentId);
		};
	}, [registeredId, setPanelIdState]);
	const panelRef = React$1.useRef(null);
	const animationTypeRef = React$1.useRef(null);
	const [dimensions, setDimensions] = React$1.useState(EMPTY_DIMENSIONS);
	const lastMeasuredDimensionsRef = React$1.useRef(EMPTY_DIMENSIONS);
	const shouldSkipNextOpenRef = React$1.useRef(false);
	const shouldPreventMountAnimationRef = React$1.useRef(open);
	const shouldPreventActivityResumeAnimationRef = React$1.useRef(false);
	const [forcePanelIdle, setForcePanelIdle] = React$1.useState(false);
	const pendingTemporaryStyleRestoreRef = React$1.useRef(null);
	const mergedPanelRef = useMergedRefs(externalRef, panelRef);
	const latestOpenRef = useValueAsRef(open);
	const runOnceCloseAnimationsFinish = useAnimationsFinished(panelRef);
	const hidden = !open && !mounted;
	const panelTransitionStatus = forcePanelIdle ? "idle" : transitionStatus;
	const shouldPreventOpenAnimation = open && (shouldPreventMountAnimationRef.current || shouldPreventActivityResumeAnimationRef.current);
	const renderedDimensions = !open && mounted && animationTypeRef.current === "css-animation" && dimensions.height === void 0 && dimensions.width === void 0 ? lastMeasuredDimensionsRef.current : dimensions;
	const shouldPersistHiddenTransitionStyles = hiddenUntilFound && hidden && animationTypeRef.current !== "css-animation";
	const setMeasuredDimensions = useStableCallback((nextDimensions) => {
		lastMeasuredDimensionsRef.current = nextDimensions;
		setDimensions(nextDimensions);
	});
	const restorePendingTemporaryStyle = useStableCallback(() => {
		pendingTemporaryStyleRestoreRef.current?.();
		pendingTemporaryStyleRestoreRef.current = null;
	});
	const handleEffectTeardown = useStableCallback(() => {
		if (open && mounted && animationTypeRef.current === "css-animation") shouldPreventActivityResumeAnimationRef.current = true;
		restorePendingTemporaryStyle();
	});
	useIsoLayoutEffect(() => {
		if (forcePanelIdle && transitionStatus !== "starting") setForcePanelIdle(false);
	}, [forcePanelIdle, transitionStatus]);
	React$1.useEffect(() => handleEffectTeardown, [handleEffectTeardown]);
	useIsoLayoutEffect(() => {
		if (!open) {
			shouldPreventMountAnimationRef.current = false;
			shouldPreventActivityResumeAnimationRef.current = false;
		}
		const panel = panelRef.current;
		if (!panel) return;
		if (!open) restorePendingTemporaryStyle();
		const animationType = getAnimationType(panel, shouldPreventOpenAnimation);
		animationTypeRef.current = animationType;
		if (open && transitionStatus === "starting") {
			const skipNextOpen = shouldSkipNextOpenRef.current;
			shouldSkipNextOpenRef.current = false;
			const restoreLayoutStyles = animationType === "css-transition" ? resetLayoutStyles(panel) : void 0;
			setMeasuredDimensions(getDimensions(panel));
			if (animationType === "css-animation") setTemporaryStyle(panel, "animation-name", "none")();
			if (skipNextOpen && animationType !== "none") {
				const restoreDuration = setTemporaryStyle(panel, animationType === "css-transition" ? "transition-duration" : "animation-duration", "0s");
				restorePendingTemporaryStyle();
				pendingTemporaryStyleRestoreRef.current = restoreDuration;
			}
			if (skipNextOpen || animationType === "none") setForcePanelIdle(true);
			return restoreLayoutStyles;
		}
		if (open && transitionStatus === "idle" && shouldPreventMountAnimationRef.current && animationType === "css-animation") lastMeasuredDimensionsRef.current = getDimensions(panel);
		else if (!open && mounted && (transitionStatus === "idle" || transitionStatus === "starting")) {
			if (animationType === "none") {
				setDimensions(EMPTY_DIMENSIONS);
				setMounted(false);
			} else setMeasuredDimensions(getDimensions(panel));
		} else if (transitionStatus === "ending") {
			const nextDimensions = animationType !== "none" && getDimensions(panel);
			if (nextDimensions && (nextDimensions.height > 0 || nextDimensions.width > 0)) {
				setMeasuredDimensions(nextDimensions);
				if (animationType === "css-animation") setTemporaryStyle(panel, "animation-name", "none")();
			} else setMounted(false);
		}
	}, [
		mounted,
		open,
		restorePendingTemporaryStyle,
		setMeasuredDimensions,
		setMounted,
		shouldPreventOpenAnimation,
		transitionStatus
	]);
	useOpenChangeComplete({
		enabled: open && mounted && panelTransitionStatus === "idle",
		open: true,
		ref: panelRef,
		onComplete() {
			if (open) setDimensions(EMPTY_DIMENSIONS);
		}
	});
	React$1.useEffect(() => {
		if (open || !mounted || panelTransitionStatus !== "ending") return;
		function handleComplete() {
			if (latestOpenRef.current) return;
			setMounted(false);
			setDimensions(EMPTY_DIMENSIONS);
		}
		if (!panelRef.current) {
			handleComplete();
			return;
		}
		const abortController = new AbortController();
		const endingStyleFrame = AnimationFrame.request(() => {
			runOnceCloseAnimationsFinish(handleComplete, abortController.signal);
		});
		return () => {
			AnimationFrame.cancel(endingStyleFrame);
			abortController.abort();
		};
	}, [
		latestOpenRef,
		mounted,
		open,
		panelTransitionStatus,
		runOnceCloseAnimationsFinish,
		setMounted
	]);
	useIsoLayoutEffect(() => {
		if (hiddenUntilFound && hidden) panelRef.current?.setAttribute("hidden", "until-found");
	}, [hidden, hiddenUntilFound]);
	React$1.useEffect(function registerBeforeMatchListener() {
		const panel = panelRef.current;
		if (!panel) return;
		const revealDecisionTimeout = Timeout.create();
		let revertRevealFrame = -1;
		const scheduleRevealRevert = (revertSkippedMotion, restoreStartingStyle) => {
			revealDecisionTimeout.start(0, () => {
				if (latestOpenRef.current) return;
				revertRevealFrame = AnimationFrame.request(() => {
					if (latestOpenRef.current) return;
					if (revertSkippedMotion) shouldSkipNextOpenRef.current = false;
					if (restoreStartingStyle) panel.setAttribute(startingStyle, "");
					panel.setAttribute("hidden", "until-found");
				});
			});
		};
		const handleBeforeMatch = (event) => {
			const eventDetails = createChangeEventDetails(none, event);
			onOpenChange(true, eventDetails);
			if (eventDetails.isCanceled) {
				scheduleRevealRevert(false, false);
				return;
			}
			shouldSkipNextOpenRef.current = true;
			const hadStartingStyle = panel.hasAttribute(startingStyle);
			panel.removeAttribute(startingStyle);
			setOpen(true);
			scheduleRevealRevert(true, hadStartingStyle);
		};
		const cleanupBeforeMatchListener = addEventListener(panel, "beforematch", handleBeforeMatch);
		return () => {
			revealDecisionTimeout.clear();
			AnimationFrame.cancel(revertRevealFrame);
			cleanupBeforeMatchListener();
		};
	}, [
		latestOpenRef,
		onOpenChange,
		setOpen
	]);
	return {
		height: renderedDimensions.height,
		props: {
			...shouldPersistHiddenTransitionStyles ? { [startingStyle]: "" } : void 0,
			hidden,
			id: idParam ?? defaultPanelId
		},
		ref: mergedPanelRef,
		shouldPreventOpenAnimation,
		shouldRender: keepMounted || hiddenUntilFound || mounted || open,
		transitionStatus: panelTransitionStatus,
		width: renderedDimensions.width
	};
}
function getDimensions(element) {
	return {
		height: element.scrollHeight,
		width: element.scrollWidth
	};
}
function getAnimationType(element, hasSuppressedMountAnimation) {
	const panelStyles = getWindow(element).getComputedStyle(element);
	const hasAnimation = (panelStyles.animationName.split(",").map((name) => name.trim()).some((name) => name !== "" && name !== "none") || hasSuppressedMountAnimation) && hasNonZeroDuration(panelStyles.animationDuration);
	if (hasNonZeroDuration(panelStyles.transitionDuration)) {
		if (hasAnimation) warn("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used.");
		return "css-transition";
	}
	return hasAnimation ? "css-animation" : "none";
}
function hasNonZeroDuration(value) {
	return value.split(",").some((part) => Number.parseFloat(part) > 0);
}
/**
* Temporarily overrides an inline style property and returns a cleanup that
* restores the previous inline value and priority.
* @param element - The element whose inline style should be updated.
* @param property - The CSS property name to override.
* @param value - The temporary value to assign.
* @returns A cleanup function that restores the original inline style state.
*/
function setTemporaryStyle(element, property, value) {
	const previousValue = element.style.getPropertyValue(property);
	const previousPriority = element.style.getPropertyPriority(property);
	element.style.setProperty(property, value);
	return () => element.style.setProperty(property, previousValue, previousPriority);
}
/**
* Temporarily resets inline alignment styles that can distort scroll-based
* size measurements, then restores them on the next animation frame.
* @param element - The panel element being measured.
* @returns A cleanup function that cancels the scheduled restore and reapplies
* the original inline layout styles immediately.
*/
function resetLayoutStyles(element) {
	const originalLayoutStyles = {
		"justify-content": element.style.justifyContent,
		"align-items": element.style.alignItems,
		"align-content": element.style.alignContent,
		"justify-items": element.style.justifyItems
	};
	Object.keys(originalLayoutStyles).forEach((key) => {
		element.style.setProperty(key, "initial", "important");
	});
	function restoreLayoutStyles() {
		Object.entries(originalLayoutStyles).forEach(([key, value]) => {
			element.style.setProperty(key, value);
		});
	}
	const frame = AnimationFrame.request(restoreLayoutStyles);
	return () => {
		AnimationFrame.cancel(frame);
		restoreLayoutStyles();
	};
}
//#endregion
export { CollapsiblePanelDataAttributes_exports as a, useCollapsibleRoot as c, CollapsibleTriggerDataAttributes_exports as i, collapsibleOpenStateMapping as n, CollapsibleRootContext as o, triggerOpenStateMapping as r, useCollapsibleRootContext as s, useCollapsiblePanel as t };
