"use client";
import { i as BASE_UI_SWIPE_IGNORE_ATTRIBUTE } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, H as getTarget, U as ownerDocument } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { t as findScrollableAncestor } from "./scrollable-k8qqu3ctjyzh8qo0.js";
import { t as getMaxScrollOffset } from "./scrollEdges-mu33th05extl4rh3.js";
import { t as getElementTransform } from "./getElementTransform-bmert4fdbtz7v540.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/getElementAtPoint.mjs
function getElementAtPoint(root, x, y) {
	return typeof root?.elementFromPoint === "function" ? root.elementFromPoint(x, y) : null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/useSwipeDismiss.mjs
const DEFAULT_SWIPE_THRESHOLD = 40;
const REVERSE_CANCEL_THRESHOLD = 10;
const MIN_VELOCITY_DURATION_MS = 50;
const MIN_RELEASE_VELOCITY_DURATION_MS = 4;
const MAX_RELEASE_VELOCITY_AGE_MS = 80;
const MIN_VELOCITY_SAMPLE_DISTANCE = 1;
const DEFAULT_IGNORE_SELECTOR = "button,a,input,select,textarea,label,[role=\"button\"]";
const AXIS_LOCK_SLOP = 6;
const AXIS_LOCK_BIAS = 2;
const AXIS_SWIPE_IGNORE_SELECTORS = {
	horizontal: `[${BASE_UI_SWIPE_IGNORE_ATTRIBUTE}="x"]`,
	vertical: `[${BASE_UI_SWIPE_IGNORE_ATTRIBUTE}="y"]`
};
/**
* Per-gesture record of whether the swipe or native scrolling owns a touch. A press over a scroll
* container waits for its scroll edge, and a press over a cross-axis gesture target waits until the
* swipe axis wins.
*/
function getDisplacement(direction, deltaX, deltaY) {
	switch (direction) {
		case "up": return -deltaY;
		case "down": return deltaY;
		case "left": return -deltaX;
		case "right": return deltaX;
		default: return 0;
	}
}
function applyDirectionalDamping(deltaX, deltaY, directions) {
	const dampAxis = (delta, negative, positive) => delta < 0 && !directions.includes(negative) || delta > 0 && !directions.includes(positive) ? Math.sign(delta) * Math.abs(delta) ** .5 : delta;
	return {
		x: dampAxis(deltaX, "left", "right"),
		y: dampAxis(deltaY, "up", "down")
	};
}
function updateSwipeCancelBaseline(baseline, position, movement) {
	const clampAxis = (pos, base, move) => move < 0 && pos > base || move > 0 && pos < base ? pos : base;
	return {
		x: clampAxis(position.x, baseline.x, movement.x),
		y: clampAxis(position.y, baseline.y, movement.y)
	};
}
function shouldCancelReverseSwipe(directions, maxDisplacement, currentDisplacement) {
	return !(directions.includes("left") && directions.includes("right")) && !(directions.includes("up") && directions.includes("down")) && maxDisplacement - currentDisplacement >= REVERSE_CANCEL_THRESHOLD;
}
function getDismissDirection(directions, deltaX, deltaY, threshold) {
	return directions.find((direction) => getDisplacement(direction, deltaX, deltaY) > threshold);
}
function getValidTimeStamp(timeStamp) {
	return Number.isFinite(timeStamp) && timeStamp > 0 ? timeStamp : null;
}
function getDragTransform(dragOffset, scale) {
	return `translate3d(${dragOffset.x}px,${dragOffset.y}px,0) scale(${scale})`;
}
function safelyChangePointerCapture(element, pointerId, method) {
	const pointerCaptureMethod = element[method];
	if (typeof pointerCaptureMethod !== "function") return;
	try {
		pointerCaptureMethod.call(element, pointerId);
	} catch (error) {
		if (error && typeof error === "object" && "name" in error && error.name === "NotFoundError") return;
		throw error;
	}
}
function useSwipeDismiss(options) {
	const { enabled, directions, elementRef, movementCssVars, canStart, ignoreSelectorWhenTouch = true, ignoreScrollableAncestors = false, swipeThreshold: swipeThresholdProp, onDismiss, onProgress, onCancel, onSwipeStart, onRelease, onSwipingChange, trackDrag = true, scrollEdgeDirections = directions } = options;
	const primaryDirection = directions.length === 1 ? directions[0] : void 0;
	const swipeThresholdDefault = Math.max(0, typeof swipeThresholdProp === "number" ? swipeThresholdProp : DEFAULT_SWIPE_THRESHOLD);
	const hasHorizontal = directions.includes("left") || directions.includes("right");
	const hasVertical = directions.includes("up") || directions.includes("down");
	const scrollAxis = hasHorizontal ? "horizontal" : "vertical";
	const [isSwiping, setIsSwiping] = React$1.useState(false);
	const [dragDismissed, setDragDismissed] = React$1.useState(false);
	const dragStartPosRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const dragOffsetRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const lastMovePosRef = React$1.useRef(null);
	const initialTransformRef = React$1.useRef({
		x: 0,
		y: 0,
		scale: 1
	});
	const intendedSwipeDirectionRef = React$1.useRef(void 0);
	const maxSwipeDisplacementRef = React$1.useRef(0);
	const cancelledSwipeRef = React$1.useRef(false);
	const swipeCancelBaselineRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const isFirstPointerMoveRef = React$1.useRef(false);
	const pendingSwipeStartPosRef = React$1.useRef(null);
	const pendingSwipeStartTimeRef = React$1.useRef(null);
	const touchGestureRef = React$1.useRef(null);
	const sawPrimaryButtonsOnMoveRef = React$1.useRef(false);
	const elementSizeRef = React$1.useRef({
		width: 0,
		height: 0
	});
	const swipeProgressRef = React$1.useRef(0);
	const swipeThresholdRef = React$1.useRef(swipeThresholdDefault);
	const swipeThresholdFunctionRef = React$1.useRef(null);
	const swipeStartTimeRef = React$1.useRef(null);
	const lastDragSampleRef = React$1.useRef(null);
	const hasStationarySampleRef = React$1.useRef(false);
	const lastDragVelocityRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const lastProgressDetailsRef = React$1.useRef(null);
	const isSwipingRef = React$1.useRef(false);
	const dragStyleSnapshotRef = React$1.useRef(null);
	const setSwiping = useStableCallback((nextSwiping) => {
		if (isSwipingRef.current === nextSwiping) return;
		isSwipingRef.current = nextSwiping;
		setIsSwiping(nextSwiping);
		onSwipingChange?.(nextSwiping);
	});
	function resolveSwipeThreshold(direction) {
		if (!direction) return;
		const element = elementRef.current;
		const thresholdFunction = swipeThresholdFunctionRef.current;
		if (!element || !thresholdFunction) return;
		const value = thresholdFunction({
			element,
			direction
		});
		swipeThresholdRef.current = Math.max(0, value);
	}
	const updateSwipeProgress = useStableCallback((progress, details) => {
		const nextProgress = Number.isFinite(progress) ? clamp(progress, 0, 1) : 0;
		const progressChanged = nextProgress !== swipeProgressRef.current;
		let detailsChanged = false;
		if (details) {
			const lastDetails = lastProgressDetailsRef.current;
			detailsChanged = !lastDetails || lastDetails.deltaX !== details.deltaX || lastDetails.deltaY !== details.deltaY || lastDetails.direction !== details.direction;
		}
		if (!progressChanged && !detailsChanged) return;
		swipeProgressRef.current = nextProgress;
		if (details) lastProgressDetailsRef.current = details;
		else if (progressChanged) lastProgressDetailsRef.current = null;
		onProgress?.(nextProgress, details);
	});
	const syncDragStyles = useStableCallback((swiping) => {
		const element = elementRef.current;
		if (!trackDrag || !element) {
			if (!swiping) dragStyleSnapshotRef.current = null;
			return;
		}
		const style = element.style;
		const dragStyleSnapshot = dragStyleSnapshotRef.current;
		if (swiping) {
			if (!dragStyleSnapshot) dragStyleSnapshotRef.current = [style.transition, style.transform];
			style.transition = "none";
		} else if (dragStyleSnapshot) {
			[style.transition, style.transform] = dragStyleSnapshot;
			dragStyleSnapshotRef.current = null;
		}
		const dragOffset = dragOffsetRef.current;
		const initialTransform = initialTransformRef.current;
		const deltaX = dragOffset.x - initialTransform.x;
		const deltaY = dragOffset.y - initialTransform.y;
		if (swiping) style.transform = getDragTransform(dragOffset, initialTransform.scale);
		style.setProperty(movementCssVars.x, `${deltaX}px`);
		style.setProperty(movementCssVars.y, `${deltaY}px`);
	});
	function recordDragSample(offset, timeStamp) {
		if (timeStamp === null) return;
		const lastSample = lastDragSampleRef.current;
		if (lastSample && timeStamp > lastSample.time) {
			const stationary = Math.abs(offset.x - lastSample.x) < MIN_VELOCITY_SAMPLE_DISTANCE && Math.abs(offset.y - lastSample.y) < MIN_VELOCITY_SAMPLE_DISTANCE;
			const skipSample = stationary && !hasStationarySampleRef.current;
			hasStationarySampleRef.current = stationary;
			if (skipSample) return;
			const durationMs = Math.max(timeStamp - lastSample.time, MIN_RELEASE_VELOCITY_DURATION_MS);
			lastDragVelocityRef.current = {
				x: (offset.x - lastSample.x) / durationMs,
				y: (offset.y - lastSample.y) / durationMs
			};
		}
		lastDragSampleRef.current = {
			x: offset.x,
			y: offset.y,
			time: timeStamp
		};
	}
	const reset = React$1.useCallback(() => {
		setSwiping(false);
		setDragDismissed(false);
		updateSwipeProgress(0);
		swipeThresholdRef.current = swipeThresholdDefault;
		swipeThresholdFunctionRef.current = null;
		dragStartPosRef.current = {
			x: 0,
			y: 0
		};
		dragOffsetRef.current = {
			x: 0,
			y: 0
		};
		initialTransformRef.current = {
			x: 0,
			y: 0,
			scale: 1
		};
		intendedSwipeDirectionRef.current = void 0;
		maxSwipeDisplacementRef.current = 0;
		cancelledSwipeRef.current = false;
		swipeCancelBaselineRef.current = {
			x: 0,
			y: 0
		};
		isFirstPointerMoveRef.current = false;
		lastMovePosRef.current = null;
		pendingSwipeStartPosRef.current = null;
		touchGestureRef.current = null;
		sawPrimaryButtonsOnMoveRef.current = false;
		elementSizeRef.current = {
			width: 0,
			height: 0
		};
		swipeStartTimeRef.current = null;
		lastDragSampleRef.current = null;
		hasStationarySampleRef.current = false;
		lastDragVelocityRef.current = {
			x: 0,
			y: 0
		};
		lastProgressDetailsRef.current = null;
		syncDragStyles(false);
	}, [
		setSwiping,
		swipeThresholdDefault,
		syncDragStyles,
		updateSwipeProgress
	]);
	function getPrimaryPointerPosition(event) {
		if ("touches" in event) {
			const touch = event.touches[0];
			return touch ? {
				x: touch.clientX,
				y: touch.clientY
			} : null;
		}
		return {
			x: event.clientX,
			y: event.clientY
		};
	}
	function isTouchLikeEvent(event) {
		return "touches" in event || event.pointerType === "touch";
	}
	function isAllowedToStart(position, event) {
		return !canStart || canStart(position, {
			nativeEvent: event.nativeEvent,
			direction: primaryDirection
		});
	}
	function getTargetAtPoint(position, nativeEvent) {
		const root = elementRef.current?.getRootNode();
		return getElementAtPoint(root, position.x, position.y) ?? getTarget(nativeEvent);
	}
	function startSwipeAtPosition(event, position) {
		const touchLike = isTouchLikeEvent(event);
		const target = getTargetAtPoint(position, event.nativeEvent);
		if (closest(target, DEFAULT_IGNORE_SELECTOR) && (!touchLike || ignoreSelectorWhenTouch)) return false;
		const element = elementRef.current;
		if (ignoreScrollableAncestors && !touchLike && element && target && findScrollableAncestor(target, element, scrollAxis) != null) return false;
		cancelledSwipeRef.current = false;
		intendedSwipeDirectionRef.current = void 0;
		maxSwipeDisplacementRef.current = 0;
		dragStartPosRef.current = position;
		swipeStartTimeRef.current = getValidTimeStamp(event.timeStamp);
		lastDragSampleRef.current = null;
		hasStationarySampleRef.current = false;
		lastDragVelocityRef.current = {
			x: 0,
			y: 0
		};
		swipeCancelBaselineRef.current = position;
		lastMovePosRef.current = position;
		swipeThresholdRef.current = swipeThresholdDefault;
		swipeThresholdFunctionRef.current = typeof swipeThresholdProp === "function" ? swipeThresholdProp : null;
		if (element) {
			elementSizeRef.current = {
				width: element.offsetWidth,
				height: element.offsetHeight
			};
			resolveSwipeThreshold(primaryDirection);
			const transform = getElementTransform(element);
			initialTransformRef.current = transform;
			dragOffsetRef.current = {
				x: transform.x,
				y: transform.y
			};
			recordDragSample({
				x: transform.x,
				y: transform.y
			}, swipeStartTimeRef.current);
			if (!("touches" in event)) safelyChangePointerCapture(element, event.pointerId, "setPointerCapture");
		}
		onSwipeStart?.(event.nativeEvent);
		setSwiping(true);
		isFirstPointerMoveRef.current = true;
		updateSwipeProgress(0);
		syncDragStyles(true);
		return true;
	}
	function resetPendingSwipeState() {
		pendingSwipeStartPosRef.current = null;
		touchGestureRef.current = null;
		lastMovePosRef.current = null;
	}
	function cancelSwipeInteraction(event) {
		resetPendingSwipeState();
		if (!isSwipingRef.current) return;
		setSwiping(false);
		const resolvedInitialTransform = initialTransformRef.current;
		dragOffsetRef.current = {
			x: resolvedInitialTransform.x,
			y: resolvedInitialTransform.y
		};
		sawPrimaryButtonsOnMoveRef.current = false;
		syncDragStyles(false);
		const element = elementRef.current;
		if (element) safelyChangePointerCapture(element, event.pointerId, "releasePointerCapture");
		updateSwipeProgress(0, {
			deltaX: 0,
			deltaY: 0,
			direction: void 0
		});
		onCancel?.(event.nativeEvent);
	}
	function createTouchGesture(event, position) {
		if (!isTouchLikeEvent(event)) return null;
		const nativeEvent = event.nativeEvent;
		const crossScrollAxis = scrollAxis === "vertical" ? "horizontal" : "vertical";
		const pageRoot = ownerDocument(elementRef.current).documentElement;
		const eventTarget = getTarget(nativeEvent);
		const scrollTarget = findScrollableAncestor(eventTarget, pageRoot, scrollAxis);
		const crossAxisIgnoreTarget = closest(getTargetAtPoint(position, nativeEvent), AXIS_SWIPE_IGNORE_SELECTORS[crossScrollAxis]);
		const hasCrossAxisGestureTarget = findScrollableAncestor(eventTarget, pageRoot, crossScrollAxis) != null || crossAxisIgnoreTarget != null;
		return {
			startX: position.x,
			startY: position.y,
			lastX: position.x,
			lastY: position.y,
			scrollTarget,
			axisOwner: hasCrossAxisGestureTarget ? "pending" : "swipe",
			allowSwipe: false
		};
	}
	function arbitrateTouchGesture(gesture, event, touch, claimsNativeEvent) {
		const isVertical = scrollAxis === "vertical";
		const committedToNativeScroll = claimsNativeEvent && !event.cancelable;
		const axisOwner = attributeTouchAxis(gesture, touch, isVertical, committedToNativeScroll);
		const nextGesture = {
			...gesture,
			axisOwner,
			lastX: touch.clientX,
			lastY: touch.clientY
		};
		const scrollTarget = gesture.scrollTarget;
		const swipeAxisDelta = isVertical ? touch.clientY - gesture.lastY : touch.clientX - gesture.lastX;
		if (!(axisOwner === "swipe" && scrollTarget != null && swipeAxisDelta !== 0 && !gesture.allowSwipe)) return nextGesture;
		const movement = isVertical ? {
			x: 0,
			y: swipeAxisDelta
		} : {
			x: swipeAxisDelta,
			y: 0
		};
		const canSwipeFromScrollEdge = scrollEdgeDirections.some((direction) => getDisplacement(direction, movement.x, movement.y) > 0 && isAtSwipeStartEdge(scrollTarget, direction));
		return {
			...nextGesture,
			allowSwipe: !committedToNativeScroll && canSwipeFromScrollEdge
		};
	}
	function getTouchMoveOwner(gesture) {
		if (gesture.axisOwner !== "swipe") return "native";
		const scrollTarget = gesture.scrollTarget;
		if (!scrollTarget) return "swipe";
		if (getMaxScroll(scrollTarget, scrollAxis) <= 0) return "none";
		return gesture.allowSwipe ? "swipe" : "native";
	}
	const handleStart = useStableCallback((event) => {
		if (!enabled) return;
		if (event.defaultPrevented || event.nativeEvent.defaultPrevented) return;
		if (!("touches" in event) && event.button !== 0) return;
		const startPos = getPrimaryPointerPosition(event);
		if (!startPos) return;
		pendingSwipeStartPosRef.current = startPos;
		pendingSwipeStartTimeRef.current = getValidTimeStamp(event.timeStamp);
		sawPrimaryButtonsOnMoveRef.current = !("touches" in event);
		const touchGesture = createTouchGesture(event, startPos);
		touchGestureRef.current = touchGesture;
		if (canTouchGestureStartSwipe(touchGesture) && isAllowedToStart(startPos, event) && startSwipeAtPosition(event, startPos)) pendingSwipeStartPosRef.current = null;
	});
	function handleMoveCore(event, position, movement) {
		if (!enabled || !isSwipingRef.current) return;
		if (!("touches" in event)) event.preventDefault();
		if (isFirstPointerMoveRef.current) {
			isFirstPointerMoveRef.current = false;
			if (trackDrag) {
				dragStartPosRef.current = position;
				const moveTime = getValidTimeStamp(event.timeStamp);
				if (moveTime !== null) swipeStartTimeRef.current = moveTime;
				lastDragSampleRef.current = null;
				hasStationarySampleRef.current = false;
			}
		}
		swipeCancelBaselineRef.current = updateSwipeCancelBaseline(swipeCancelBaselineRef.current, position, movement);
		const deltaX = position.x - dragStartPosRef.current.x;
		const deltaY = position.y - dragStartPosRef.current.y;
		const cancelDeltaY = position.y - swipeCancelBaselineRef.current.y;
		const cancelDeltaX = position.x - swipeCancelBaselineRef.current.x;
		if (!intendedSwipeDirectionRef.current) {
			let candidate;
			if (Math.abs(deltaX) >= Math.abs(deltaY)) candidate = deltaX > 0 ? "right" : "left";
			else candidate = deltaY > 0 ? "down" : "up";
			if (directions.includes(candidate)) {
				intendedSwipeDirectionRef.current = candidate;
				maxSwipeDisplacementRef.current = getDisplacement(candidate, deltaX, deltaY);
				resolveSwipeThreshold(candidate);
			}
		} else {
			const direction = intendedSwipeDirectionRef.current;
			const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY);
			if (currentDisplacement > swipeThresholdRef.current) cancelledSwipeRef.current = false;
			else if (shouldCancelReverseSwipe(directions, maxSwipeDisplacementRef.current, currentDisplacement)) cancelledSwipeRef.current = true;
		}
		const dampedDelta = applyDirectionalDamping(deltaX, deltaY, directions);
		let newOffsetX = initialTransformRef.current.x;
		let newOffsetY = initialTransformRef.current.y;
		if (hasHorizontal) newOffsetX += dampedDelta.x;
		if (hasVertical) newOffsetY += dampedDelta.y;
		const previousOffset = dragOffsetRef.current;
		const offsetChanged = newOffsetX !== previousOffset.x || newOffsetY !== previousOffset.y;
		dragOffsetRef.current = {
			x: newOffsetX,
			y: newOffsetY
		};
		if (offsetChanged) syncDragStyles(true);
		recordDragSample({
			x: newOffsetX,
			y: newOffsetY
		}, getValidTimeStamp(event.timeStamp));
		const dragDeltaX = newOffsetX - initialTransformRef.current.x;
		const dragDeltaY = newOffsetY - initialTransformRef.current.y;
		const progressDetails = {
			deltaX: dragDeltaX,
			deltaY: dragDeltaY,
			direction: intendedSwipeDirectionRef.current
		};
		let progress = 0;
		const progressDirection = primaryDirection ?? intendedSwipeDirectionRef.current;
		if (progressDirection) {
			const size = progressDirection === "left" || progressDirection === "right" ? elementSizeRef.current.width : elementSizeRef.current.height;
			const scale = initialTransformRef.current.scale || 1;
			const progressDisplacement = getDisplacement(progressDirection, dragDeltaX, dragDeltaY);
			if (size > 0 && scale > 0 && progressDisplacement > 0) progress = progressDisplacement / (size * scale);
		}
		updateSwipeProgress(progress, progressDetails);
	}
	const handleEnd = useStableCallback((event) => {
		if (!enabled) return;
		const resolvedDragOffset = dragOffsetRef.current;
		const resolvedInitialTransform = initialTransformRef.current;
		const deltaX = resolvedDragOffset.x - resolvedInitialTransform.x;
		const deltaY = resolvedDragOffset.y - resolvedInitialTransform.y;
		const progressDetails = {
			deltaX,
			deltaY,
			direction: intendedSwipeDirectionRef.current
		};
		if (!isSwipingRef.current) {
			resetPendingSwipeState();
			updateSwipeProgress(0, progressDetails);
			return;
		}
		setSwiping(false);
		resetPendingSwipeState();
		sawPrimaryButtonsOnMoveRef.current = false;
		const element = elementRef.current;
		if (element && !("touches" in event)) safelyChangePointerCapture(element, event.pointerId, "releasePointerCapture");
		const startTime = swipeStartTimeRef.current;
		const endTime = getValidTimeStamp(event.timeStamp);
		const durationMs = startTime !== null && endTime !== null && endTime > startTime ? endTime - startTime : 0;
		const velocityDurationMs = durationMs > 0 ? Math.max(durationMs, MIN_VELOCITY_DURATION_MS) : 0;
		const velocityX = velocityDurationMs > 0 ? deltaX / velocityDurationMs : 0;
		const velocityY = velocityDurationMs > 0 ? deltaY / velocityDurationMs : 0;
		let releaseVelocityX = lastDragVelocityRef.current.x;
		let releaseVelocityY = lastDragVelocityRef.current.y;
		const lastSample = lastDragSampleRef.current;
		if (lastSample && endTime !== null && endTime >= lastSample.time) {
			const ageMs = endTime - lastSample.time;
			if (ageMs <= MAX_RELEASE_VELOCITY_AGE_MS) {
				const sampleDurationMs = Math.max(ageMs, MIN_RELEASE_VELOCITY_DURATION_MS);
				const deltaFromLastSampleX = resolvedDragOffset.x - lastSample.x;
				const deltaFromLastSampleY = resolvedDragOffset.y - lastSample.y;
				const sampleVelocityX = deltaFromLastSampleX / sampleDurationMs;
				const sampleVelocityY = deltaFromLastSampleY / sampleDurationMs;
				if (Math.abs(deltaFromLastSampleX) >= MIN_VELOCITY_SAMPLE_DISTANCE) releaseVelocityX = sampleVelocityX;
				if (Math.abs(deltaFromLastSampleY) >= MIN_VELOCITY_SAMPLE_DISTANCE) releaseVelocityY = sampleVelocityY;
			} else {
				releaseVelocityX = 0;
				releaseVelocityY = 0;
			}
		}
		const releaseDecision = onRelease?.({
			event: event.nativeEvent,
			direction: intendedSwipeDirectionRef.current,
			deltaX,
			deltaY,
			velocityX,
			velocityY,
			releaseVelocityX,
			releaseVelocityY
		});
		let dismissDirection;
		if (releaseDecision !== void 0) dismissDirection = releaseDecision === false ? void 0 : releaseDecision;
		else if (!cancelledSwipeRef.current) dismissDirection = getDismissDirection(directions, deltaX, deltaY, swipeThresholdRef.current);
		if (dismissDirection) {
			setDragDismissed(true);
			syncDragStyles(false);
			onDismiss?.(event.nativeEvent, { direction: dismissDirection });
		} else {
			dragOffsetRef.current = {
				x: resolvedInitialTransform.x,
				y: resolvedInitialTransform.y
			};
			syncDragStyles(false);
			updateSwipeProgress(0, progressDetails);
		}
	});
	const handleMove = useStableCallback((event) => {
		const currentPos = getPrimaryPointerPosition(event);
		if (!currentPos) return;
		let endAfterMove = false;
		if (!("touches" in event)) {
			const hasPrimaryButton = event.buttons % 2 === 1;
			if (hasPrimaryButton) sawPrimaryButtonsOnMoveRef.current = true;
			if (event.buttons !== 0 && !hasPrimaryButton) {
				cancelSwipeInteraction(event);
				return;
			}
			if (event.buttons === 0 && sawPrimaryButtonsOnMoveRef.current) {
				if (!isSwipingRef.current) {
					handleEnd(event);
					return;
				}
				endAfterMove = true;
			}
		}
		if (!isSwiping && pendingSwipeStartPosRef.current) {
			if (!isTouchLikeEvent(event) && (event.defaultPrevented || event.nativeEvent.defaultPrevented)) {
				resetPendingSwipeState();
				return;
			}
			const touchGesture = touchGestureRef.current;
			if (!canTouchGestureStartSwipe(touchGesture)) return;
			if (isAllowedToStart(currentPos, event)) {
				const pendingStartPos = pendingSwipeStartPosRef.current;
				const startFromPress = touchGesture != null && (touchGesture.scrollTarget != null || !trackDrag);
				if (startSwipeAtPosition(event, currentPos)) {
					pendingSwipeStartPosRef.current = null;
					if (pendingStartPos && startFromPress) {
						dragStartPosRef.current = pendingStartPos;
						swipeCancelBaselineRef.current = pendingStartPos;
						lastMovePosRef.current = pendingStartPos;
						isFirstPointerMoveRef.current = false;
						const pressTime = pendingSwipeStartTimeRef.current;
						const startSample = lastDragSampleRef.current;
						if (!trackDrag && pressTime !== null && startSample) {
							swipeStartTimeRef.current = pressTime;
							lastDragSampleRef.current = {
								...startSample,
								time: pressTime
							};
						}
					}
				}
			}
		}
		const previousPos = lastMovePosRef.current;
		const movement = previousPos === null ? {
			x: 0,
			y: 0
		} : {
			x: currentPos.x - previousPos.x,
			y: currentPos.y - previousPos.y
		};
		lastMovePosRef.current = currentPos;
		handleMoveCore(event, currentPos, movement);
		if (endAfterMove && !("touches" in event)) handleEnd(event);
	});
	function feedTouchMove(nativeEvent, currentTarget, claimsNativeEvent) {
		const gesture = touchGestureRef.current;
		const touch = nativeEvent.touches[0];
		if (!gesture || !touch) return;
		if (nativeEvent.touches.length === 2) {
			touchGestureRef.current = {
				...gesture,
				lastX: touch.clientX,
				lastY: touch.clientY
			};
			return;
		}
		const nextGesture = arbitrateTouchGesture(gesture, nativeEvent, touch, claimsNativeEvent);
		touchGestureRef.current = nextGesture;
		const owner = getTouchMoveOwner(nextGesture);
		if (owner === "native") return;
		if (claimsNativeEvent) {
			if (nativeEvent.cancelable) nativeEvent.preventDefault();
			nativeEvent.stopPropagation();
		}
		if (owner !== "swipe") return;
		handleMove({
			touches: nativeEvent.touches,
			currentTarget,
			nativeEvent,
			defaultPrevented: nativeEvent.defaultPrevented,
			timeStamp: nativeEvent.timeStamp
		});
	}
	const moveNative = useStableCallback((nativeEvent, currentTarget) => {
		feedTouchMove(nativeEvent, currentTarget, true);
	});
	const handleReactTouchMove = useStableCallback((event) => {
		feedTouchMove(event.nativeEvent, event.currentTarget, false);
	});
	const getDragStyles = React$1.useCallback(() => {
		const swiping = isSwipingRef.current;
		const dragOffset = dragOffsetRef.current;
		const initialTransform = initialTransformRef.current;
		const deltaX = dragOffset.x - initialTransform.x;
		const deltaY = dragOffset.y - initialTransform.y;
		if (!swiping && deltaX === 0 && deltaY === 0 && !dragDismissed) return {
			[movementCssVars.x]: "0px",
			[movementCssVars.y]: "0px"
		};
		return {
			transition: swiping ? "none" : void 0,
			transform: swiping ? getDragTransform(dragOffset, initialTransform.scale) : void 0,
			[movementCssVars.x]: `${deltaX}px`,
			[movementCssVars.y]: `${deltaY}px`
		};
	}, [dragDismissed, movementCssVars]);
	return {
		swiping: isSwiping,
		dragDismissed,
		pointerProps: enabled ? {
			onPointerDown: handleStart,
			onPointerMove: handleMove,
			onPointerUp: handleEnd,
			onPointerCancel: handleEnd
		} : {},
		touchProps: enabled ? {
			onTouchStart: handleStart,
			onTouchMove: handleReactTouchMove,
			onTouchEnd: handleEnd,
			onTouchCancel: handleEnd
		} : {},
		moveNative,
		getDragStyles,
		reset
	};
}
function getMaxScroll(scrollTarget, axis) {
	return axis === "vertical" ? getMaxScrollOffset(scrollTarget.scrollHeight, scrollTarget.clientHeight) : getMaxScrollOffset(scrollTarget.scrollWidth, scrollTarget.clientWidth);
}
function isAtSwipeStartEdge(scrollTarget, direction) {
	if (direction === "down" || direction === "up") return direction === "down" ? scrollTarget.scrollTop <= 0 : scrollTarget.scrollTop >= getMaxScroll(scrollTarget, "vertical");
	const { scrollLeft } = scrollTarget;
	const max = getMaxScroll(scrollTarget, "horizontal");
	const style = getWindow(scrollTarget).getComputedStyle(scrollTarget);
	const reversed = style.flexDirection === "row-reverse" && style.display.includes("flex");
	const originOnRight = style.direction === "rtl" !== reversed;
	const offset = originOnRight ? -scrollLeft : scrollLeft;
	return direction === (originOnRight ? "left" : "right") ? offset <= 0 : offset > 0 && max - Math.ceil(offset) <= 1;
}
function canTouchGestureStartSwipe(gesture) {
	if (!gesture) return true;
	return gesture.scrollTarget ? gesture.allowSwipe : gesture.axisOwner === "swipe";
}
/**
* Attributes a touch over a cross-axis gesture target (a native scroll, or an element marked with
* the cross-axis `data-base-ui-swipe-ignore` value) to the swipe axis or the cross axis.
* Stays `pending` while neither axis has passed the slop.
*/
function attributeTouchAxis(gesture, touch, isVerticalSwipeAxis, committedToNativeScroll) {
	if (gesture.axisOwner !== "pending") return gesture.axisOwner;
	if (committedToNativeScroll) return "native";
	const deltaX = Math.abs(touch.clientX - gesture.startX);
	const deltaY = Math.abs(touch.clientY - gesture.startY);
	const swipeAxisDelta = isVerticalSwipeAxis ? deltaY : deltaX;
	const crossAxisDelta = isVerticalSwipeAxis ? deltaX : deltaY;
	if (crossAxisDelta >= AXIS_LOCK_SLOP && crossAxisDelta > swipeAxisDelta + AXIS_LOCK_BIAS) return "native";
	return swipeAxisDelta >= AXIS_LOCK_SLOP ? "swipe" : "pending";
}
//#endregion
export { shouldCancelReverseSwipe as a, getElementAtPoint as c, getDisplacement as i, applyDirectionalDamping as n, updateSwipeCancelBaseline as o, getDismissDirection as r, useSwipeDismiss as s, AXIS_SWIPE_IGNORE_SELECTORS as t };
