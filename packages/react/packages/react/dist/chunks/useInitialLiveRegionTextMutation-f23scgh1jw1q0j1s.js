"use client";
import { L as ios } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { o as stringifyAsLabel } from "./resolveValueLabel-c76083bwrdb2vrsa.js";
import { t as stringifyLocale } from "./stringifyLocale-pfq6fk82ou38z2hq.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/filter.mjs
const filterCache = /* @__PURE__ */ new Map();
function getFilter(options = {}) {
	const { locale, ...restOptions } = options;
	const collatorOptions = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: true,
		...restOptions
	};
	const cacheKey = `${stringifyLocale(locale)}|${JSON.stringify(collatorOptions)}`;
	const cachedFilter = filterCache.get(cacheKey);
	if (cachedFilter) return cachedFilter;
	const collator = new Intl.Collator(locale, collatorOptions);
	const filter = {
		contains(item, query, itemToString) {
			if (!query) return true;
			const itemString = stringifyAsLabel(item, itemToString);
			for (let i = 0; i <= itemString.length - query.length; i += 1) if (collator.compare(itemString.slice(i, i + query.length), query) === 0) return true;
			return false;
		},
		startsWith(item, query, itemToString) {
			if (!query) return true;
			const itemString = stringifyAsLabel(item, itemToString);
			return collator.compare(itemString.slice(0, query.length), query) === 0;
		},
		endsWith(item, query, itemToString) {
			if (!query) return true;
			const itemString = stringifyAsLabel(item, itemToString);
			const queryLength = query.length;
			return itemString.length >= queryLength && collator.compare(itemString.slice(itemString.length - queryLength), query) === 0;
		}
	};
	filterCache.set(cacheKey, filter);
	return filter;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/useInitialLiveRegionTextMutation.mjs
const LIVE_REGION_MARKER = "⁠";
function findLastTextNode(root) {
	const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	let lastTextNode = null;
	while (walker.nextNode()) {
		const textNode = walker.currentNode;
		if (textNode.nodeValue !== "") lastTextNode = textNode;
	}
	return lastTextNode;
}
/**
* @param present Whether the live region element is currently rendered. Lets a conditionally
* rendered region re-run the marker each time its element (re)appears with text.
*/
function useInitialLiveRegionTextMutation(present = true) {
	const timeout = useTimeout();
	const rootRef = React$1.useRef(null);
	React$1.useEffect(() => {
		if (!present || ios) return;
		const root = rootRef.current;
		if (root == null) return;
		const textNode = findLastTextNode(root);
		if (textNode == null) return;
		const originalValue = textNode.data;
		const markedValue = `${originalValue}${LIVE_REGION_MARKER}`;
		textNode.nodeValue = markedValue;
		timeout.start(200, () => {
			if (textNode.nodeValue === markedValue) textNode.nodeValue = originalValue;
		});
		return () => {
			timeout.clear();
			if (textNode.nodeValue === markedValue) textNode.nodeValue = originalValue;
		};
	}, [
		present,
		rootRef,
		timeout
	]);
	return rootRef;
}
//#endregion
export { getFilter as n, useInitialLiveRegionTextMutation as t };
