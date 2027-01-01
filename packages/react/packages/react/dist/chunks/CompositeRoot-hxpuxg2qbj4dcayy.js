"use client";
import { f as useMergedRefs, n as useRenderElement, o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { H as getTarget, U as ownerDocument, V as contains, _ as isListIndexDisabled, f as getMaxListIndex, g as isIndexOutOfListBounds, h as isElementVisible, p as getMinListIndex, u as findNonDisabledListIndex, v as isElementDisabled, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { t as CompositeRootContext } from "./CompositeRootContext-olylki2uudb5vb7c.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { a as COMPOSITE_KEYS, f as isNativeInput, i as ARROW_UP, n as ARROW_LEFT, p as scrollIntoViewIfNeeded, r as ARROW_RIGHT, s as MODIFIER_KEYS, t as ARROW_DOWN } from "./composite-fj5at5ezpm9jwin6.js";
import { n as COMPOSITE_ROOT_ATTRIBUTE } from "./constants-cpziggjqhsbqb70g.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function useCompositeRoot(params) {
	const { loopFocus = true, orientation = "both", grid, onLoop, direction, highlightedIndex: externalHighlightedIndex, onHighlightedIndexChange: externalSetHighlightedIndex, rootRef: externalRef, enableHomeAndEndKeys, stopEventPropagation, disabledIndices, modifierKeys = EMPTY_ARRAY } = params;
	const [internalHighlightedIndex, internalSetHighlightedIndex] = React$1.useState(0);
	const rootRef = React$1.useRef(null);
	const mergedRef = useMergedRefs(rootRef, externalRef);
	const elementsRef = React$1.useRef([]);
	const hasSetDefaultIndexRef = React$1.useRef(false);
	const highlightedElementRef = React$1.useRef(null);
	const highlightedIndex = externalHighlightedIndex ?? internalHighlightedIndex;
	const onHighlightedIndexChange = useStableCallback((index, shouldScrollIntoView) => {
		highlightedElementRef.current = elementsRef.current[index] ?? null;
		(externalSetHighlightedIndex ?? internalSetHighlightedIndex)(index);
		if (shouldScrollIntoView) {
			const newActiveItem = elementsRef.current[index];
			scrollIntoViewIfNeeded(rootRef.current, newActiveItem, direction, orientation);
		}
	});
	const syncTabStop = useStableCallback(() => {
		const elements = elementsRef.current;
		if (elements[highlightedIndex]?.isConnected === false) return null;
		const focusedElement = activeElement(ownerDocument(rootRef.current));
		const activeItem = elements.find((compositeElement) => compositeElement === focusedElement) ?? elements.find((compositeElement) => compositeElement?.hasAttribute("data-composite-item-active")) ?? null;
		const activeIndex = activeItem ? elements.indexOf(activeItem) : -1;
		let nextIndex = activeIndex;
		if ((!activeItem || activeItem !== focusedElement) && isListIndexDisabled(elements, activeIndex === -1 ? highlightedIndex : activeIndex, disabledIndices)) {
			nextIndex = getFallbackIndex(elements, disabledIndices, -1);
			if (nextIndex === -1) nextIndex = isElementVisible(rootRef.current) ? activeIndex : getFallbackIndex(elements, disabledIndices, activeIndex, true);
		}
		if (nextIndex !== -1) onHighlightedIndexChange(nextIndex);
		return activeItem;
	});
	const onMapChange = useStableCallback((map) => {
		if (map.size === 0) return;
		const focusedElement = activeElement(ownerDocument(rootRef.current));
		if (hasSetDefaultIndexRef.current) {
			const elements = elementsRef.current;
			const nextIndex = elements.indexOf(highlightedElementRef.current);
			const focusedIndex = focusedElement ? elements.indexOf(focusedElement) : -1;
			if (nextIndex === -1 && focusedIndex !== -1) onHighlightedIndexChange(focusedIndex);
			else if (nextIndex === -1) {
				const replacement = elements[highlightedIndex];
				if (!replacement || isListIndexDisabled(elements, highlightedIndex, disabledIndices)) onHighlightedIndexChange(getFallbackIndex(elements, disabledIndices));
				else highlightedElementRef.current = replacement;
			} else if (nextIndex !== highlightedIndex) onHighlightedIndexChange(nextIndex);
			return;
		}
		hasSetDefaultIndexRef.current = true;
		scrollIntoViewIfNeeded(rootRef.current, syncTabStop(), direction, orientation);
	});
	useIsoLayoutEffect(() => {
		if (disabledIndices == null || externalHighlightedIndex != null || !hasSetDefaultIndexRef.current) return;
		const elements = elementsRef.current;
		if (isListIndexDisabled(elements, highlightedIndex, disabledIndices)) {
			const firstEnabledIndex = findNonDisabledListIndex(elements, { disabledIndices });
			if (!isIndexOutOfListBounds(elements, firstEnabledIndex)) onHighlightedIndexChange(firstEnabledIndex);
		}
	}, [
		disabledIndices,
		externalHighlightedIndex,
		highlightedIndex,
		elementsRef,
		onHighlightedIndexChange
	]);
	const wrappedOnLoop = useStableCallback((event, prevIndex, nextIndex) => {
		if (!onLoop) return nextIndex;
		return onLoop(event, prevIndex, nextIndex, elementsRef);
	});
	const onKeyDown = useStableCallback((event) => {
		const isHomeOrEnd = event.key === "Home" || event.key === "End";
		if (!COMPOSITE_KEYS.has(event.key) || !enableHomeAndEndKeys && isHomeOrEnd) return;
		if (isModifierKeySet(event, modifierKeys)) return;
		if (!rootRef.current) return;
		const isRtl = direction === "rtl";
		const horizontalForwardKey = isRtl ? ARROW_LEFT : ARROW_RIGHT;
		const horizontalBackwardKey = isRtl ? ARROW_RIGHT : ARROW_LEFT;
		const forwardKey = orientation === "vertical" ? ARROW_DOWN : horizontalForwardKey;
		const backwardKey = orientation === "vertical" ? ARROW_UP : horizontalBackwardKey;
		const target = getTarget(event.nativeEvent);
		if (target != null && isNativeInput(target) && !isElementDisabled(target)) {
			const selectionStart = target.selectionStart;
			const selectionEnd = target.selectionEnd;
			const textContent = target.value;
			if (selectionStart == null || event.shiftKey || selectionStart !== selectionEnd) return;
			if (event.key !== backwardKey && selectionStart < textContent.length) return;
			if (event.key !== forwardKey && selectionStart > 0) return;
		}
		let nextIndex = highlightedIndex;
		const minIndex = getMinListIndex(elementsRef, disabledIndices);
		const maxIndex = getMaxListIndex(elementsRef, disabledIndices);
		if (grid) nextIndex = grid({
			disabledIndices,
			elementsRef,
			event,
			highlightedIndex,
			loopFocus,
			maxIndex,
			minIndex,
			onLoop: wrappedOnLoop,
			orientation,
			rtl: isRtl
		});
		const isForwardKey = orientation !== "vertical" && event.key === horizontalForwardKey || orientation !== "horizontal" && event.key === "ArrowDown";
		const isBackwardKey = orientation !== "vertical" && event.key === horizontalBackwardKey || orientation !== "horizontal" && event.key === "ArrowUp";
		if (enableHomeAndEndKeys) {
			if (event.key === "Home") nextIndex = minIndex;
			else if (event.key === "End") nextIndex = maxIndex;
		}
		if (nextIndex === highlightedIndex && (isForwardKey || isBackwardKey)) {
			if (loopFocus && nextIndex === (isForwardKey ? maxIndex : minIndex)) {
				nextIndex = isForwardKey ? minIndex : maxIndex;
				if (onLoop) nextIndex = onLoop(event, highlightedIndex, nextIndex, elementsRef);
			} else nextIndex = findNonDisabledListIndex(elementsRef.current, {
				startingIndex: nextIndex,
				decrement: isBackwardKey,
				disabledIndices
			});
		}
		if (nextIndex !== highlightedIndex && !isIndexOutOfListBounds(elementsRef.current, nextIndex)) {
			if (stopEventPropagation) event.stopPropagation();
			if (grid || isHomeOrEnd || isForwardKey || isBackwardKey) event.preventDefault();
			onHighlightedIndexChange(nextIndex, true);
			queueMicrotask(() => {
				elementsRef.current[nextIndex]?.focus();
			});
		}
	});
	function isFromOutsideRoot(event) {
		return !contains(rootRef.current, event.target);
	}
	return {
		props: {
			[COMPOSITE_ROOT_ATTRIBUTE]: "",
			ref: mergedRef,
			onFocus(event) {
				if (isFromOutsideRoot(event)) return;
				const target = getTarget(event.nativeEvent);
				const focusedIndex = elementsRef.current.indexOf(target);
				if (focusedIndex !== -1) onHighlightedIndexChange(focusedIndex);
				if (target == null || !isNativeInput(target)) return;
				target.setSelectionRange(0, target.value.length);
			},
			onKeyDown(event) {
				if (isFromOutsideRoot(event)) return;
				onKeyDown(event);
			}
		},
		highlightedIndex,
		onHighlightedIndexChange,
		elementsRef,
		onMapChange,
		relayKeyboardEvent: onKeyDown,
		syncTabStop
	};
}
function getFallbackIndex(elements, disabledIndices, defaultIndex = 0, ignoreAncestorVisibility = false) {
	let fallbackIndex = -1;
	for (let index = 0; index < elements.length; index += 1) {
		const element = elements[index];
		if (!element || isListIndexDisabled(elements, index, disabledIndices, ignoreAncestorVisibility)) continue;
		if (element.hasAttribute("data-composite-item-active")) return index;
		if (fallbackIndex === -1) fallbackIndex = index;
	}
	return fallbackIndex === -1 ? defaultIndex : fallbackIndex;
}
function isModifierKeySet(event, ignoredModifierKeys) {
	for (const key of MODIFIER_KEYS) {
		if (ignoredModifierKeys.includes(key)) continue;
		if (event.getModifierState(key)) return true;
	}
	return false;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function CompositeRoot(componentProps) {
	const { render, className, style, refs = EMPTY_ARRAY, props = EMPTY_ARRAY, state, stateAttributesMapping, highlightedIndex: highlightedIndexProp, onHighlightedIndexChange: onHighlightedIndexChangeProp, orientation, grid, loopFocus, onLoop, enableHomeAndEndKeys, onMapChange: onMapChangeProp, stopEventPropagation = true, rootRef, disabledIndices, modifierKeys, highlightItemOnHover = false, tag = "div", ...elementProps } = componentProps;
	const { props: defaultProps, highlightedIndex, onHighlightedIndexChange, elementsRef, onMapChange: onMapChangeUnwrapped, relayKeyboardEvent, syncTabStop } = useCompositeRoot({
		grid,
		loopFocus,
		onLoop,
		orientation,
		highlightedIndex: highlightedIndexProp,
		onHighlightedIndexChange: onHighlightedIndexChangeProp,
		rootRef,
		stopEventPropagation,
		enableHomeAndEndKeys,
		direction: useDirection(),
		disabledIndices,
		modifierKeys
	});
	const element = useRenderElement(tag, componentProps, {
		state,
		ref: refs,
		props: [
			defaultProps,
			...props,
			elementProps
		],
		stateAttributesMapping
	});
	const contextValue = React$1.useMemo(() => ({
		highlightedIndex,
		onHighlightedIndexChange,
		highlightItemOnHover,
		relayKeyboardEvent,
		syncTabStop
	}), [
		highlightedIndex,
		onHighlightedIndexChange,
		highlightItemOnHover,
		relayKeyboardEvent,
		syncTabStop
	]);
	return /*#__PURE__*/ jsx(CompositeRootContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ jsx(CompositeList, {
			elementsRef,
			onMapChange: (newMap) => {
				onMapChangeProp?.(newMap);
				onMapChangeUnwrapped(newMap);
			},
			children: element
		})
	});
}
//#endregion
export { CompositeRoot as t };
