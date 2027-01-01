"use client";
import { c as NOOP, p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { t as useOnMount } from "./useOnMount-m0d2itbgbg5dn1ty.js";
import { n as useTimeout, t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@18.3.5_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/utils/useInterval.mjs
const EMPTY = 0;
var Interval = class Interval extends Timeout {
	static create() {
		return new Interval();
	}
	/**
	* Executes `fn` at `delay` interval, clearing any previously scheduled call.
	*/
	start(delay, fn) {
		this.clear();
		this.currentId = setInterval(() => {
			fn();
		}, delay);
	}
	clear = () => {
		if (this.currentId !== EMPTY) {
			clearInterval(this.currentId);
			this.currentId = EMPTY;
		}
	};
};
/**
* A `setInterval` with automatic cleanup and guard.
*/
function useInterval() {
	const timeout = useRefWithInit(Interval.create).current;
	useOnMount(timeout.disposeEffect);
	return timeout;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/usePressAndHold.mjs
const DEFAULT_TICK_DELAY = 60;
const DEFAULT_START_DELAY = 400;
const DEFAULT_SCROLL_DISTANCE = 8;
const TOUCH_TIMEOUT = 50;
const MAX_POINTER_MOVES_AFTER_TOUCH = 3;
function isTouchLikePointerType(pointerType) {
	return pointerType === "touch" || pointerType === "pen";
}
/**
* Adds press-and-hold behavior to a button element.
* On pointer down, performs one action immediately, then after a delay starts
* continuous repeated actions at a fixed interval. Handles mouse, touch, and pen
* inputs correctly, including Android-specific quirks.
*/
function usePressAndHold(params) {
	const { disabled, tick, onStop, tickDelay = DEFAULT_TICK_DELAY, startDelay = DEFAULT_START_DELAY, scrollDistance = DEFAULT_SCROLL_DISTANCE, elementRef } = params;
	const startTickTimeout = useTimeout();
	const tickInterval = useInterval();
	const intentionalTouchCheckTimeout = useTimeout();
	const isPressedRef = React$1.useRef(false);
	const movesAfterTouchRef = React$1.useRef(0);
	const downCoordsRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const isTouchingButtonRef = React$1.useRef(false);
	const ignoreClickRef = React$1.useRef(false);
	const pointerTypeRef = React$1.useRef("");
	const unsubscribeFromGlobalContextMenuRef = React$1.useRef(NOOP);
	const unsubscribeFromGlobalPointerUpRef = React$1.useRef(NOOP);
	const stopAutoChange = useStableCallback(() => {
		intentionalTouchCheckTimeout.clear();
		startTickTimeout.clear();
		tickInterval.clear();
		unsubscribeFromGlobalContextMenuRef.current();
		movesAfterTouchRef.current = 0;
	});
	function startAutoChange(triggerNativeEvent) {
		stopAutoChange();
		const element = elementRef.current;
		if (!element) return;
		const win = getWindow(element);
		function handleContextMenu(event) {
			event.preventDefault();
		}
		unsubscribeFromGlobalContextMenuRef.current = addEventListener(win, "contextmenu", handleContextMenu);
		unsubscribeFromGlobalPointerUpRef.current();
		unsubscribeFromGlobalPointerUpRef.current = addEventListener(win, "pointerup", (event) => {
			isPressedRef.current = false;
			stopAutoChange();
			onStop?.(event);
		}, { once: true });
		if (!tick(triggerNativeEvent)) {
			stopAutoChange();
			return;
		}
		startTickTimeout.start(startDelay, () => {
			tickInterval.start(tickDelay, () => {
				if (!tick(triggerNativeEvent)) stopAutoChange();
			});
		});
	}
	React$1.useEffect(() => () => {
		stopAutoChange();
		unsubscribeFromGlobalPointerUpRef.current();
	}, [stopAutoChange]);
	React$1.useEffect(() => {
		if (disabled) {
			isPressedRef.current = false;
			isTouchingButtonRef.current = false;
			pointerTypeRef.current = "";
			stopAutoChange();
		}
	}, [disabled, stopAutoChange]);
	return {
		pointerHandlers: {
			onTouchStart() {
				isTouchingButtonRef.current = true;
			},
			onTouchEnd() {
				isTouchingButtonRef.current = false;
			},
			onPointerDown(event) {
				if (event.defaultPrevented || event.button || disabled) return;
				pointerTypeRef.current = event.pointerType;
				ignoreClickRef.current = false;
				isPressedRef.current = true;
				downCoordsRef.current = {
					x: event.clientX,
					y: event.clientY
				};
				if (!isTouchLikePointerType(event.pointerType)) {
					event.preventDefault();
					startAutoChange(event.nativeEvent);
				} else intentionalTouchCheckTimeout.start(TOUCH_TIMEOUT, () => {
					const moves = movesAfterTouchRef.current;
					movesAfterTouchRef.current = 0;
					if (isPressedRef.current && moves < MAX_POINTER_MOVES_AFTER_TOUCH) {
						startAutoChange(event.nativeEvent);
						ignoreClickRef.current = true;
					} else stopAutoChange();
				});
			},
			onPointerUp(event) {
				if (isTouchLikePointerType(event.pointerType)) isPressedRef.current = false;
			},
			onPointerMove(event) {
				if (disabled || !isTouchLikePointerType(event.pointerType) || !isPressedRef.current) return;
				movesAfterTouchRef.current += 1;
				const { x, y } = downCoordsRef.current;
				const dx = x - event.clientX;
				const dy = y - event.clientY;
				if (dx ** 2 + dy ** 2 > scrollDistance ** 2) stopAutoChange();
			},
			onMouseEnter(event) {
				if (event.defaultPrevented || disabled || !isPressedRef.current || isTouchingButtonRef.current || isTouchLikePointerType(pointerTypeRef.current)) return;
				startAutoChange(event.nativeEvent);
			},
			onMouseLeave() {
				if (isTouchingButtonRef.current) return;
				stopAutoChange();
			},
			onMouseUp() {
				if (isTouchingButtonRef.current) return;
				stopAutoChange();
			}
		},
		shouldSkipClick: useStableCallback((event) => {
			if (event.defaultPrevented) return true;
			if (isTouchLikePointerType(pointerTypeRef.current)) return ignoreClickRef.current;
			return event.detail !== 0;
		})
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/decimal.mjs
function getDecimalPrecision(value) {
	if (Number.isInteger(value)) return 0;
	const [coefficient, exponent = "0"] = String(value).split("e");
	return Math.max(0, (coefficient.split(".")[1]?.length ?? 0) - Number(exponent));
}
function shiftDecimal(value, exponentDelta) {
	if (exponentDelta === 0) return value;
	const [coefficient, exponent = "0"] = String(value).split("e");
	return Number(`${coefficient}e${Number(exponent) + exponentDelta}`);
}
//#endregion
export { usePressAndHold as i, shiftDecimal as n, isTouchLikePointerType as r, getDecimalPrecision as t };
