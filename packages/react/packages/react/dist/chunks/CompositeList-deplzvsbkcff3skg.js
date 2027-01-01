"use client";
import { o as EMPTY_ARRAY, p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useForcedRerendering } from "./useForcedRerendering-i5f6vdg8tc4lb3eh.js";
import { t as CompositeListContext } from "./CompositeListContext-bnsqlr7q2j2rf74e.js";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/list/CompositeListModel.mjs
/** The items of one composite list, kept ordered by index in `elementsRef` and `labelsRef`. */
var CompositeListModel = class {
	/** Starts dirty so the mount commit flushes the registrations collected while mounting. */
	dirty = true;
	#contextValue = null;
	#registrations = null;
	/** Allocated by the first subscription. */
	#listeners = null;
	/** The last flushed snapshot, or `null` before the first flush. */
	#items = null;
	/** The render-order index reserved for the next item that guesses. */
	#nextIndex = 0;
	#observer = null;
	/** The automatically indexed nodes, in order, that `#observer` watches for reorders. */
	#observedNodes = EMPTY_ARRAY;
	constructor(params) {
		this.elementsRef = params.elementsRef;
		this.labelsRef = params.labelsRef;
		this.onMapChange = params.onMapChange;
		this.requestFlush = params.requestFlush;
	}
	/** The value items register through. Created on first access, as many lists never hold one. */
	get context() {
		this.#contextValue ??= {
			register: (node, registration) => {
				this.#registrations ??= /* @__PURE__ */ new Map();
				const shadowed = this.#registrations.get(node);
				this.#registrations.set(node, shadowed && shadowed.setIndex !== registration.setIndex ? shareIndex(shadowed, registration) : registration);
				this.#markDirty();
			},
			unregister: (node) => {
				if (this.#registrations?.delete(node)) this.#markDirty();
			},
			subscribeMapChange: (fn) => {
				this.#listeners ??= /* @__PURE__ */ new Set();
				const listeners = this.#listeners;
				listeners.add(fn);
				return () => {
					listeners.delete(fn);
				};
			},
			guessIndex: () => {
				const index = this.#nextIndex;
				this.#nextIndex += 1;
				return index;
			}
		};
		return this.#contextValue;
	}
	/** Moves the items to new refs on the next flush, emptying the previous ones. */
	setRefs(elementsRef, labelsRef) {
		if (this.elementsRef === elementsRef && this.labelsRef === labelsRef) return;
		this.#clearRefs();
		this.elementsRef = elementsRef;
		this.labelsRef = labelsRef;
		elementsRef.current.length = 0;
		if (labelsRef) labelsRef.current.length = 0;
		this.dirty = true;
	}
	/** Resolves pending registrations. Call it from the owner's layout effect. */
	flush() {
		this.dirty = false;
		if (!this.#registrations?.size) {
			this.#flushEmpty();
			return;
		}
		const previousItems = this.#items;
		const [items, automaticNodes] = getCompositeListSnapshot(this.#registrations);
		this.#items = items;
		this.#syncRefs(items);
		if (!isSameNodeOrder(this.#observedNodes, automaticNodes)) this.#observe(automaticNodes);
		if (previousItems && publishesSameMap(previousItems, items)) return;
		items.forEach((item) => {
			if (receivesIndex(item.registration)) item.registration.setIndex(item.index);
		});
		this.#publish(items);
	}
	/**
	* Disconnects the observer and empties the refs. The registrations are kept and the list marked
	* dirty: React 18 Strict Mode replays effects without replaying callback refs, so a replayed
	* mount rebuilds the refs and observation from them. The snapshot is dropped so the replayed
	* flush publishes the map again to owners that emptied what they derived from it.
	*/
	dispose() {
		this.#disconnectObserver();
		this.#clearRefs();
		this.#items = null;
		this.dirty = true;
	}
	#flushEmpty() {
		this.#nextIndex = 0;
		if (this.#items?.length === 0) return;
		this.#items = EMPTY_ARRAY;
		this.#disconnectObserver();
		this.elementsRef.current.length = 0;
		if (this.labelsRef) this.labelsRef.current.length = 0;
		this.#publish(EMPTY_ARRAY);
	}
	#publish(items) {
		if (!this.#listeners?.size && !this.onMapChange) return;
		const map = createMetadataMap(items);
		this.#listeners?.forEach((listener) => listener(map));
		this.onMapChange?.(map);
	}
	#markDirty() {
		if (this.dirty) return;
		this.dirty = true;
		this.requestFlush();
	}
	#syncRefs(items) {
		const elements = this.elementsRef.current;
		const labels = this.labelsRef?.current;
		elements.length = 0;
		if (labels) labels.length = 0;
		items.forEach((item) => {
			elements[item.index] = item.element;
			if (labels) labels[item.index] = getLabel(item);
		});
		this.#nextIndex = elements.length;
	}
	#clearRefs() {
		this.elementsRef.current = [];
		if (this.labelsRef) this.labelsRef.current = [];
	}
	#observe(sortedNodes) {
		this.#disconnectObserver();
		this.#observedNodes = sortedNodes;
		if (typeof MutationObserver !== "function" || sortedNodes.length < 2) return;
		const observer = new MutationObserver((entries) => {
			if (hasMovedNode(entries) && !isInDocumentOrder(sortedNodes)) {
				this.#disconnectObserver();
				this.#markDirty();
			}
		});
		this.#observer = observer;
		const roots = /* @__PURE__ */ new Set();
		for (let i = 1; i < sortedNodes.length; i += 1) {
			const root = getCommonAncestor(sortedNodes[i - 1], sortedNodes[i]);
			if (root) roots.add(root);
		}
		roots.forEach((root) => observer.observe(root, { childList: true }));
	}
	#disconnectObserver() {
		this.#observer?.disconnect();
		this.#observer = null;
		this.#observedNodes = EMPTY_ARRAY;
	}
};
const sharedRegistrations = /* @__PURE__ */ new WeakSet();
function shareIndex(shadowed, registration) {
	const shared = {
		...registration,
		setIndex(index) {
			if (receivesIndex(shadowed)) shadowed.setIndex(index);
			if (registration.index === null) registration.setIndex(index);
		}
	};
	sharedRegistrations.add(shared);
	return shared;
}
function receivesIndex(registration) {
	return registration.index === null || sharedRegistrations.has(registration);
}
function getLabel(item) {
	const { label, textRef } = item.registration;
	if (label !== void 0) return label;
	return textRef?.current?.textContent ?? item.element.textContent;
}
function publishesSameMap(previousItems, items) {
	return previousItems.length === items.length && items.every((item, index) => {
		const previousItem = previousItems[index];
		return item.index === previousItem.index && item.element === previousItem.element && item.registration.index === previousItem.registration.index && item.registration.metadata === previousItem.registration.metadata;
	});
}
function createMetadataMap(items) {
	const map = /* @__PURE__ */ new Map();
	items.forEach((item) => {
		map.set(item.element, {
			...item.registration.metadata,
			index: item.index
		});
	});
	return map;
}
function getCompositeListSnapshot(registrations) {
	const items = [];
	const automaticItems = [];
	registrations.forEach((registration, node) => {
		if (!node.isConnected) return;
		const index = registration.index;
		const item = {
			index: index ?? -1,
			element: node,
			registration
		};
		if (index === null) automaticItems.push(item);
		else if (index >= 0) items.push(item);
	});
	automaticItems.sort((a, b) => sortByDocumentPosition(a.element, b.element));
	const automaticNodes = automaticItems.map((item) => item.element);
	if (items.length === 0) {
		automaticItems.forEach((item, index) => {
			item.index = index;
		});
		return [automaticItems, automaticNodes];
	}
	const reservedIndices = new Set(items.map((item) => item.index));
	let nextAutomaticIndex = 0;
	automaticItems.forEach((item) => {
		while (reservedIndices.has(nextAutomaticIndex)) nextAutomaticIndex += 1;
		item.index = nextAutomaticIndex;
		items.push(item);
		nextAutomaticIndex += 1;
	});
	items.sort((a, b) => a.index - b.index);
	return [items, automaticNodes];
}
function isSameNodeOrder(a, b) {
	return a.length === b.length && a.every((node, index) => node === b[index]);
}
function isInDocumentOrder(sortedNodes) {
	let previousConnectedNode = null;
	for (const node of sortedNodes) {
		if (!node.isConnected) continue;
		if (previousConnectedNode && sortByDocumentPosition(previousConnectedNode, node) > 0) return false;
		previousConnectedNode = node;
	}
	return true;
}
function getCommonAncestor(firstNode, lastNode) {
	let ancestor = firstNode.parentElement;
	while (ancestor && !ancestor.contains(lastNode)) ancestor = ancestor.parentElement;
	return ancestor;
}
function hasMovedNode(entries) {
	for (const entry of entries) for (let i = 0; i < entry.removedNodes.length; i += 1) if (entry.removedNodes[i].isConnected) return true;
	return false;
}
function sortByDocumentPosition(a, b) {
	if (a.nextElementSibling === b) return -1;
	if (b.nextElementSibling === a) return 1;
	return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
/**
* Tracks the items registered through the returned context and keeps `elementsRef` and
* `labelsRef` ordered by index. Render the value with `CompositeListContext.Provider`.
*/
function useCompositeList(params) {
	const { elementsRef, labelsRef, onMapChange } = params;
	const requestFlush = useForcedRerendering();
	const list = useRefWithInit(() => new CompositeListModel({
		elementsRef,
		labelsRef,
		requestFlush
	})).current;
	useIsoLayoutEffect(() => {
		list.onMapChange = onMapChange;
		list.setRefs(elementsRef, labelsRef);
		if (list.dirty) list.flush();
	});
	useIsoLayoutEffect(() => () => list.dispose(), [list]);
	return list.context;
}
/**
* Provides context for a list of items in a composite component.
*/
function CompositeList(props) {
	const context = useCompositeList(props);
	return /*#__PURE__*/ jsx(CompositeListContext.Provider, {
		value: context,
		children: props.children
	});
}
//#endregion
export { CompositeList as t };
