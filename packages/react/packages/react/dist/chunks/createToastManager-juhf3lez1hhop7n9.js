"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, n as useRenderElement, p as useRefWithInit, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { a as BASE_UI_SWIPE_IGNORE_SELECTOR, f as FocusGuard, h as ReactStore, l as LEGACY_SWIPE_IGNORE_SELECTOR, u as POPUP_COLLISION_AVOIDANCE } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { T as isElement, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, H as getTarget, U as ownerDocument, V as contains, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { t as mergeCleanups } from "./mergeCleanups-krc2kpwtm4pci3mu.js";
import { t as useOnMount } from "./useOnMount-m0d2itbgbg5dn1ty.js";
import { n as useTimeout, t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { n as endingStyle$1, r as startingStyle$1, t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { l as matchesFocusVisible } from "./element-k80ketbe1h0qw4wf.js";
import { t as useId$1 } from "./useId-oqsxe8jrj562gzaa.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as visuallyHidden } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { r as useAnchorPositioning, t as usePositioner } from "./usePositioner-nhlcaem06urwa0ol.js";
import { t as useFloatingRootStore } from "./useFloatingRootStore-eho6hl89iwx9fb4v.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { t as resolveRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
import { a as shouldCancelReverseSwipe, i as getDisplacement, n as applyDirectionalDamping, o as updateSwipeCancelBaseline, r as getDismissDirection } from "./useSwipeDismiss-e3dww0bthwxdxkro.js";
import { t as getElementTransform } from "./getElementTransform-bmert4fdbtz7v540.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/provider/ToastProviderContext.mjs
const ToastContext = /*#__PURE__*/ React$1.createContext(void 0);
ToastContext.displayName = "ToastContext";
function useToastProviderContext() {
	const context = React$1.useContext(ToastContext);
	if (!context) throw new Error(formatErrorMessage(73, "useToastManager must be used within <Toast.Provider>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@18.3.5_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/utils/generateId.mjs
let counter = 0;
function generateId(prefix) {
	counter += 1;
	return `${prefix}-${Math.random().toString(36).slice(2, 6)}-${counter}`;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/utils/resolvePromiseOptions.mjs
function resolvePromiseOptions(options, result) {
	const resolvedOptions = typeof options === "function" ? options(result) : options;
	return typeof resolvedOptions === "string" ? { description: resolvedOptions } : resolvedOptions;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/store.mjs
function returnFocusTo(element) {
	const doc = ownerDocument(element);
	if (element === doc.body) activeElement(doc)?.blur();
	else element?.focus({ preventScroll: true });
}
/**
* A toast once it lives in the store. `addToast` is the only way in and it always
* assigns `updateKey`, so unlike the public `ToastObject` it is never missing.
*/
function createToastMetadata(toasts) {
	const metadata = /* @__PURE__ */ new Map();
	let visibleIndex = 0;
	let offsetY = 0;
	toasts.forEach((toast, toastIndex) => {
		const isEnding = toast.transitionStatus === "ending";
		metadata.set(toast.id, {
			value: toast,
			domIndex: toastIndex,
			visibleIndex: isEnding ? -1 : visibleIndex,
			offsetY
		});
		offsetY += toast.height || 0;
		if (!isEnding) visibleIndex += 1;
	});
	return metadata;
}
function applyLimited(toasts, limit) {
	let activeIndex = 0;
	return toasts.map((toast) => {
		if (toast.transitionStatus === "ending") return toast;
		const limited = activeIndex >= limit;
		activeIndex += 1;
		return toast.limited === limited ? toast : {
			...toast,
			limited
		};
	});
}
const selectors = {
	toasts: (state) => state.toasts,
	toast: (state, id) => state.toastMetadata.get(id)?.value,
	toastIndex: (state, id) => state.toastMetadata.get(id)?.domIndex ?? -1,
	toastOffsetY: (state, id) => state.toastMetadata.get(id)?.offsetY ?? 0,
	toastVisibleIndex: (state, id) => state.toastMetadata.get(id)?.visibleIndex ?? -1,
	focused: (state) => state.focused,
	expanded: (state) => state.hovering || state.focused,
	expandedOrOutOfFocus: (state) => state.hovering || state.focused || !state.isWindowFocused,
	prevFocusElement: (state) => state.prevFocusElement
};
var ToastStore = class extends ReactStore {
	timers = /* @__PURE__ */ new Map();
	areTimersPaused = false;
	/**
	* Whether the provider's effects are torn down, e.g. while it's inside a hidden `<Activity>`.
	* Timers don't run while suspended, independently of the hover/focus pause in `areTimersPaused`.
	*/
	areTimersSuspended = false;
	/**
	* The element that held focus before a pointer press moved it into the viewport.
	* Kept out of `State` because `prevFocusElement` renders the F6 focus guards.
	*/
	pointerFocusOrigin = null;
	constructor(initialState) {
		super({
			...initialState,
			toastMetadata: createToastMetadata(initialState.toasts)
		}, {}, selectors);
	}
	setViewport = (viewport) => {
		this.set("viewport", viewport);
	};
	syncProviderProps(timeout, limit) {
		const updates = {
			timeout,
			limit
		};
		if (this.state.limit !== limit) {
			const newToasts = applyLimited(this.state.toasts, limit);
			updates.toasts = newToasts;
			updates.toastMetadata = createToastMetadata(newToasts);
		}
		this.update(updates);
	}
	disposeEffect = () => {
		if (this.areTimersSuspended) {
			this.areTimersSuspended = false;
			if (!this.areTimersPaused) this.startTimers();
		}
		return () => {
			this.areTimersSuspended = true;
			this.stopTimers();
		};
	};
	removeToast(toastId, skipOnRemove = false) {
		const index = selectors.toastIndex(this.state, toastId);
		if (index === -1) return;
		if (!skipOnRemove) this.state.toasts[index].onRemove?.();
		this.setToasts(this.state.toasts.filter((_, toastIndex) => toastIndex !== index));
	}
	addToast = (toast) => {
		const { timeout, limit } = this.state;
		const id = toast.id || generateId("toast");
		const existingToast = toast.id ? selectors.toast(this.state, id) : void 0;
		if (existingToast) {
			if (existingToast.transitionStatus !== "ending") {
				const { id: ignoredId, transitionStatus: ignoredTransitionStatus, ...updates } = toast;
				this.updateToastInternal(id, updates, true, true);
				return id;
			}
			this.removeToast(id, true);
		}
		const toastToAdd = {
			...toast,
			id,
			updateKey: 0,
			transitionStatus: "starting"
		};
		this.setToasts(applyLimited([toastToAdd, ...this.state.toasts], limit));
		const duration = toastToAdd.timeout ?? timeout;
		if (toastToAdd.type !== "loading" && duration > 0) this.scheduleTimer(id, duration);
		if (selectors.expandedOrOutOfFocus(this.state)) this.pauseTimers();
		return id;
	};
	updateToast = (id, updates) => {
		const prevToast = selectors.toast(this.state, id);
		if (!prevToast || prevToast.transitionStatus === "ending") return;
		this.updateToastInternal(id, typeof updates === "function" ? updates(prevToast) : updates, false, true);
	};
	updateToastInternal = (id, updates, resetTimer = false, markUpdated = false) => {
		const { timeout, toasts } = this.state;
		const prevToast = selectors.toast(this.state, id);
		if (!prevToast || prevToast.transitionStatus === "ending") return;
		const nextToast = {
			...prevToast,
			...updates,
			...markUpdated && { updateKey: prevToast.updateKey + 1 }
		};
		this.setToasts(toasts.map((toast) => toast.id === id ? nextToast : toast));
		const nextTimeout = nextToast.timeout ?? timeout;
		const shouldHaveTimer = nextToast.transitionStatus !== "ending" && nextToast.type !== "loading" && nextTimeout > 0;
		const hasTimer = this.timers.has(id);
		if (!shouldHaveTimer && hasTimer) {
			this.clearTimer(id);
			return;
		}
		if (shouldHaveTimer && (!hasTimer || Object.hasOwn(updates, "timeout") || prevToast.type === "loading" || resetTimer)) {
			this.clearTimer(id);
			this.scheduleTimer(id, nextTimeout);
			if (selectors.expandedOrOutOfFocus(this.state)) this.pauseTimers();
		}
	};
	closeToast = (toastId) => {
		const { limit, toasts } = this.state;
		const isClosing = (toast) => toastId === void 0 || toast.id === toastId;
		if (toastId === void 0) this.clearTimers();
		else if (selectors.toast(this.state, toastId)) this.clearTimer(toastId);
		else return;
		const newToasts = applyLimited(toasts.map((toast) => isClosing(toast) ? {
			...toast,
			transitionStatus: "ending",
			height: 0
		} : toast), limit);
		this.setToasts(newToasts, !newToasts.some((toast) => toast.transitionStatus !== "ending"));
		toasts.forEach((toast) => {
			if (isClosing(toast) && toast.transitionStatus !== "ending") toast.onClose?.();
		});
		this.handleFocusManagement(toastId);
	};
	promiseToast = (promiseValue, options) => {
		const loadingOptions = resolvePromiseOptions(options.loading);
		const id = this.addToast({
			...loadingOptions,
			type: "loading"
		});
		const settle = (type, value) => {
			const settledOptions = resolvePromiseOptions(options[type], value);
			this.updateToast(id, {
				...settledOptions,
				type,
				timeout: settledOptions.timeout
			});
		};
		const handledPromise = promiseValue.then((result) => {
			settle("success", result);
			return result;
		}).catch((error) => {
			settle("error", error);
			return Promise.reject(error);
		});
		if (Object.hasOwn(options, "setPromise")) options.setPromise(handledPromise);
		return handledPromise;
	};
	pauseTimers() {
		if (this.areTimersPaused) return;
		this.areTimersPaused = true;
		this.stopTimers();
	}
	resumeTimers() {
		if (!this.areTimersPaused) return;
		this.areTimersPaused = false;
		if (!this.areTimersSuspended) this.startTimers();
	}
	stopTimers() {
		this.timers.forEach((timer) => {
			if (timer.timeout.isStarted()) {
				timer.timeout.clear();
				timer.remaining = Math.max(timer.remaining - (Date.now() - timer.start), 0);
			}
		});
	}
	startTimer = (timer, id) => {
		timer.remaining = timer.remaining > 0 ? timer.remaining : timer.delay;
		timer.timeout.start(timer.remaining, () => {
			this.clearTimer(id);
			this.closeToast(id);
		});
		timer.start = Date.now();
	};
	startTimers() {
		this.timers.forEach(this.startTimer);
	}
	restoreFocusToPrevElement() {
		returnFocusTo(this.state.prevFocusElement);
		const restored = !contains(this.state.viewport, activeElement(ownerDocument(this.state.viewport)));
		if (restored) this.set("prevFocusElement", null);
		return restored;
	}
	/**
	* Remembers where focus was before a pointer press inside the viewport, so closing the toast
	* that took focus can put it back. Call it before the browser moves focus (on `pointerdown`).
	*/
	recordPointerFocusOrigin() {
		const viewport = this.state.viewport;
		const activeEl = activeElement(ownerDocument(viewport));
		if (!contains(viewport, activeEl)) this.pointerFocusOrigin = activeEl;
		else if (matchesFocusVisible(activeEl)) this.pointerFocusOrigin = null;
	}
	handleDocumentPointerDown = (event) => {
		if (event.pointerType !== "touch") return;
		const target = getTarget(event);
		if (contains(this.state.viewport, target)) return;
		this.resumeTimers();
		this.update({
			hovering: false,
			focused: false
		});
	};
	scheduleTimer(id, delay) {
		const timer = {
			timeout: Timeout.create(),
			start: 0,
			delay,
			remaining: delay
		};
		this.timers.set(id, timer);
		if (!this.areTimersSuspended && !selectors.expandedOrOutOfFocus(this.state)) this.startTimer(timer, id);
	}
	clearTimers() {
		this.timers.forEach((timer) => {
			timer.timeout.clear();
		});
		this.timers.clear();
		this.areTimersPaused = false;
	}
	clearTimer(id) {
		this.timers.get(id)?.timeout.clear();
		this.timers.delete(id);
		if (this.timers.size === 0) this.areTimersPaused = false;
	}
	setToasts(newToasts, clearInteraction = newToasts.length === 0) {
		const updates = {
			toasts: newToasts,
			toastMetadata: createToastMetadata(newToasts)
		};
		if (clearInteraction) {
			updates.hovering = false;
			updates.focused = false;
		}
		this.update(updates);
	}
	handleFocusManagement(toastId) {
		const { toasts, viewport } = this.state;
		const activeEl = activeElement(ownerDocument(viewport));
		if (!contains(viewport, activeEl)) return;
		if (!matchesFocusVisible(activeEl)) {
			const closingElement = toastId === void 0 ? this.state.viewport : selectors.toast(this.state, toastId)?.ref?.current;
			if (contains(closingElement, activeEl)) {
				const origin = this.pointerFocusOrigin;
				this.pointerFocusOrigin = null;
				if (origin) returnFocusTo(origin);
				else this.restoreFocusToPrevElement();
			}
			return;
		}
		if (toastId === void 0) {
			this.restoreFocusToPrevElement();
			return;
		}
		const currentIndex = selectors.toastIndex(this.state, toastId);
		const scan = (from, step) => {
			for (let index = from; index >= 0 && index < toasts.length; index += step) {
				const element = toasts[index].ref?.current;
				if (toasts[index].transitionStatus !== "ending" && element && !element.inert) return element;
			}
			return null;
		};
		const nextElement = scan(currentIndex + 1, 1) ?? scan(currentIndex - 1, -1);
		if (nextElement) nextElement.focus();
		else this.restoreFocusToPrevElement();
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/provider/ToastProvider.mjs
/**
* Provides a context for creating and managing toasts.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastProvider = function ToastProvider(props) {
	const { children, timeout = 5e3, limit = 3, toastManager } = props;
	const store = useRefWithInit(() => new ToastStore({
		timeout,
		limit,
		viewport: null,
		toasts: [],
		hovering: false,
		focused: false,
		isWindowFocused: true,
		prevFocusElement: null
	})).current;
	useOnMount(store.disposeEffect);
	React$1.useEffect(function subscribeToToastManager() {
		if (!toastManager) return;
		return toastManager[" subscribe"](({ action, options }) => {
			const id = options.id;
			if (action === "promise" && options.promise) store.promiseToast(options.promise, options);
			else if (action === "update" && id) store.updateToast(id, options.updates);
			else if (action === "close") store.closeToast(id);
			else store.addToast(options);
		});
	}, [store, toastManager]);
	return /*#__PURE__*/ jsxs(ToastContext.Provider, {
		value: store,
		children: [/*#__PURE__*/ jsx(ToastProviderPropsSynchronizer, {
			store,
			timeout,
			limit
		}), children]
	});
};
ToastProvider.displayName = "ToastProvider";
function ToastProviderPropsSynchronizer(props) {
	const { store, timeout, limit } = props;
	useIsoLayoutEffect(() => {
		store.syncProviderProps(timeout, limit);
	}, [
		store,
		timeout,
		limit
	]);
	return null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/viewport/ToastViewportCssVars.mjs
var ToastViewportCssVars_exports = /* @__PURE__ */ __exportAll({ frontmostHeight: () => frontmostHeight });
/**
* Indicates the height of the frontmost toast.
* @type {number}
*/
const frontmostHeight = "--toast-frontmost-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/viewport/ToastViewport.mjs
/**
* Ends one of the interactions that pause the timers, resuming them once none remains.
*/
function setAndResumeTimers(store, key, value) {
	store.set(key, value);
	if (!store.select("expandedOrOutOfFocus")) store.resumeTimers();
}
/**
* A container viewport for toasts.
* Renders a `<div>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastViewport = /*#__PURE__*/ React$1.forwardRef(function ToastViewport(componentProps, forwardedRef) {
	const { render, className, style, children, ...elementProps } = componentProps;
	const store = useToastProviderContext();
	const windowFocusTimeout = useTimeout();
	const markedReadyForMouseLeaveRef = React$1.useRef(false);
	const touchActiveRef = React$1.useRef(false);
	const toasts = store.useState("toasts");
	const focused = store.useState("focused");
	const expanded = store.useState("expanded");
	const prevFocusElement = store.useState("prevFocusElement");
	const frontmostHeight$1 = toasts[0]?.height;
	const isEmpty = toasts.length === 0;
	const hasTransitioningToasts = toasts.some((toast) => toast.transitionStatus === "ending");
	const highPriorityToasts = toasts.filter((toast) => toast.priority === "high");
	React$1.useEffect(() => {
		const viewport = store.state.viewport;
		if (!viewport) return;
		const win = getWindow(viewport);
		const doc = ownerDocument(viewport);
		function handleGlobalKeyDown(event) {
			if (event.key !== "F6" || event.defaultPrevented) return;
			event.preventDefault();
			store.set("prevFocusElement", activeElement(doc));
			viewport?.focus({
				preventScroll: true,
				focusVisible: true
			});
		}
		function handleWindowBlur(event) {
			if (getTarget(event) !== win) return;
			windowFocusTimeout.clear();
			store.set("isWindowFocused", false);
			store.pauseTimers();
		}
		function handleWindowFocus(event) {
			if (event.relatedTarget) return;
			windowFocusTimeout.start(0, () => setAndResumeTimers(store, "isWindowFocused", true));
		}
		return mergeCleanups(addEventListener(win, "blur", handleWindowBlur, true), addEventListener(win, "focus", handleWindowFocus, true), !isEmpty && addEventListener(win, "keydown", handleGlobalKeyDown), !isEmpty && addEventListener(doc, "pointerdown", store.handleDocumentPointerDown, true));
	}, [
		store,
		windowFocusTimeout,
		isEmpty
	]);
	function handleFocusGuard(event) {
		const firstFocusableToast = event.relatedTarget === store.state.viewport ? toasts.find((toast) => toast.transitionStatus !== "ending" && !toast.limited) : void 0;
		if (firstFocusableToast) firstFocusableToast.ref?.current?.focus();
		else store.restoreFocusToPrevElement();
	}
	function handleKeyDown(event) {
		if (event.defaultPrevented) return;
		const isF6 = event.key === "F6";
		if (isF6) event.stopPropagation();
		if ((isF6 || event.key === "Tab" && event.shiftKey && getTarget(event.nativeEvent) === store.state.viewport) && store.state.prevFocusElement && store.restoreFocusToPrevElement()) event.preventDefault();
	}
	function flushMouseLeave() {
		if (store.state.toasts.some((toast) => toast.transitionStatus === "ending") || touchActiveRef.current || !markedReadyForMouseLeaveRef.current) return;
		setAndResumeTimers(store, "hovering", false);
		markedReadyForMouseLeaveRef.current = false;
	}
	React$1.useEffect(flushMouseLeave, [hasTransitioningToasts, store]);
	const handleDocumentMouseOver = useStableCallback((event) => {
		if (store.state.hovering && !contains(store.state.viewport, getTarget(event))) handleMouseLeave();
	});
	React$1.useEffect(() => {
		const viewport = store.state.viewport;
		if (!expanded || !viewport) return;
		return addEventListener(ownerDocument(viewport), "mouseover", handleDocumentMouseOver, true);
	}, [
		expanded,
		store,
		handleDocumentMouseOver
	]);
	function handleMouseEnter() {
		store.pauseTimers();
		store.set("hovering", true);
		markedReadyForMouseLeaveRef.current = false;
	}
	function handleMouseLeave() {
		markedReadyForMouseLeaveRef.current = true;
		flushMouseLeave();
	}
	function handlePointerDown(event) {
		store.recordPointerFocusOrigin();
		if (event.pointerType === "touch") touchActiveRef.current = true;
	}
	function handlePointerEnd(event) {
		if (event.pointerType !== "touch") return;
		touchActiveRef.current = false;
		flushMouseLeave();
	}
	function handleFocus() {
		if (focused) return;
		const activeEl = activeElement(ownerDocument(store.state.viewport));
		if (contains(store.state.viewport, activeEl) && matchesFocusVisible(activeEl)) {
			store.set("focused", true);
			store.pauseTimers();
		}
	}
	function handleBlur(event) {
		if (!focused || contains(store.state.viewport, event.relatedTarget)) return;
		setAndResumeTimers(store, "focused", false);
	}
	const defaultProps = {
		tabIndex: -1,
		role: "region",
		"aria-live": "polite",
		"aria-atomic": false,
		"aria-relevant": "additions text",
		"aria-label": "Notifications",
		onMouseEnter: handleMouseEnter,
		onMouseMove: handleMouseEnter,
		onMouseLeave: handleMouseLeave,
		onFocus: handleFocus,
		onBlur: handleBlur,
		onKeyDown: handleKeyDown,
		onClick: handleFocus,
		onPointerDown: handlePointerDown,
		onPointerUp: handlePointerEnd,
		onPointerCancel: handlePointerEnd,
		style: { [frontmostHeight]: frontmostHeight$1 ? `${frontmostHeight$1}px` : void 0 }
	};
	const state = { expanded };
	const focusGuard = !isEmpty && prevFocusElement && /*#__PURE__*/ jsx(FocusGuard, { onFocus: handleFocusGuard });
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, store.setViewport],
		state,
		props: [
			defaultProps,
			elementProps,
			{ children: /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
				focusGuard,
				children,
				focusGuard
			] }) }
		]
	});
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		focusGuard,
		element,
		!focused && highPriorityToasts.length > 0 && /*#__PURE__*/ jsx("div", {
			style: visuallyHidden,
			children: highPriorityToasts.map((toast) => /*#__PURE__*/ jsxs("div", {
				role: "alert",
				"aria-atomic": true,
				children: [/*#__PURE__*/ jsx("div", { children: toast.title }), /*#__PURE__*/ jsx("div", { children: toast.description })]
			}, toast.id))
		})
	] });
});
ToastViewport.displayName = "ToastViewport";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/root/ToastRootContext.mjs
const ToastRootContext = /*#__PURE__*/ React$1.createContext(void 0);
ToastRootContext.displayName = "ToastRootContext";
function useToastRootContext() {
	const context = React$1.useContext(ToastRootContext);
	if (!context) throw new Error(formatErrorMessage(66, "ToastRootContext is missing. Toast parts must be used within <Toast.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/root/ToastRootCssVars.mjs
var ToastRootCssVars_exports = /* @__PURE__ */ __exportAll({
	height: () => height,
	index: () => index,
	offsetY: () => offsetY,
	swipeMovementX: () => swipeMovementX,
	swipeMovementY: () => swipeMovementY
});
/**
* Indicates the index of the toast in the list.
* @type {number}
*/
const index = "--toast-index";
/**
* Indicates the vertical pixels offset of the toast in the list when expanded.
* @type {number}
*/
const offsetY = "--toast-offset-y";
/**
* Indicates the measured natural height of the toast in pixels.
* @type {number}
*/
const height = "--toast-height";
/**
* Indicates the horizontal swipe movement of the toast.
* @type {number}
*/
const swipeMovementX = "--toast-swipe-movement-x";
/**
* Indicates the vertical swipe movement of the toast.
* @type {number}
*/
const swipeMovementY = "--toast-swipe-movement-y";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/root/ToastRootDataAttributes.mjs
var ToastRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	endingStyle: () => endingStyle,
	expanded: () => expanded,
	limited: () => limited,
	startingStyle: () => startingStyle,
	swipeDirection: () => swipeDirection,
	swiping: () => swiping,
	type: () => type
});
/**
* Present when the toast is expanded in the viewport.
* @type {boolean}
*/
const expanded = "data-expanded";
/**
* Present when the toast was limited because the toast limit was exceeded.
* @type {boolean}
*/
const limited = "data-limited";
/**
* The type of the toast.
* @type {string}
*/
const type = "data-type";
/**
* Present when the toast is being swiped.
* @type {boolean}
*/
const swiping = "data-swiping";
/**
* The direction the toast was swiped.
* @type {'up' | 'down' | 'left' | 'right'}
*/
const swipeDirection = "data-swipe-direction";
/**
* Present when the toast begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the toast is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/root/ToastRoot.mjs
const toastRootStateAttributesMapping = {
	...transitionStatusMapping,
	swipeDirection(value) {
		return value ? { [swipeDirection]: value } : null;
	}
};
const SWIPE_THRESHOLD = 40;
const MIN_DRAG_THRESHOLD = 1;
const TOAST_SWIPE_IGNORE_SELECTOR = `${BASE_UI_SWIPE_IGNORE_SELECTOR},${LEGACY_SWIPE_IGNORE_SELECTOR}`;
/**
* Groups all parts of an individual toast.
* Renders a `<div>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastRoot = /*#__PURE__*/ React$1.forwardRef(function ToastRoot(componentProps, forwardedRef) {
	const { toast, render, className, swipeDirection = ["down", "right"], style, ...elementProps } = componentProps;
	const isAnchored = toast.positionerProps?.anchor !== void 0;
	let swipeDirections = [];
	if (!isAnchored) swipeDirections = Array.isArray(swipeDirection) ? swipeDirection : [swipeDirection];
	const swipeEnabled = swipeDirections.length > 0;
	const store = useToastProviderContext();
	const [currentSwipeDirection, setCurrentSwipeDirection] = React$1.useState(void 0);
	const [isSwiping, setIsSwiping] = React$1.useState(false);
	const [isRealSwipe, setIsRealSwipe] = React$1.useState(false);
	const [dragOffset, setDragOffset] = React$1.useState({
		x: 0,
		y: 0
	});
	const [initialTransform, setInitialTransform] = React$1.useState({
		x: 0,
		y: 0,
		scale: 1
	});
	const [titleId, setTitleId] = React$1.useState();
	const [descriptionId, setDescriptionId] = React$1.useState();
	const [lockedDirection, setLockedDirection] = React$1.useState(null);
	const rootRef = React$1.useRef(null);
	const lastToastIdRef = React$1.useRef(void 0);
	const dragStartPosRef = React$1.useRef({
		x: 0,
		y: 0
	});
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
	const dragOffsetRef = React$1.useRef({
		x: 0,
		y: 0
	});
	const activePointerIdRef = React$1.useRef(null);
	const dragAbortControllerRef = React$1.useRef(null);
	const domIndex = store.useState("toastIndex", toast.id);
	const visibleIndex = store.useState("toastVisibleIndex", toast.id);
	const offsetY$1 = store.useState("toastOffsetY", toast.id);
	const focused = store.useState("focused");
	const expanded = store.useState("expanded");
	useOpenChangeComplete({
		open: toast.transitionStatus !== "ending",
		ref: rootRef,
		onComplete() {
			if (toast.transitionStatus === "ending") store.removeToast(toast.id);
		}
	});
	const recalculateHeight = useStableCallback((flushSync = false) => {
		const element = rootRef.current;
		if (!element) return;
		const previousHeight = element.style.height;
		element.style.height = "auto";
		const height = element.offsetHeight;
		element.style.height = previousHeight;
		function update() {
			store.updateToastInternal(toast.id, {
				ref: rootRef,
				height,
				transitionStatus: void 0
			});
		}
		if (flushSync) ReactDOM.flushSync(update);
		else update();
	});
	useIsoLayoutEffect(() => {
		const previousToastId = lastToastIdRef.current;
		if (toast.transitionStatus !== "starting" && previousToastId === toast.id) return;
		if (previousToastId !== void 0) {
			setCurrentSwipeDirection(void 0);
			setInitialTransform({
				x: 0,
				y: 0,
				scale: 1
			});
			setResolvedDragOffset({
				x: 0,
				y: 0
			});
		}
		lastToastIdRef.current = toast.id;
		recalculateHeight();
	}, [
		recalculateHeight,
		toast.id,
		toast.transitionStatus
	]);
	function setResolvedDragOffset(nextDragOffset) {
		dragOffsetRef.current = nextDragOffset;
		setDragOffset(nextDragOffset);
	}
	useIsoLayoutEffect(() => {
		return () => {
			dragAbortControllerRef.current?.abort();
		};
	}, []);
	const handleSwipeEnd = useStableCallback((event) => {
		if (event.pointerId !== activePointerIdRef.current) return;
		activePointerIdRef.current = null;
		dragAbortControllerRef.current?.abort();
		dragAbortControllerRef.current = null;
		setIsSwiping(false);
		setIsRealSwipe(false);
		setLockedDirection(null);
		const resolvedInitialTransform = initialTransformRef.current;
		const resolvedDragOffset = dragOffsetRef.current;
		const deltaX = resolvedDragOffset.x - resolvedInitialTransform.x;
		const deltaY = resolvedDragOffset.y - resolvedInitialTransform.y;
		const dismissDirection = event.type === "pointercancel" || cancelledSwipeRef.current ? void 0 : getDismissDirection(swipeDirections, deltaX, deltaY, SWIPE_THRESHOLD);
		if (dismissDirection) {
			setCurrentSwipeDirection(dismissDirection);
			store.closeToast(toast.id);
		} else {
			setResolvedDragOffset({
				x: resolvedInitialTransform.x,
				y: resolvedInitialTransform.y
			});
			setCurrentSwipeDirection(void 0);
		}
	});
	function handlePointerDown(event) {
		if (event.button !== 0) return;
		if (event.pointerType === "touch") store.pauseTimers();
		const target = getTarget(event.nativeEvent);
		if (closest(target, `button,a,input,textarea,[role="button"],${TOAST_SWIPE_IGNORE_SELECTOR}`)) return;
		cancelledSwipeRef.current = false;
		intendedSwipeDirectionRef.current = void 0;
		maxSwipeDisplacementRef.current = 0;
		activePointerIdRef.current = event.pointerId;
		dragStartPosRef.current = {
			x: event.clientX,
			y: event.clientY
		};
		swipeCancelBaselineRef.current = dragStartPosRef.current;
		const element = event.currentTarget;
		const transform = getElementTransform(element);
		initialTransformRef.current = transform;
		setInitialTransform(transform);
		setResolvedDragOffset({
			x: transform.x,
			y: transform.y
		});
		store.set("hovering", true);
		setIsSwiping(true);
		setIsRealSwipe(false);
		setLockedDirection(null);
		isFirstPointerMoveRef.current = true;
		dragAbortControllerRef.current?.abort();
		const dragAbortController = new AbortController();
		dragAbortControllerRef.current = dragAbortController;
		const doc = ownerDocument(element);
		doc.addEventListener("pointerup", handleSwipeEnd, { signal: dragAbortController.signal });
		doc.addEventListener("pointercancel", handleSwipeEnd, { signal: dragAbortController.signal });
		element.setPointerCapture?.(event.pointerId);
	}
	function handlePointerMove(event) {
		if (event.pointerId !== activePointerIdRef.current) return;
		event.preventDefault();
		if (isFirstPointerMoveRef.current) {
			dragStartPosRef.current = {
				x: event.clientX,
				y: event.clientY
			};
			isFirstPointerMoveRef.current = false;
		}
		const { clientY, clientX, movementX, movementY } = event;
		swipeCancelBaselineRef.current = updateSwipeCancelBaseline(swipeCancelBaselineRef.current, {
			x: clientX,
			y: clientY
		}, {
			x: movementX,
			y: movementY
		});
		const deltaX = clientX - dragStartPosRef.current.x;
		const deltaY = clientY - dragStartPosRef.current.y;
		const cancelDeltaY = clientY - swipeCancelBaselineRef.current.y;
		const cancelDeltaX = clientX - swipeCancelBaselineRef.current.x;
		const hasHorizontal = swipeDirections.includes("left") || swipeDirections.includes("right");
		const hasVertical = swipeDirections.includes("up") || swipeDirections.includes("down");
		let resolvedLockedDirection = lockedDirection;
		if (!isRealSwipe && Math.hypot(deltaX, deltaY) >= MIN_DRAG_THRESHOLD) {
			setIsRealSwipe(true);
			if (hasHorizontal && hasVertical) {
				resolvedLockedDirection = Math.abs(deltaX) > Math.abs(deltaY) ? "horizontal" : "vertical";
				setLockedDirection(resolvedLockedDirection);
			}
		}
		if (!intendedSwipeDirectionRef.current) {
			let candidate;
			if (resolvedLockedDirection === "vertical") {
				if (deltaY !== 0) candidate = deltaY > 0 ? "down" : "up";
			} else if (resolvedLockedDirection === "horizontal") {
				if (deltaX !== 0) candidate = deltaX > 0 ? "right" : "left";
			} else if (Math.abs(deltaX) >= Math.abs(deltaY)) candidate = deltaX > 0 ? "right" : "left";
			else candidate = deltaY > 0 ? "down" : "up";
			if (candidate && swipeDirections.includes(candidate)) {
				intendedSwipeDirectionRef.current = candidate;
				maxSwipeDisplacementRef.current = getDisplacement(candidate, deltaX, deltaY);
				setCurrentSwipeDirection(candidate);
			}
		} else {
			const direction = intendedSwipeDirectionRef.current;
			const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY);
			if (currentDisplacement > SWIPE_THRESHOLD) {
				cancelledSwipeRef.current = false;
				setCurrentSwipeDirection(direction);
			} else if (shouldCancelReverseSwipe(swipeDirections, maxSwipeDisplacementRef.current, currentDisplacement)) cancelledSwipeRef.current = true;
		}
		const dampedDelta = applyDirectionalDamping(deltaX, deltaY, swipeDirections);
		let newOffsetX = initialTransformRef.current.x;
		let newOffsetY = initialTransformRef.current.y;
		if (resolvedLockedDirection !== "vertical" && hasHorizontal) newOffsetX += dampedDelta.x;
		if (resolvedLockedDirection !== "horizontal" && hasVertical) newOffsetY += dampedDelta.y;
		setResolvedDragOffset({
			x: newOffsetX,
			y: newOffsetY
		});
	}
	function handleKeyDown(event) {
		if (event.key === "Escape" && contains(rootRef.current, activeElement(ownerDocument(rootRef.current)))) store.closeToast(toast.id);
	}
	React$1.useEffect(() => {
		const element = rootRef.current;
		if (!swipeEnabled || !element) return;
		function preventDefaultTouchStart(event) {
			if (activePointerIdRef.current === null || !contains(element, getTarget(event))) return;
			event.preventDefault();
		}
		return addEventListener(element, "touchmove", preventDefaultTouchStart, { passive: false });
	}, [swipeEnabled]);
	const isHighPriority = toast.priority === "high";
	const defaultProps = {
		role: isHighPriority ? "alertdialog" : "dialog",
		tabIndex: 0,
		"aria-modal": false,
		"aria-labelledby": titleId,
		"aria-describedby": descriptionId,
		"aria-hidden": isHighPriority && !focused ? true : void 0,
		onPointerDown: swipeEnabled ? handlePointerDown : void 0,
		onPointerMove: swipeEnabled ? handlePointerMove : void 0,
		onPointerUp: swipeEnabled ? handleSwipeEnd : void 0,
		onPointerCancel: swipeEnabled ? handleSwipeEnd : void 0,
		onKeyDown: handleKeyDown,
		inert: inertValue(toast.limited),
		style: {
			transition: isSwiping ? "none" : void 0,
			transform: isSwiping ? `translateX(${dragOffset.x}px) translateY(${dragOffset.y}px) scale(${initialTransform.scale})` : void 0,
			[swipeMovementX]: `${dragOffset.x - initialTransform.x}px`,
			[swipeMovementY]: `${dragOffset.y - initialTransform.y}px`,
			[index]: toast.transitionStatus === "ending" ? domIndex : visibleIndex,
			[offsetY]: `${offsetY$1}px`,
			[height]: toast.height ? `${toast.height}px` : void 0
		}
	};
	const toastRoot = React$1.useMemo(() => ({
		toast,
		setTitleId,
		setDescriptionId,
		recalculateHeight,
		visibleIndex,
		expanded
	}), [
		toast,
		recalculateHeight,
		visibleIndex,
		expanded
	]);
	const state = {
		transitionStatus: toast.transitionStatus,
		expanded,
		limited: toast.limited || false,
		type: toast.type,
		swiping: isSwiping,
		swipeDirection: currentSwipeDirection
	};
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, rootRef],
		state,
		stateAttributesMapping: toastRootStateAttributesMapping,
		props: [defaultProps, elementProps]
	});
	return /*#__PURE__*/ jsx(ToastRootContext.Provider, {
		value: toastRoot,
		children: element
	});
});
ToastRoot.displayName = "ToastRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/utils/isRenderableNode.mjs
function isRenderableNode(node) {
	if (node == null || typeof node === "boolean" || node === "") return false;
	if (Array.isArray(node)) return node.some(isRenderableNode);
	return true;
}
function hasRenderableChildren(element) {
	return /*#__PURE__*/ React$1.isValidElement(element) && isRenderableNode(element.props.children);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/utils/useToastLabelPart.mjs
/**
* Shared implementation of `Toast.Title` and `Toast.Description`, which only differ by the rendered
* tag, the fallback content, and which id setter they register with.
*
* Mounts the evaluated label element only when it carries renderable content (so a `render` prop's
* own children count, while a childless styling-only `render` stays conditional), registering the
* generated id with the root while the part renders.
*/
function useToastLabelPart(componentProps, forwardedRef, tag) {
	const { render, className, style, id: idProp, children: childrenProp, ...elementProps } = componentProps;
	const { toast, setTitleId, setDescriptionId } = useToastRootContext();
	const isTitle = tag === "h2";
	const setId = isTitle ? setTitleId : setDescriptionId;
	const children = childrenProp ?? (isTitle ? toast.title : toast.description);
	const defaultId = useId$1(idProp);
	const id = resolveRenderedId(componentProps, defaultId) || void 0;
	const element = useRenderElement(tag, componentProps, {
		ref: forwardedRef,
		state: { type: toast.type },
		props: {
			...elementProps,
			id,
			children
		}
	});
	const shouldRender = hasRenderableChildren(element);
	useIsoLayoutEffect(() => {
		if (!shouldRender || id === void 0) return;
		setId(id);
		return () => {
			setId((currentId) => currentId === id ? void 0 : currentId);
		};
	}, [
		shouldRender,
		id,
		setId
	]);
	return shouldRender ? element : null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/description/ToastDescription.mjs
/**
* A description that describes the toast.
* Can be used as the default message for the toast when no title is provided.
* Renders a `<p>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastDescription = /*#__PURE__*/ React$1.forwardRef(function ToastDescription(componentProps, forwardedRef) {
	return useToastLabelPart(componentProps, forwardedRef, "p");
});
ToastDescription.displayName = "ToastDescription";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/positioner/ToastPositionerContext.mjs
const ToastPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
ToastPositionerContext.displayName = "ToastPositionerContext";
function useToastPositionerContext() {
	const context = React$1.useContext(ToastPositionerContext);
	if (context === void 0) throw new Error(formatErrorMessage(84, "ToastPositionerContext is missing. ToastPositioner parts must be placed within <Toast.Positioner>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/positioner/ToastPositioner.mjs
/**
* Positions the toast against the anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
*/
const ToastPositioner = /*#__PURE__*/ React$1.forwardRef(function ToastPositioner(componentProps, forwardedRef) {
	const { toast, ...props } = componentProps;
	const store = useToastProviderContext();
	const positionerProps = toast.positionerProps ?? EMPTY_OBJECT;
	const { render, className, anchor: anchorProp = positionerProps.anchor, positionMethod = positionerProps.positionMethod, side = positionerProps.side ?? "top", align = positionerProps.align ?? "center", sideOffset = positionerProps.sideOffset, alignOffset = positionerProps.alignOffset, collisionBoundary = positionerProps.collisionBoundary, collisionPadding = positionerProps.collisionPadding, arrowPadding = positionerProps.arrowPadding, sticky = positionerProps.sticky, disableAnchorTracking = positionerProps.disableAnchorTracking, collisionAvoidance = positionerProps.collisionAvoidance ?? POPUP_COLLISION_AVOIDANCE, style, ...elementProps } = props;
	const [positionerElement, setPositionerElement] = React$1.useState(null);
	const domIndex = store.useState("toastIndex", toast.id);
	const visibleIndex = store.useState("toastVisibleIndex", toast.id);
	const anchor = isElement(anchorProp) ? anchorProp : null;
	const floatingRootStore = useFloatingRootStore({
		open: true,
		onOpenChange: NOOP,
		elements: {
			positionerElement,
			anchor
		}
	});
	const positioning = useAnchorPositioning({
		anchor,
		positionMethod,
		interactionStore: floatingRootStore,
		mounted: true,
		side,
		sideOffset,
		align,
		alignOffset,
		collisionBoundary,
		collisionPadding,
		sticky,
		arrowPadding,
		disableAnchorTracking,
		keepMounted: true,
		collisionAvoidance
	});
	const state = {
		side: positioning.side,
		align: positioning.align,
		anchorHidden: positioning.anchorHidden
	};
	const element = usePositioner(componentProps, state, {
		styles: {
			...positioning.positionerStyles,
			[index]: toast.transitionStatus === "ending" ? domIndex : visibleIndex
		},
		transitionStatus: toast.transitionStatus,
		props: elementProps,
		refs: [forwardedRef, setPositionerElement]
	});
	return /*#__PURE__*/ jsx(ToastPositionerContext.Provider, {
		value: positioning,
		children: element
	});
});
ToastPositioner.displayName = "ToastPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/useToastManager.mjs
/**
* Returns the array of toasts and methods to manage them.
*/
function useToastManager() {
	const store = useToastProviderContext();
	const toasts = store.useState("toasts");
	return React$1.useMemo(() => ({
		toasts,
		add: store.addToast,
		close: store.closeToast,
		update: store.updateToast,
		promise: store.promiseToast
	}), [toasts, store]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toast/createToastManager.mjs
/**
* Creates a new toast manager.
*/
function createToastManager() {
	const listeners = /* @__PURE__ */ new Set();
	function emit(data) {
		listeners.forEach((listener) => listener(data));
	}
	return {
		" subscribe": function subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		add(options) {
			const id = options.id || generateId("toast");
			emit({
				action: "add",
				options: {
					...options,
					id,
					transitionStatus: "starting"
				}
			});
			return id;
		},
		close(id) {
			emit({
				action: "close",
				options: { id }
			});
		},
		update(id, updates) {
			emit({
				action: "update",
				options: {
					id,
					updates
				}
			});
		},
		promise(promiseValue, options) {
			let handledPromise = promiseValue;
			emit({
				action: "promise",
				options: {
					...options,
					promise: promiseValue,
					setPromise(promise) {
						handledPromise = promise;
					}
				}
			});
			return handledPromise;
		}
	};
}
//#endregion
export { ToastDescription as a, ToastRoot as c, useToastRootContext as d, ToastViewport as f, useToastProviderContext as h, useToastPositionerContext as i, ToastRootDataAttributes_exports as l, ToastProvider as m, useToastManager as n, useToastLabelPart as o, ToastViewportCssVars_exports as p, ToastPositioner as r, hasRenderableChildren as s, createToastManager as t, ToastRootCssVars_exports as u };
