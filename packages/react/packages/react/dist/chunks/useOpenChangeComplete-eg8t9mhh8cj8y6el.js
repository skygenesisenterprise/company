"use client";
import { c as NOOP } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { r as startingStyle } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { n as useAnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { n as isFiniteAnimation } from "./getFiniteAnimations-k3pttciilodz3tar.js";
import * as React$1 from "react";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/resolveRef.mjs
/**
* If the provided argument is a ref object, returns its `current` value.
* Otherwise, returns the argument itself.
*/
function resolveRef(maybeRef) {
	if (maybeRef == null) return maybeRef;
	return "current" in maybeRef ? maybeRef.current : maybeRef;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/createFlushBeforePaint.mjs
/**
* Creates a queue that runs callbacks in a synchronous flush before the browser paints, so that
* the browser doesn't paint an intermediate frame: https://github.com/mui/base-ui/issues/979
* Callbacks that become ready within the same microtask checkpoint are batched into a single
* commit: https://github.com/mui/base-ui/issues/5481
* A callback runs before the React updates of earlier callbacks in its batch commit, so callers
* that read DOM or state another caller can change need their own queue.
*/
function createFlushBeforePaint() {
	let pendingCallbacks = null;
	return function flushBeforePaint(fn) {
		if (!pendingCallbacks) {
			const callbacks = [];
			pendingCallbacks = callbacks;
			queueMicrotask(() => {
				pendingCallbacks = null;
				ReactDOM.flushSync(() => {
					for (const callback of callbacks) callback();
				});
			});
		}
		pendingCallbacks.push(fn);
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
/**
* Returns a function that queues items and flushes them together in a microtask.
*/
function createMicrotaskQueue(flush) {
	let pending = [];
	return (item) => {
		if (!pending.length) queueMicrotask(() => {
			const items = pending;
			pending = [];
			flush(items);
		});
		pending.push(item);
	};
}
/**
* Passes each element's animations to its callback in a microtask.
* In Blink, `element.getAnimations()` returns early for an element without animations, but
* otherwise sorts every animation in the tree. Once an element with animations is found, the
* remaining elements of its tree are served by a single `getAnimations()` call on the tree's root.
* A root scan for a single remaining element cannot save a sort, so it is skipped.
*/
const getAnimationsBatched = createMicrotaskQueue((lookups) => {
	const animationsByElement = /* @__PURE__ */ new Map();
	for (const [element] of lookups) animationsByElement.set(element, void 0);
	let remaining = animationsByElement.size;
	let animatedRoot;
	let animationsByTarget;
	for (const [element, callback] of lookups) {
		let animations = animationsByElement.get(element);
		if (!animations) {
			remaining -= 1;
			const root = element.getRootNode();
			if (root === animatedRoot && !animationsByTarget) {
				animationsByTarget = /* @__PURE__ */ new Map();
				for (const animation of root.getAnimations()) {
					const effect = animation.effect;
					if (!effect.pseudoElement) animationsByTarget.set(effect.target, [...animationsByTarget.get(effect.target) ?? [], animation]);
				}
			}
			animations = root === animatedRoot ? animationsByTarget.get(element) ?? [] : element.getAnimations();
			if (remaining > 1 && animations.length && element.isConnected && root.getAnimations) animatedRoot ??= root;
			animationsByElement.set(element, animations);
		}
		callback(animations);
	}
});
const flushBeforePaint = createFlushBeforePaint();
/**
* Executes a function once all animations have finished on the provided element.
* If an animation is canceled, waits for any replacement animations before executing.
* @param elementOrRef - The element to watch for animations.
* @param waitForStartingStyleRemoved - Whether to wait for [data-starting-style] to be removed before checking for animations.
* @param batch - Whether completions ready in the same microtask may be coalesced into a single
* commit. A batched callback runs before earlier callbacks' React updates have committed, so only
* opt in when the callback doesn't read state that another completion can change.
* @returns A function that takes a callback to execute once all animations have finished, and an optional AbortSignal to abort the callback
*/
function useAnimationsFinished(elementOrRef, waitForStartingStyleRemoved, batch) {
	const frame = useAnimationFrame();
	return useStableCallback((fnToExecute, signal) => {
		frame.cancel();
		const element = resolveRef(elementOrRef);
		if (element == null) return;
		const resolvedElement = element;
		const done = () => {
			if (!batch) {
				ReactDOM.flushSync(fnToExecute);
				return;
			}
			flushBeforePaint(() => {
				if (!signal?.aborted) fnToExecute();
			});
		};
		if (typeof resolvedElement.getAnimations !== "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			fnToExecute();
			return;
		}
		function exec() {
			getAnimationsBatched([resolvedElement, waitForAnimations]);
		}
		function waitForAnimations(animations) {
			Promise.all(animations.filter(isFiniteAnimation).map((animation) => animation.finished.then(NOOP))).then(() => {
				if (!signal?.aborted) done();
			}, () => {
				if (!signal?.aborted) exec();
			});
		}
		if (waitForStartingStyleRemoved) {
			const startingStyleAttribute = startingStyle;
			if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
				frame.request(exec);
				return;
			}
			const attributeObserver = new MutationObserver(() => {
				if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
					attributeObserver.disconnect();
					exec();
				}
			});
			attributeObserver.observe(resolvedElement, {
				attributes: true,
				attributeFilter: [startingStyleAttribute]
			});
			signal?.addEventListener("abort", () => attributeObserver.disconnect(), { once: true });
			return;
		}
		frame.request(exec);
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
/**
* Calls the provided function when the CSS open/close animation or transition completes.
*/
function useOpenChangeComplete(parameters) {
	const { enabled = true, open, ref, batch, restartKey, onComplete: onCompleteParam } = parameters;
	const onComplete = useStableCallback(onCompleteParam);
	const runOnceAnimationsFinish = useAnimationsFinished(ref, open, batch);
	React$1.useEffect(() => {
		if (!enabled) return;
		const abortController = new AbortController();
		runOnceAnimationsFinish(onComplete, abortController.signal);
		return () => {
			abortController.abort();
		};
	}, [
		enabled,
		open,
		onComplete,
		runOnceAnimationsFinish,
		restartKey
	]);
}
//#endregion
export { resolveRef as i, useAnimationsFinished as n, createFlushBeforePaint as r, useOpenChangeComplete as t };
