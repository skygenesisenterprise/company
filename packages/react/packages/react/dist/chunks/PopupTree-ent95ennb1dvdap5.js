"use client";
import { p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { V as contains } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as endingStyle$1, r as startingStyle$1, t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { f as popupOpen, p as pressed } from "./element-frweub583y6y33kh.js";
import { t as useId$1 } from "./useId-oqsxe8jrj562gzaa.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/createAttribute.mjs
function createAttribute(name) {
	return `data-base-ui-${name}`;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/CommonPopupDataAttributes.mjs
/**
* Present when the popup is open.
*/
const open = "data-open";
/**
* Present when the popup is closed.
*/
const closed = "data-closed";
/**
* Present when the popup begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the popup is animating out.
*/
const endingStyle = endingStyle$1;
/**
* Present when the anchor is hidden.
*/
const anchorHidden = "data-anchor-hidden";
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type { 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side = "data-side";
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align = "data-align";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/popupStateMapping.mjs
const TRIGGER_HOOK = { [popupOpen]: "" };
const PRESSABLE_TRIGGER_HOOK = {
	[popupOpen]: "",
	[pressed]: ""
};
const POPUP_OPEN_HOOK = { [open]: "" };
const POPUP_CLOSED_HOOK = { [closed]: "" };
const ANCHOR_HIDDEN_HOOK = { [anchorHidden]: "" };
const triggerOpenStateMapping = { open(value) {
	if (value) return TRIGGER_HOOK;
	return null;
} };
const pressableTriggerOpenStateMapping = { open(value) {
	if (value) return PRESSABLE_TRIGGER_HOOK;
	return null;
} };
const popupStateMapping = {
	open(value) {
		if (value) return POPUP_OPEN_HOOK;
		return POPUP_CLOSED_HOOK;
	},
	anchorHidden(value) {
		if (value) return ANCHOR_HIDDEN_HOOK;
		return null;
	}
};
const popupTransitionStateMapping = {
	...popupStateMapping,
	...transitionStatusMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/createEventEmitter.mjs
/**
* An event emitter whose events and payloads are listed in `EventMap`.
*/
function createEventEmitter() {
	const map = /* @__PURE__ */ new Map();
	return {
		emit(event, data) {
			map.get(event)?.forEach((listener) => listener(data));
		},
		on(event, listener) {
			if (!map.has(event)) map.set(event, /* @__PURE__ */ new Set());
			map.get(event).add(listener);
		},
		off(event, listener) {
			map.get(event)?.delete(listener);
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/tree/PopupTreeRegistry.mjs
/**
* The events shared by the popups of one popup tree.
*/
/**
* What a popup tree member shares with the other members about its interactions.
*/
/**
* What a popup tree member publishes about itself for the other members: whether it is open, its
* elements, and the interaction fields the other members read. The node holds the member's
* positioning context, written in a layout effect after the member renders, so a node the member
* no longer updates keeps the last `open` and `elements`. The interaction fields are read from the
* member's interaction store, which its interaction hooks update in place.
*/
/**
* Keeps the nodes of one popup tree, answers queries about them, and carries the tree's events.
* `PopupTree` provides it to the popups rendered inside it.
*/
var PopupTreeRegistry = class {
	/**
	* Every node registered in the tree, including members whose parent is in another family's tree.
	* Only `addNode` and `removeNode` change it.
	*/
	nodes = [];
	events = createEventEmitter();
	addNode(node) {
		this.nodes.push(node);
	}
	removeNode(node) {
		const index = this.nodes.indexOf(node);
		if (index !== -1) this.nodes.splice(index, 1);
	}
	/**
	* Returns the node with the given id.
	*/
	getNode(id) {
		return this.nodes.find((node) => node.id === id);
	}
	/**
	* Returns the descendants of a node, in tree order. With `onlyOpen`, closed descendants are left
	* out, but their own descendants are still searched.
	*/
	descendants(id, onlyOpen = true) {
		return this.nodes.filter((node) => node.parentId === id).flatMap((child) => [...!onlyOpen || child.context?.open ? [child] : [], ...this.descendants(child.id, onlyOpen)]);
	}
	/**
	* Returns the ancestors of a node, nearest first.
	*/
	ancestors(id) {
		const allAncestors = [];
		let node = this.getNode(this.getNode(id)?.parentId);
		while (node) {
			allAncestors.push(node);
			node = this.getNode(node.parentId);
		}
		return allAncestors;
	}
	/**
	* Whether an open descendant of a node keeps the dismissal its `bubbleKey` names from bubbling up
	* to it.
	*/
	hasBlockingChild(id, bubbleKey) {
		return this.descendants(id).some((child) => !child.context.rootStore.context[bubbleKey]);
	}
	/**
	* Whether the popup of a descendant of a node contains the target.
	* @param includeClosed Whether closed descendants count too. Only open ones do by default.
	* @param includeTriggers Whether a descendant's trigger counts as well as its popup.
	*/
	descendantContains(id, target, includeClosed = false, includeTriggers = false) {
		return this.descendants(id, !includeClosed).some((node) => contains(node.context?.elements.floating, target) || includeTriggers && contains(node.context?.elements.domReference, target));
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/tree/PopupTree.mjs
const PopupTreeNodeContext = /*#__PURE__*/ React$1.createContext(void 0);
PopupTreeNodeContext.displayName = "PopupTreeNodeContext";
const PopupTreeContext = /*#__PURE__*/ React$1.createContext(null);
PopupTreeContext.displayName = "PopupTreeContext";
const usePopupParentNodeId = () => React$1.useContext(PopupTreeNodeContext) || null;
/**
* Returns the nearest popup tree, if available.
*/
const usePopupTree = () => React$1.useContext(PopupTreeContext);
/**
* Registers a node into the `PopupTree`, returning its id.
* @see https://floating-ui.com/docs/FloatingTree
*/
function usePopupNodeId() {
	const id = useId$1();
	useRegisterPopupNode(id);
	return id;
}
/**
* Registers a node with the given id into the `PopupTree`, under the node this hook renders in.
*/
function useRegisterPopupNode(id) {
	const tree = usePopupTree();
	const parentId = usePopupParentNodeId();
	useIsoLayoutEffect(() => {
		if (!id) return;
		const node = {
			id,
			parentId
		};
		tree?.addNode(node);
		return () => {
			tree?.removeNode(node);
		};
	}, [
		tree,
		id,
		parentId
	]);
}
/**
* Provides parent node context for nested floating elements.
* @see https://floating-ui.com/docs/FloatingTree
* @internal
*/
function PopupTreeNode(props) {
	const { children, id } = props;
	return /*#__PURE__*/ jsx(PopupTreeNodeContext.Provider, {
		value: id,
		children
	});
}
/**
* Provides context for nested floating elements when they are not children of
* each other on the DOM.
* This is not necessary in all cases, except when there must be explicit communication between parent and child floating elements. It is necessary for:
* - The `bubbles` option in the `useDismiss()` Hook
* - Nested virtual list navigation
* - Nested floating elements that each open on hover
* - Custom communication between parent and child floating elements
* @see https://floating-ui.com/docs/FloatingTree
* @internal
*/
function PopupTree(props) {
	const { children } = props;
	const tree = useRefWithInit(() => new PopupTreeRegistry()).current;
	return /*#__PURE__*/ jsx(PopupTreeContext.Provider, {
		value: tree,
		children
	});
}
//#endregion
export { endingStyle as _, usePopupParentNodeId as a, startingStyle as b, PopupTreeRegistry as c, popupTransitionStateMapping as d, pressableTriggerOpenStateMapping as f, closed as g, anchorHidden as h, usePopupNodeId as i, createEventEmitter as l, align as m, PopupTreeContext as n, usePopupTree as o, triggerOpenStateMapping as p, PopupTreeNode as r, useRegisterPopupNode as s, PopupTree as t, popupStateMapping as u, open as v, createAttribute as x, side as y };
