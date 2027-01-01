"use client";
import { o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { V as contains, _ as isListIndexDisabled, h as isElementVisible, j as stopEvent } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/useTypeahead.mjs
/**
* Matches items as the user types. Keys typed in quick succession build one search, which
* starts from the item after the active one and resets after a pause. Typing the same letter
* again cycles through the items that start with it.
*/
function useTypeahead(props) {
	const { getLabel, getCount, elementsRef, getActiveIndex, onMatch: onMatchProp, disabledIndices, onTyping: onTypingProp, resetMs = 750, selectedIndex = null, stopTypingKeys = false } = props;
	const onTyping = useStableCallback(onTypingProp);
	const timeout = useTimeout();
	const stringRef = React$1.useRef("");
	const prevIndexRef = React$1.useRef(-1);
	const matchIndexRef = React$1.useRef(null);
	const isTyping = useStableCallback(() => stringRef.current !== "");
	return {
		onKeyDown: useStableCallback((event) => {
			function getElement(index) {
				return elementsRef?.current[index];
			}
			function isItemAvailable(index) {
				const element = getElement(index);
				if (element && !isElementVisible(element) || element?.matches(":disabled")) return false;
				return disabledIndices == null || !isListIndexDisabled(EMPTY_ARRAY, index, disabledIndices);
			}
			function getMatchingIndex(string, startIndex = 0) {
				const count = getCount();
				if (count === 0) return -1;
				const normalizedStartIndex = (startIndex % count + count) % count;
				const lowerString = string.toLowerCase();
				for (let offset = 0; offset < count; offset += 1) {
					const index = (normalizedStartIndex + offset) % count;
					if (!getLabel(index)?.toLowerCase().startsWith(lowerString) || !isItemAvailable(index)) continue;
					return index;
				}
				return -1;
			}
			if (stringRef.current.length > 0 && event.key === " ") {
				stopEvent(event);
				onTyping?.(true);
			}
			if (stringRef.current.length > 0 && stringRef.current[0] !== " ") {
				if (getMatchingIndex(stringRef.current) === -1 && event.key !== " ") onTyping?.(false);
			}
			if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
			if (stopTypingKeys && event.key !== " ") {
				stopEvent(event);
				onTyping?.(true);
			}
			const isNewSession = stringRef.current === "";
			if (isNewSession) prevIndexRef.current = selectedIndex ?? getActiveIndex() ?? -1;
			if (stringRef.current === event.key && getMatchingIndex(event.key + event.key) === -1) {
				stringRef.current = "";
				prevIndexRef.current = matchIndexRef.current;
			}
			stringRef.current += event.key;
			timeout.start(resetMs, () => {
				stringRef.current = "";
				prevIndexRef.current = matchIndexRef.current;
				onTyping?.(false);
			});
			const startIndex = ((isNewSession ? selectedIndex ?? getActiveIndex() ?? -1 : prevIndexRef.current) ?? 0) + 1;
			const index = getMatchingIndex(stringRef.current, startIndex);
			if (index !== -1) {
				onMatchProp?.(index, event);
				matchIndexRef.current = index;
			} else if (event.key !== " ") {
				stringRef.current = "";
				onTyping?.(false);
			}
		}),
		isTyping,
		endSession: useStableCallback(() => {
			timeout.clear();
			stringRef.current = "";
			prevIndexRef.current = matchIndexRef.current;
			onTyping?.(false);
		}),
		reset: useStableCallback(() => {
			timeout.clear();
			matchIndexRef.current = null;
			if (stringRef.current !== "") {
				stringRef.current = "";
				onTyping?.(false);
			}
		})
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/usePopupTypeahead.mjs
/**
* Typeahead for a popup and its trigger. While the popup is open, typing keys don't reach other
* handlers. The typing session continues while focus moves between the trigger and the popup, and
* resets when the popup opens or closes.
* @see https://floating-ui.com/docs/useTypeahead
*/
function usePopupTypeahead(store, props) {
	const { listRef, activeIndex, enabled = true, selectedIndex = null, ...typeaheadProps } = props;
	const open = store.useState("open");
	const { onKeyDown, endSession, reset } = useTypeahead({
		...typeaheadProps,
		selectedIndex,
		getActiveIndex: () => activeIndex,
		getLabel: (index) => listRef.current[index],
		getCount: () => listRef.current.length,
		stopTypingKeys: open
	});
	const onBlur = useStableCallback((event) => {
		const next = event.relatedTarget;
		const currentDomReferenceElement = store.select("anchorElement");
		const currentFloatingElement = store.select("positionerElement");
		if (contains(currentDomReferenceElement, next) || contains(currentFloatingElement, next)) return;
		endSession();
	});
	useIsoLayoutEffect(() => {
		if (!open && selectedIndex !== null) return;
		reset();
	}, [
		open,
		selectedIndex,
		reset
	]);
	const sharedProps = React$1.useMemo(() => ({
		onKeyDown,
		onBlur
	}), [onKeyDown, onBlur]);
	return React$1.useMemo(() => enabled ? {
		reference: sharedProps,
		floating: sharedProps
	} : {}, [enabled, sharedProps]);
}
//#endregion
export { usePopupTypeahead as t };
