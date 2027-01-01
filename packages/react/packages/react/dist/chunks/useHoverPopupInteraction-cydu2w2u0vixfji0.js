"use client";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { T as isElement } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, E as isMouseLikePointerType, H as getTarget, U as ownerDocument, V as contains } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { t as mergeCleanups } from "./mergeCleanups-krc2kpwtm4pci3mu.js";
import { n as useTimeout, t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, N as triggerHover } from "./reason-parts-obo7xu8zj57hocn5.js";
import { i as isInteractiveElement, o as isTargetInsideEnabledTrigger } from "./element-k80ketbe1h0qw4wf.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import * as React$1 from "react";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/safePolygon.mjs
const CURSOR_SPEED_THRESHOLD = .1;
const CURSOR_SPEED_THRESHOLD_SQUARED = CURSOR_SPEED_THRESHOLD * CURSOR_SPEED_THRESHOLD;
const POLYGON_BUFFER = .5;
function hasIntersectingEdge(pointX, pointY, xi, yi, xj, yj) {
	return yi >= pointY !== yj >= pointY && pointX <= (xj - xi) * (pointY - yi) / (yj - yi) + xi;
}
function isPointInQuadrilateral(pointX, pointY, x1, y1, x2, y2, x3, y3, x4, y4) {
	return hasIntersectingEdge(pointX, pointY, x1, y1, x2, y2) !== hasIntersectingEdge(pointX, pointY, x2, y2, x3, y3) !== hasIntersectingEdge(pointX, pointY, x3, y3, x4, y4) !== hasIntersectingEdge(pointX, pointY, x4, y4, x1, y1);
}
function isInsideRect(pointX, pointY, rect) {
	return pointX >= rect.x && pointX <= rect.x + rect.width && pointY >= rect.y && pointY <= rect.y + rect.height;
}
function isInsideAxisAlignedRect(pointX, pointY, x1, y1, x2, y2) {
	return pointX >= Math.min(x1, x2) && pointX <= Math.max(x1, x2) && pointY >= Math.min(y1, y2) && pointY <= Math.max(y1, y2);
}
/**
* Generates a safe polygon area that the user can traverse without closing the
* floating element once leaving the reference element.
* @see https://floating-ui.com/docs/useHover#safepolygon
*/
function safePolygon(options = {}) {
	const { blockPointerEvents = false } = options;
	const timeout = new Timeout();
	const fn = ({ x, y, placement, elements, onClose, nodeId, tree }) => {
		const side = placement?.split("-")[0];
		let hasLanded = false;
		let lastX = null;
		let lastY = null;
		let lastCursorTime = typeof performance !== "undefined" ? performance.now() : 0;
		function isCursorMovingSlowly(nextX, nextY) {
			const currentTime = performance.now();
			const elapsedTime = currentTime - lastCursorTime;
			if (lastX === null || lastY === null || elapsedTime === 0) {
				lastX = nextX;
				lastY = nextY;
				lastCursorTime = currentTime;
				return false;
			}
			const deltaX = nextX - lastX;
			const deltaY = nextY - lastY;
			const distanceSquared = deltaX * deltaX + deltaY * deltaY;
			const thresholdSquared = elapsedTime * elapsedTime * CURSOR_SPEED_THRESHOLD_SQUARED;
			lastX = nextX;
			lastY = nextY;
			lastCursorTime = currentTime;
			return distanceSquared < thresholdSquared;
		}
		return function onMouseMove(event) {
			timeout.clear();
			const domReference = elements.domReference;
			const floating = elements.floating;
			if (!domReference || !floating || side == null || x == null || y == null) return;
			const { clientX, clientY } = event;
			const target = getTarget(event);
			const isLeave = event.type === "mouseleave";
			const isOverFloatingEl = contains(floating, target);
			const isOverReferenceEl = contains(domReference, target);
			if (isOverFloatingEl) {
				hasLanded = true;
				if (!isLeave) return;
			}
			if (isOverReferenceEl) {
				hasLanded = false;
				if (!isLeave) {
					hasLanded = true;
					return;
				}
			}
			if (isLeave && isElement(event.relatedTarget) && contains(floating, event.relatedTarget)) return;
			function hasOpenChildNode() {
				return !!tree?.descendants(nodeId).length;
			}
			function closeIfNoOpenChild() {
				if (!hasOpenChildNode()) {
					timeout.clear();
					onClose();
				}
			}
			if (hasOpenChildNode()) return;
			const refRect = domReference.getBoundingClientRect();
			const rect = floating.getBoundingClientRect();
			const cursorLeaveFromRight = x > rect.right - rect.width / 2;
			const cursorLeaveFromBottom = y > rect.bottom - rect.height / 2;
			const isFloatingWider = rect.width > refRect.width;
			const isFloatingTaller = rect.height > refRect.height;
			const left = (isFloatingWider ? refRect : rect).left;
			const right = (isFloatingWider ? refRect : rect).right;
			const top = (isFloatingTaller ? refRect : rect).top;
			const bottom = (isFloatingTaller ? refRect : rect).bottom;
			if (side === "top" && y >= refRect.bottom - 1 || side === "bottom" && y <= refRect.top + 1 || side === "left" && x >= refRect.right - 1 || side === "right" && x <= refRect.left + 1) {
				closeIfNoOpenChild();
				return;
			}
			let isInsideTroughRect = false;
			switch (side) {
				case "top":
					isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, left, refRect.top + 1, right, rect.bottom - 1);
					break;
				case "bottom":
					isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, left, rect.top + 1, right, refRect.bottom - 1);
					break;
				case "left":
					isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, rect.right - 1, bottom, refRect.left + 1, top);
					break;
				case "right": isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, refRect.right - 1, bottom, rect.left + 1, top);
			}
			if (isInsideTroughRect) return;
			if (hasLanded && !isInsideRect(clientX, clientY, refRect)) {
				closeIfNoOpenChild();
				return;
			}
			if (!isLeave && isCursorMovingSlowly(clientX, clientY)) {
				closeIfNoOpenChild();
				return;
			}
			const isVertical = side === "top" || side === "bottom";
			const isBefore = side === "top" || side === "left";
			const isFloatingLarger = isVertical ? isFloatingWider : isFloatingTaller;
			const cursorLeaveFromEnd = isVertical ? cursorLeaveFromRight : cursorLeaveFromBottom;
			const cursorCross = isVertical ? x : y;
			const cursorMain = isVertical ? y : x;
			const cursorOffset = isFloatingLarger ? POLYGON_BUFFER / 2 : POLYGON_BUFFER * 4;
			const cursorPointOne = isFloatingLarger || cursorLeaveFromEnd ? cursorCross + cursorOffset : cursorCross - cursorOffset;
			const cursorPointTwo = !isFloatingLarger && cursorLeaveFromEnd ? cursorCross + cursorOffset : cursorCross - cursorOffset;
			const cursorPoint = isBefore ? cursorMain + POLYGON_BUFFER + 1 : cursorMain - POLYGON_BUFFER;
			const rectStart = isVertical ? rect.top : rect.left;
			const rectEnd = isVertical ? rect.bottom : rect.right;
			const nearEdge = isBefore ? rectEnd - POLYGON_BUFFER : rectStart + POLYGON_BUFFER;
			const farEdge = isBefore ? rectStart : rectEnd;
			const commonStart = cursorLeaveFromEnd || isFloatingLarger ? nearEdge : farEdge;
			const commonEnd = cursorLeaveFromEnd && !isFloatingLarger ? farEdge : nearEdge;
			if (!(isVertical ? isPointInQuadrilateral(clientX, clientY, cursorPointOne, cursorPoint, cursorPointTwo, cursorPoint, rect.left, commonStart, rect.right, commonEnd) : isPointInQuadrilateral(clientX, clientY, cursorPoint, cursorPointOne, cursorPoint, cursorPointTwo, commonStart, rect.top, commonEnd, rect.bottom))) closeIfNoOpenChild();
			else if (!hasLanded) timeout.start(40, closeIfNoOpenChild);
		};
	};
	fn.__options = {
		...options,
		blockPointerEvents
	};
	return fn;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/useHoverShared.mjs
