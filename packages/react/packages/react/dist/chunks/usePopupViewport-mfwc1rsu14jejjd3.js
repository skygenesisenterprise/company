"use client";
import { s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { U as ownerDocument } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useAnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { n as useAnimationsFinished } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { a as availableWidth, i as availableHeight, o as positionerHeight, s as positionerWidth } from "./usePositioner-en8f5abwv9w07ujw.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { t as usePreviousValue } from "./usePreviousValue-n96ow6zww0fa11mp.js";
import { t as getCssDimensions } from "./getCssDimensions-gm6utdnggqonyj4c.js";
import { t as adaptiveOrigin } from "./adaptiveOriginMiddleware-cy7n1tty6c4mgupz.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/viewport/CommonPopupCssVars.mjs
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
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/viewport/usePopupAutoResize.mjs
/**
* Allows the element to automatically resize based on its content while supporting animations.
*/
function usePopupAutoResize(parameters) {
	const { popupElement, positionerElement, content, mounted, onMeasureLayout: onMeasureLayoutParam, onMeasureLayoutComplete: onMeasureLayoutCompleteParam, side, direction } = parameters;
	const runOnceAnimationsFinish = useAnimationsFinished(popupElement, true);
	const animationFrame = useAnimationFrame();
	const committedDimensionsRef = React$1.useRef(null);
	const onMeasureLayout = useStableCallback(onMeasureLayoutParam);
	const onMeasureLayoutComplete = useStableCallback(onMeasureLayoutCompleteParam);
	const anchoringStyles = React$1.useMemo(() => getPopupAnchoringStyles(side, direction), [side, direction]);
	useIsoLayoutEffect(() => {
		if (!mounted) {
			committedDimensionsRef.current = null;
			return;
		}
		if (!popupElement || !positionerElement) return;
		const restoreAnchoringStyles = applyElementStyles(popupElement, anchoringStyles);
		setPopupCssSize(popupElement, "auto");
		const restorePopupPosition = overrideElementStyle(popupElement, "position", "static");
		const restorePopupTransform = overrideElementStyle(popupElement, "transform", "none");
		const restorePopupScale = overrideElementStyle(popupElement, "scale", "1");
		const restorePositionerAvailableSize = applyElementStyles(positionerElement, {
			[availableWidth]: "max-content",
			[availableHeight]: "max-content"
		});
		function restoreMeasurementOverrides() {
			restorePopupPosition();
			restorePopupTransform();
			restorePositionerAvailableSize();
			restorePopupScale();
		}
		onMeasureLayout();
		if (committedDimensionsRef.current === null) {
			setPositionerCssSize(positionerElement, "max-content");
			const dimensions = getCssDimensions(popupElement);
			committedDimensionsRef.current = dimensions;
			setPositionerCssSize(positionerElement, dimensions);
			restoreMeasurementOverrides();
			onMeasureLayoutComplete(null);
			return restoreAnchoringStyles;
		}
		setPositionerCssSize(positionerElement, "max-content");
		const previousDimensions = committedDimensionsRef.current;
		const newDimensions = getCssDimensions(popupElement);
		committedDimensionsRef.current = newDimensions;
		setPopupCssSize(popupElement, previousDimensions);
		restoreMeasurementOverrides();
		onMeasureLayoutComplete(previousDimensions);
		setPositionerCssSize(positionerElement, newDimensions);
		const abortController = new AbortController();
		animationFrame.request(() => {
			setPopupCssSize(popupElement, newDimensions);
			runOnceAnimationsFinish(() => {
				setPopupCssSize(popupElement, "auto");
			}, abortController.signal);
		});
		return () => {
			abortController.abort();
			animationFrame.cancel();
			restoreAnchoringStyles();
		};
	}, [
		content,
		popupElement,
		positionerElement,
		runOnceAnimationsFinish,
		animationFrame,
		mounted,
		onMeasureLayout,
		onMeasureLayoutComplete,
		anchoringStyles
	]);
}
function getPopupAnchoringStyles(side, direction) {
	const isPhysicalTop = side === "top";
	const isPhysicalLeft = side === "left" || side === (direction === "rtl" ? "inline-end" : "inline-start");
	if (!isPhysicalTop && !isPhysicalLeft) return EMPTY_OBJECT;
	return {
		position: "absolute",
		[isPhysicalTop ? "bottom" : "top"]: "0",
		[isPhysicalLeft ? "right" : "left"]: "0"
	};
}
function overrideElementStyle(element, property, value) {
	const originalValue = element.style.getPropertyValue(property);
	element.style.setProperty(property, value);
	return () => {
		element.style.setProperty(property, originalValue);
	};
}
function applyElementStyles(element, styles) {
	const restorers = Object.entries(styles).map(([key, value]) => overrideElementStyle(element, key, value));
	return () => {
		restorers.forEach((restore) => restore());
	};
}
function setPopupCssSize(popupElement, size) {
	setCssSize(popupElement, size, popupWidth, popupHeight);
}
function setPositionerCssSize(positionerElement, size) {
	setCssSize(positionerElement, size, positionerWidth, positionerHeight);
}
function setCssSize(element, size, widthVar, heightVar) {
	const isKeyword = typeof size === "string";
	element.style.setProperty(widthVar, isKeyword ? size : `${size.width}px`);
	element.style.setProperty(heightVar, isKeyword ? size : `${size.height}px`);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/viewport/CommonViewportDataAttributes.mjs
/**
* Indicates the direction from which the popup was activated.
* This can be used to create directional animations based on how the popup was triggered.
* Contains space-separated values for both horizontal and vertical axes.
* @type {`${'left' | 'right' | ''} ${'down' | 'up' | ''}`}
*/
const activationDirection = "data-activation-direction";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/viewport/usePopupViewport.mjs
const popupViewportStateMapping = { activationDirection: (value) => value ? { [activationDirection]: value } : null };
/**
* Builds morphing viewport containers for popups that animate between trigger-based content.
* Handles previous-content snapshots, auto-resize, and state attributes for transitions.
*/
function usePopupViewport(parameters) {
	const { store, side, children } = parameters;
	const direction = useDirection();
	const activeTrigger = store.useState("activeTriggerElement");
	const activeTriggerId = store.useState("activeTriggerId");
	const open = store.useState("open");
	const payload = store.useState("payload");
	const mounted = store.useState("mounted");
	const popupElement = store.useState("popupElement");
	const positionerElement = store.useState("positionerElement");
	const previousActiveTrigger = usePreviousValue(open ? activeTrigger : null);
	const currentContentKey = usePopupContentKey(activeTriggerId, payload);
	const capturedNodeRef = React$1.useRef(null);
	const [previousContentNode, setPreviousContentNode] = React$1.useState(null);
	const [newTriggerOffset, setNewTriggerOffset] = React$1.useState(null);
	const currentContainerRef = React$1.useRef(null);
	const previousContainerRef = React$1.useRef(null);
	const onAnimationsFinished = useAnimationsFinished(currentContainerRef, true);
	const cleanupFrame = useAnimationFrame();
	const cleanupControllerRef = React$1.useRef(null);
	const [previousContentDimensions, setPreviousContentDimensions] = React$1.useState(null);
	const [showStartingStyleAttribute, setShowStartingStyleAttribute] = React$1.useState(false);
	useIsoLayoutEffect(() => {
		store.set("adaptiveOrigin", adaptiveOrigin);
		return () => {
			store.set("adaptiveOrigin", void 0);
		};
	}, [store]);
	const handleMeasureLayout = useStableCallback(() => {
		currentContainerRef.current?.style.setProperty("animation", "none");
		currentContainerRef.current?.style.setProperty("transition", "none");
		previousContainerRef.current?.style.setProperty("display", "none");
	});
	const handleMeasureLayoutComplete = useStableCallback((previousDimensions) => {
		currentContainerRef.current?.style.removeProperty("animation");
		currentContainerRef.current?.style.removeProperty("transition");
		previousContainerRef.current?.style.removeProperty("display");
		if (previousDimensions) setPreviousContentDimensions(previousDimensions);
	});
	const armViewportCleanup = useStableCallback(() => {
		cleanupControllerRef.current?.abort();
		const controller = new AbortController();
		cleanupControllerRef.current = controller;
		onAnimationsFinished(() => {
			setPreviousContentNode(null);
			setPreviousContentDimensions(null);
			capturedNodeRef.current = null;
		}, controller.signal);
	});
	const lastHandledTriggerRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		if (!open || !mounted) lastHandledTriggerRef.current = null;
	}, [open, mounted]);
	useIsoLayoutEffect(() => {
		if (open && activeTrigger && previousActiveTrigger && activeTrigger !== previousActiveTrigger && lastHandledTriggerRef.current !== activeTrigger && capturedNodeRef.current) {
			setPreviousContentNode(capturedNodeRef.current);
			setShowStartingStyleAttribute(true);
			const offset = calculateRelativePosition(previousActiveTrigger, activeTrigger);
			setNewTriggerOffset(offset);
			lastHandledTriggerRef.current = activeTrigger;
		}
	}, [
		open,
		activeTrigger,
		previousActiveTrigger
	]);
	useIsoLayoutEffect(() => {
		if (previousContentNode == null) return;
		cleanupControllerRef.current?.abort();
		setShowStartingStyleAttribute(true);
		cleanupFrame.request(() => {
			ReactDOM.flushSync(() => {
				setShowStartingStyleAttribute(false);
			});
			armViewportCleanup();
		});
	}, [
		currentContentKey,
		previousContentNode,
		armViewportCleanup,
		cleanupFrame
	]);
	useIsoLayoutEffect(() => {
		const source = currentContainerRef.current;
		if (!source) return;
		const wrapper = ownerDocument(source).createElement("div");
		for (const child of Array.from(source.childNodes)) wrapper.appendChild(child.cloneNode(true));
		capturedNodeRef.current = wrapper;
	});
	const isTransitioning = previousContentNode != null;
	let childrenToRender;
	if (!isTransitioning) childrenToRender = /*#__PURE__*/ jsx("div", {
		"data-current": true,
		ref: currentContainerRef,
		children
	}, currentContentKey);
	else childrenToRender = /*#__PURE__*/ jsxs(React$1.Fragment, { children: [/*#__PURE__*/ jsx("div", {
		"data-previous": true,
		inert: inertValue(true),
		ref: previousContainerRef,
		style: {
			...previousContentDimensions ? {
				[popupWidth]: `${previousContentDimensions.width}px`,
				[popupHeight]: `${previousContentDimensions.height}px`
			} : null,
			position: "absolute"
		},
		"data-ending-style": showStartingStyleAttribute ? void 0 : ""
	}, "previous"), /*#__PURE__*/ jsx("div", {
		"data-current": true,
		ref: currentContainerRef,
		"data-starting-style": showStartingStyleAttribute ? "" : void 0,
		children
	}, currentContentKey)] });
	useIsoLayoutEffect(() => {
		const container = previousContainerRef.current;
		if (!container || !previousContentNode) return;
		container.replaceChildren(...Array.from(previousContentNode.childNodes));
	}, [previousContentNode]);
	usePopupAutoResize({
		popupElement,
		positionerElement,
		mounted,
		content: payload,
		onMeasureLayout: handleMeasureLayout,
		onMeasureLayoutComplete: handleMeasureLayoutComplete,
		side,
		direction
	});
	const state = {
		activationDirection: getActivationDirection(newTriggerOffset),
		transitioning: isTransitioning
	};
	return {
		children: childrenToRender,
		state
	};
}
/**
* Returns a string describing the provided offset.
* It describes both the horizontal and vertical offset, separated by a space.
*
* @param offset
*/
function getActivationDirection(offset) {
	if (!offset) return;
	return `${getValueWithTolerance(offset.horizontal, "right", "left")} ${getValueWithTolerance(offset.vertical, "down", "up")}`;
}
/**
* Returns a label describing the value (positive/negative) treating values
* within a tolerance of 5 as zero.
*
* @param value Value to check
* @param positiveLabel
* @param negativeLabel
* @returns If abs(value) <= 5, returns an empty string. Otherwise returns positiveLabel or negativeLabel.
*/
function getValueWithTolerance(value, positiveLabel, negativeLabel) {
	if (value > 5) return positiveLabel;
	if (value < -5) return negativeLabel;
	return "";
}
/**
* Calculates the relative position between centers of two elements.
*/
function calculateRelativePosition(from, to) {
	const fromRect = from.getBoundingClientRect();
	const toRect = to.getBoundingClientRect();
	return {
		horizontal: toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2),
		vertical: toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2)
	};
}
/**
* Returns a key that forces remounting content when triggers change or a payload is updated.
*/
function usePopupContentKey(activeTriggerId, payload) {
	const [contentKey, setContentKey] = React$1.useState(0);
	const previousActiveTriggerIdRef = React$1.useRef(activeTriggerId);
	const previousPayloadRef = React$1.useRef(payload);
	const pendingPayloadUpdateRef = React$1.useRef(false);
	useIsoLayoutEffect(() => {
		const previousActiveTriggerId = previousActiveTriggerIdRef.current;
		const previousPayload = previousPayloadRef.current;
		const triggerIdChanged = activeTriggerId !== previousActiveTriggerId;
		const payloadChanged = payload !== previousPayload;
		if (triggerIdChanged) {
			setContentKey((value) => value + 1);
			pendingPayloadUpdateRef.current = !payloadChanged;
		} else if (pendingPayloadUpdateRef.current && payloadChanged) {
			setContentKey((value) => value + 1);
			pendingPayloadUpdateRef.current = false;
		}
		previousActiveTriggerIdRef.current = activeTriggerId;
		previousPayloadRef.current = payload;
	}, [activeTriggerId, payload]);
	return `${activeTriggerId ?? "current"}-${contentKey}`;
}
//#endregion
export { usePopupViewport as n, popupViewportStateMapping as t };