function resolveValue(value, pointerType) {
	if (pointerType != null && !isMouseLikePointerType(pointerType)) return 0;
	if (typeof value === "function") return value();
	return value;
}
function getDelay(value, prop, pointerType) {
	const result = resolveValue(value, pointerType);
	if (typeof result === "number") return result;
	return result?.[prop];
}
function getRestMs(value) {
	if (typeof value === "function") return value();
	return value;
}
function isClickLikeOpenEvent(openEventType, interactedInside) {
	return interactedInside || openEventType === "click" || openEventType === "mousedown";
}
function isHoverOpenEvent(openEventType) {
	return openEventType?.includes("mouse") && openEventType !== "mousedown";
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/hoverIntent.mjs
/**
* Options of one trigger. Several triggers can share a popup, so each trigger passes its own
* options with every call. Values behind `Latest` are read when they are needed, so a timer or
* the safe polygon that runs later sees the trigger's latest props.
*/
const pointerEventsOwnerByScopeElement = /* @__PURE__ */ new WeakMap();
/**
* Decides when hovering opens and closes one popup: the open and close delays, rest detection,
* the safe polygon between the trigger and the popup, and blocking pointer events outside them.
*
* Every popup with hover interactions has one, shared by all its triggers and its popup.
* Get it with `getHoverIntent()`.
*/
var HoverIntent = class {
	/**
	* The pointer type of the latest trigger interaction.
	*/
	pointerType = void 0;
	interactedInside = false;
	safePolygonHandler = void 0;
	blockMouseMove = true;
	blockedPointerEvents = null;
	restTimeoutPending = false;
	openChangeTimeout = new Timeout();
	restTimeout = new Timeout();
	/**
	* The safe polygon options of the active trigger.
	*/
	handleCloseOptions = void 0;
	constructor(store) {
		this.store = store;
		store.context.events.on("droppedClose", () => this.cancel());
	}
	isClickLikeOpen() {
		return isClickLikeOpenEvent(this.store.context.openEvent?.type, this.interactedInside);
	}
	/**
	* Cancels a pending hover open: the open delay and rest detection.
	*/
	cancelPendingOpen() {
		this.openChangeTimeout.clear();
		this.restTimeout.clear();
		this.restTimeoutPending = false;
	}
	/**
	* Stops what the triggers have in flight when the popup closes: the safe polygon, both timers
	* and rest detection. Mouse movement can't open the popup until a trigger is entered again.
	*/
	cancel() {
		this.stopSafePolygon();
		this.cancelPendingOpen();
		this.blockMouseMove = true;
	}
	/**
	* Forgets the interaction once the popup has closed.
	*/
	reset() {
		this.pointerType = void 0;
		this.restTimeoutPending = false;
		this.interactedInside = false;
		this.restoreOutsidePointerEvents();
	}
	/**
	* Removes the safe polygon's `mousemove` listener.
	*/
	stopSafePolygon = () => {
		if (!this.safePolygonHandler) return;
		ownerDocument(this.store.select("anchorElement")).removeEventListener("mousemove", this.safePolygonHandler);
		this.safePolygonHandler = void 0;
	};
	/**
	* Blocks pointer events within `scopeElement`, except on the trigger and positioner elements,
	* so the pointer can travel to the popup without hovering anything else.
	* Takes over the scope element from another popup that blocks it.
	*/
	blockOutsidePointerEvents(elements) {
		const { scopeElement, triggerElement, positionerElement } = elements;
		const existingOwner = pointerEventsOwnerByScopeElement.get(scopeElement);
		if (existingOwner && existingOwner !== this) existingOwner.restoreOutsidePointerEvents();
		this.restoreOutsidePointerEvents();
		this.blockedPointerEvents = elements;
		pointerEventsOwnerByScopeElement.set(scopeElement, this);
		scopeElement.style.pointerEvents = "none";
		triggerElement.style.pointerEvents = "auto";
		positionerElement.style.pointerEvents = "auto";
	}
	/**
	* Undoes `blockOutsidePointerEvents()`, unless another popup has taken over the scope element.
	*/
	restoreOutsidePointerEvents = () => {
		const blocked = this.blockedPointerEvents;
		if (!blocked) return;
		const { scopeElement, triggerElement, positionerElement } = blocked;
		if (pointerEventsOwnerByScopeElement.get(scopeElement) === this) {
			scopeElement.style.removeProperty("pointer-events");
			triggerElement.style.removeProperty("pointer-events");
			positionerElement.style.removeProperty("pointer-events");
			pointerEventsOwnerByScopeElement.delete(scopeElement);
		}
		this.blockedPointerEvents = null;
	};
	onTriggerMouseEnter(event, options) {
		const { store } = this;
		this.openChangeTimeout.clear();
		this.blockMouseMove = false;
		if (options.mouseOnly && !isMouseLikePointerType(this.pointerType)) return;
		const restMsValue = getRestMs(options.restMs.current);
		const openDelay = getDelay(options.delay.current, "open", this.pointerType);
		const eventTarget = getTarget(event);
		const currentTarget = event.currentTarget ?? null;
		const currentDomReference = store.select("anchorElement");
		let triggerNode = currentTarget;
		if (isElement(eventTarget) && !store.context.triggerElements.hasElement(eventTarget)) {
			for (const triggerElement of store.context.triggerElements.elements()) if (contains(triggerElement, eventTarget)) {
				triggerNode = triggerElement;
				break;
			}
		}
		if (isElement(currentTarget) && isElement(currentDomReference) && !store.context.triggerElements.hasElement(currentTarget) && contains(currentTarget, currentDomReference)) triggerNode = currentDomReference;
		const isOverInactive = triggerNode == null ? false : this.isOverInactiveTrigger(currentDomReference, triggerNode, eventTarget);
		const isOpen = store.select("open");
		const isInClosingTransition = store.select("transitionStatus") === "ending";
		const isHoverCloseTransition = !isOpen && isInClosingTransition && options.isHoverCloseActive.current;
		const isReenteringSameTriggerDuringCloseTransition = !isOverInactive && isElement(triggerNode) && isElement(currentDomReference) && contains(currentDomReference, triggerNode) && isHoverCloseTransition;
		const isRestOnlyDelay = restMsValue > 0 && !openDelay;
		const shouldOpenImmediately = isOverInactive && (isOpen || isHoverCloseTransition) || isReenteringSameTriggerDuringCloseTransition;
		const shouldOpen = !isOpen || isOverInactive;
		const open = () => {
			if (options.shouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, event, triggerNode));
		};
		if (shouldOpenImmediately) {
			this.cancelPendingOpen();
			open();
			return;
		}
		if (isRestOnlyDelay || !shouldOpen) return;
		if (openDelay) this.openChangeTimeout.start(openDelay, open);
		else open();
	}
	onTriggerMouseLeave(event, options) {
		const { store } = this;
		if (this.isClickLikeOpen()) {
			this.restoreOutsidePointerEvents();
			return;
		}
		this.stopSafePolygon();
		const anchorElement = store.select("anchorElement");
		const doc = ownerDocument(anchorElement);
		this.restTimeout.clear();
		this.restTimeoutPending = false;
		const handleCloseContextBase = this.store.context.positioning ?? options.getHandleCloseContext?.();
		if (isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements)) return;
		const handleClose = options.handleClose.current;
		if (handleClose && handleCloseContextBase) {
			if (!store.select("open")) this.openChangeTimeout.clear();
			const currentTrigger = options.triggerElementRef.current;
			const tree = store.select("popupTree");
			this.safePolygonHandler = handleClose({
				...handleCloseContextBase,
				tree,
				nodeId: store.select("popupNodeId"),
				x: event.clientX,
				y: event.clientY,
				onClose: () => {
					this.restoreOutsidePointerEvents();
					this.stopSafePolygon();
					if (options.enabled.current && !this.isClickLikeOpen() && currentTrigger === store.select("anchorElement")) this.closeWithDelay(event, options.delay.current);
				}
			});
			doc.addEventListener("mousemove", this.safePolygonHandler);
			this.safePolygonHandler(event);
			return;
		}
		if (this.pointerType !== "touch" || !contains(store.select("positionerElement"), event.relatedTarget)) this.closeWithDelay(event, options.delay.current);
	}
	onTriggerMouseMove(event, options) {
		const { store } = this;
		const { nativeEvent } = event;
		const trigger = event.currentTarget;
		const currentDomReference = store.select("anchorElement");
		const currentOpen = store.select("open");
		const isOverInactive = this.isOverInactiveTrigger(currentDomReference, trigger, event.target);
		if (options.mouseOnly && !isMouseLikePointerType(this.pointerType)) return;
		if (currentOpen && isOverInactive && this.handleCloseOptions?.blockPointerEvents) {
			const positionerElement = store.select("positionerElement");
			if (positionerElement) {
				const scopeElement = this.handleCloseOptions?.getScope?.() ?? trigger.ownerDocument.body;
				this.blockOutsidePointerEvents({
					scopeElement,
					triggerElement: trigger,
					positionerElement
				});
			}
		}
		const restMsValue = getRestMs(options.restMs.current);
		if (currentOpen && !isOverInactive || restMsValue === 0) return;
		if (!isOverInactive && this.restTimeoutPending && event.movementX ** 2 + event.movementY ** 2 < 2) return;
		this.restTimeout.clear();
		const handleMouseMove = () => {
			this.restTimeoutPending = false;
			if (this.isClickLikeOpen()) return;
			const latestOpen = store.select("open");
			if (!this.blockMouseMove && (!latestOpen || isOverInactive) && options.shouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, nativeEvent, trigger));
		};
		if (this.pointerType === "touch") ReactDOM.flushSync(handleMouseMove);
		else if (isOverInactive && currentOpen) handleMouseMove();
		else {
			this.restTimeoutPending = true;
			this.restTimeout.start(restMsValue, handleMouseMove);
		}
	}
	/**
	* Blocks pointer events outside the popup and its trigger while a hover-opened popup is open,
	* if the active trigger's safe polygon asks for it.
	* Returns whether pointer events were blocked.
	*/
	blockOutsidePointerEventsForPopup(triggerElement, positionerElement, tree, parentId) {
		if (!this.handleCloseOptions?.blockPointerEvents || !isHoverOpenEvent(this.store.context.openEvent?.type)) return false;
		const doc = ownerDocument(positionerElement);
		const parentFloating = tree?.getNode(parentId)?.context?.elements.floating;
		if (parentFloating) parentFloating.style.pointerEvents = "";
		const previousScopeElement = this.blockedPointerEvents?.scopeElement ?? null;
		const cachedScopeElement = previousScopeElement !== positionerElement ? previousScopeElement : null;
		const parentScopeElement = parentFloating !== positionerElement ? parentFloating : null;
		const scopeElement = this.handleCloseOptions?.getScope?.() ?? cachedScopeElement ?? parentScopeElement ?? closest(triggerElement, "[data-rootownerid]") ?? doc.body;
		this.blockOutsidePointerEvents({
			scopeElement,
			triggerElement,
			positionerElement
		});
		return true;
	}
	onPopupMouseEnter() {
		this.openChangeTimeout.clear();
		this.restoreOutsidePointerEvents();
	}
	onPopupMouseLeave(event, closeDelay) {
		const { store } = this;
		if (isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements)) return;
		if (store.select("popupTree")?.descendantContains(store.select("popupNodeId"), event.relatedTarget, true)) return;
		if (this.safePolygonHandler) {
			this.safePolygonHandler(event);
			return;
		}
		this.restoreOutsidePointerEvents();
		if (isHoverOpenEvent(this.store.context.openEvent?.type) && !this.isClickLikeOpen()) this.closeWithDelay(event, closeDelay);
	}
	onPopupPointerDown(event) {
		const target = getTarget(event);
		const boundary = event.currentTarget;
		if (!isInteractiveElement(target, boundary)) {
			this.interactedInside = false;
			return;
		}
		const nestedTrigger = closest(target, "[aria-haspopup]");
		this.interactedInside = nestedTrigger !== boundary && contains(boundary, nestedTrigger);
	}
	closeWithDelay(event, delay) {
		const close = () => {
			this.store.setOpen(false, createChangeEventDetails(triggerHover, event));
			this.store.select("popupTree")?.events.emit("nodeHoverClose", event);
		};
		const closeDelay = getDelay(delay, "close", this.pointerType);
		if (closeDelay) this.openChangeTimeout.start(closeDelay, close);
		else {
			this.openChangeTimeout.clear();
			close();
		}
	}
	isOverInactiveTrigger(currentDomReference, currentTarget, target) {
		const allTriggers = this.store.context.triggerElements;
		if (allTriggers.hasElement(currentTarget)) return !currentDomReference || !contains(currentDomReference, currentTarget);
		if (!isElement(target)) return false;
		const targetElement = target;
		return allTriggers.hasMatchingElement((trigger) => contains(trigger, targetElement)) && (!currentDomReference || !contains(currentDomReference, targetElement));
	}
};
const hoverIntents = /* @__PURE__ */ new WeakMap();
/**
* Returns the popup's `HoverIntent`, creating it on first use.
*/
function getHoverIntent(store) {
	let intent = hoverIntents.get(store.context);
	if (!intent) {
		intent = new HoverIntent(store);
		hoverIntents.set(store.context, intent);
	}
	return intent;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/useHoverTriggerInteraction.mjs
const EMPTY_REF = { current: null };
/**
* Provides hover interactions that should be attached to trigger elements.
*/
function useHoverTriggerInteraction(store, props = {}) {
	const { enabled = true, delay = 0, handleClose = null, mouseOnly = false, restMs = 0, move = true, triggerElementRef = EMPTY_REF, isActiveTrigger = true, getHandleCloseContext, shouldOpen: shouldOpenProp, guardStaleOpen = false } = props;
	const { events } = store.context;
	const intent = getHoverIntent(store);
	const isHoverCloseActiveRef = React$1.useRef(false);
	const handleCloseRef = useValueAsRef(handleClose);
	const delayRef = useValueAsRef(delay);
	const restMsRef = useValueAsRef(restMs);
	const enabledRef = useValueAsRef(enabled);
	const shouldOpenRef = useValueAsRef(shouldOpenProp);
	const checkShouldOpen = useStableCallback(() => {
		return shouldOpenRef.current?.() !== false;
	});
	if (isActiveTrigger) intent.handleCloseOptions = handleClose?.__options;
	React$1.useEffect(() => () => {
		intent.cancelPendingOpen();
		intent.stopSafePolygon();
	}, [intent]);
	React$1.useEffect(() => {
		if (!enabled) return;
		function onOpenChangeLocal(details) {
			if (!details.open) {
				isHoverCloseActiveRef.current = details.reason === triggerHover;
				intent.cancel();
			} else isHoverCloseActiveRef.current = false;
		}
		events.on("openChange", onOpenChangeLocal);
		return () => {
			events.off("openChange", onOpenChangeLocal);
		};
	}, [
		enabled,
		events,
		intent
	]);
	React$1.useEffect(() => {
		if (!enabled) return;
		const trigger = triggerElementRef.current ?? (isActiveTrigger ? store.select("anchorElement") : null);
		if (!isElement(trigger)) return;
		const options = {
			delay: delayRef,
			restMs: restMsRef,
			handleClose: handleCloseRef,
			enabled: enabledRef,
			isHoverCloseActive: isHoverCloseActiveRef,
			triggerElementRef,
			mouseOnly,
			shouldOpen: checkShouldOpen,
			getHandleCloseContext
		};
		function onMouseEnter(event) {
			intent.onTriggerMouseEnter(event, options);
		}
		function onMouseLeave(event) {
			intent.onTriggerMouseLeave(event, options);
		}
		function onMouseOut(event) {
			if (contains(trigger, event.relatedTarget)) return;
			intent.cancelPendingOpen();
		}
		return mergeCleanups(move && addEventListener(trigger, "mousemove", onMouseEnter, { once: true }), addEventListener(trigger, "mouseenter", onMouseEnter), addEventListener(trigger, "mouseleave", onMouseLeave), guardStaleOpen && addEventListener(trigger, "mouseout", onMouseOut));
	}, [
		delayRef,
		store,
		enabled,
		handleCloseRef,
		intent,
		isActiveTrigger,
		mouseOnly,
		move,
		restMsRef,
		triggerElementRef,
		enabledRef,
		getHandleCloseContext,
		checkShouldOpen,
		guardStaleOpen
	]);
	return React$1.useMemo(() => {
		if (!enabled) return;
		function setPointerRef(event) {
			intent.pointerType = event.pointerType;
		}
		return {
			onPointerDown: setPointerRef,
			onPointerEnter: setPointerRef,
			onMouseMove(event) {
				intent.onTriggerMouseMove(event, {
					restMs: restMsRef,
					mouseOnly,
					shouldOpen: checkShouldOpen
				});
			}
		};
	}, [
		enabled,
		intent,
		mouseOnly,
		restMsRef,
		checkShouldOpen
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/useHoverPopupInteraction.mjs
/**
* Provides hover interactions that should be attached to the popup's positioner element.
*/
function useHoverPopupInteraction(store, parameters = {}) {
	const { enabled = true, closeDelay: closeDelayProp = 0 } = parameters;
	const open = store.useState("open");
	const positionerElement = store.useState("positionerElement");
	const anchorElement = store.useState("anchorElement");
	const tree = store.useState("popupTree");
	const nodeId = store.useState("popupNodeId");
	const parentNodeId = store.useState("popupParentNodeId");
	const ownerNodeId = nodeId ?? parentNodeId;
	const intent = getHoverIntent(store);
	const childClosedTimeout = useTimeout();
	useIsoLayoutEffect(() => {
		if (!open) intent.reset();
	}, [open, intent]);
	React$1.useEffect(() => () => {
		intent.cancelPendingOpen();
		intent.restoreOutsidePointerEvents();
	}, [intent]);
	useIsoLayoutEffect(() => {
		if (!enabled) return;
		if (open && isElement(anchorElement) && positionerElement && intent.blockOutsidePointerEventsForPopup(anchorElement, positionerElement, tree, ownerNodeId)) return intent.restoreOutsidePointerEvents;
	}, [
		enabled,
		open,
		anchorElement,
		positionerElement,
		intent,
		tree,
		ownerNodeId
	]);
	React$1.useEffect(() => {
		if (!enabled) return;
		function hasParentChildren() {
			return !!(ownerNodeId && tree?.descendants(ownerNodeId).length);
		}
		function onFloatingMouseEnter() {
			intent.onPopupMouseEnter();
			childClosedTimeout.clear();
			tree?.events.off("nodeHoverClose", onNodeClosed);
		}
		function onFloatingMouseLeave(event) {
			if (hasParentChildren() && tree) {
				tree.events.on("nodeHoverClose", onNodeClosed);
				return;
			}
			intent.onPopupMouseLeave(event, closeDelayProp);
		}
		function onPopupPointerDown(event) {
			intent.onPopupPointerDown(event);
		}
		function onNodeClosed(event) {
			if (!tree || !ownerNodeId || hasParentChildren()) return;
			childClosedTimeout.start(0, () => {
				tree.events.off("nodeHoverClose", onNodeClosed);
				store.setOpen(false, createChangeEventDetails(triggerHover, event));
				tree.events.emit("nodeHoverClose", event);
			});
		}
		const floating = positionerElement;
		return mergeCleanups(floating && addEventListener(floating, "mouseenter", onFloatingMouseEnter), floating && addEventListener(floating, "mouseleave", onFloatingMouseLeave), floating && addEventListener(floating, "pointerdown", onPopupPointerDown, true), () => {
			tree?.events.off("nodeHoverClose", onNodeClosed);
		});
	}, [
		enabled,
		positionerElement,
		store,
		closeDelayProp,
		intent,
		tree,
		ownerNodeId,
		childClosedTimeout
	]);
}
//#endregion
export { safePolygon as i, useHoverTriggerInteraction as n, getHoverIntent as r, useHoverPopupInteraction as t };
