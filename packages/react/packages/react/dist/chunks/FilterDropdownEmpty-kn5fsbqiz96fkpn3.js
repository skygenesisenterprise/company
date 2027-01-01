"use client";
import { c as NOOP, l as warn, n as useRenderElement, p as useRefWithInit, t as unwrapLazyRenderProp } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { _ as useStore, g as Store } from "./FloatingPortal-d8c52g07ivt3o0jk.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { E as isHTMLElement, T as isElement } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { B as closest, F as android, H as getTarget, P as webkit, U as ownerDocument, V as contains, z as activeElement } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { D as popupClose, L as createChangeEventDetails, g as inputClear, h as inputChange, r as clearPress } from "./reason-parts-obo7xu8zj57hocn5.js";
import { c as isTypeableElement } from "./element-frweub583y6y33kh.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { n as useRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { i as isMainOrientationKey, n as isCrossOrientationCloseKey, r as isCrossOrientationOpenKey } from "./getHighlightReason-i10as0lqmi23wtel.js";
import { n as getFilter, t as useInitialLiveRegionTextMutation } from "./useInitialLiveRegionTextMutation-pacov2zyfbfeh2ao.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/useItemRegistry.mjs
/**
* Collects item registrations into one immutable snapshot per React commit.
* Also returns the live registry for reads that must include the registrations of the current
* commit before its snapshot is published.
*/
function useItemRegistry() {
	const itemRegistry = useRefWithInit(() => /* @__PURE__ */ new Map()).current;
	const [registryVersion, setRegistryVersion] = React$1.useState(0);
	const isUpdateScheduledRef = React$1.useRef(false);
	const scheduleRegistryUpdate = useStableCallback(() => {
		if (isUpdateScheduledRef.current) return;
		isUpdateScheduledRef.current = true;
		setRegistryVersion((version) => version + 1);
	});
	const registerItem = useStableCallback((key, item) => {
		itemRegistry.set(key, item);
		scheduleRegistryUpdate();
		return () => {
			itemRegistry.delete(key);
			scheduleRegistryUpdate();
		};
	});
	const registeredItems = React$1.useMemo(() => new Map(itemRegistry), [registryVersion]);
	useIsoLayoutEffect(() => {
		isUpdateScheduledRef.current = false;
	}, [registryVersion]);
	return {
		items: registeredItems,
		registerItem,
		liveItems: itemRegistry
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/root/FilterDropdownRootContext.mjs
function throwMissingFilterRoot() {
	throw new Error(formatErrorMessage(103, "Filter parts are missing their filter context and cannot access the query or items. Wrap the component root in its filter provider."));
}
const FilterDropdownItemContext = /*#__PURE__*/ React$1.createContext(null);
FilterDropdownItemContext.displayName = "FilterDropdownItemContext";
function useFilterDropdownItemContext(optional = false) {
	const context = React$1.useContext(FilterDropdownItemContext);
	if (context === null && !optional) throwMissingFilterRoot();
	return context;
}
const FilterDropdownRootContext = /*#__PURE__*/ React$1.createContext(null);
FilterDropdownRootContext.displayName = "FilterDropdownRootContext";
function useFilterDropdownRootContext(optional = false) {
	const context = React$1.useContext(FilterDropdownRootContext);
	if (context === null && !optional) throwMissingFilterRoot();
	return context;
}
/**
* Finds the dropdown that owns the given item list, walking out through nested roots.
*/
function useFilterContextForList(listRef) {
	let context = React$1.useContext(FilterDropdownItemContext);
	while (context !== null && context.listRef !== listRef) context = context.parent;
	return context;
}
const FilterDropdownValueContext = /*#__PURE__*/ React$1.createContext("");
FilterDropdownValueContext.displayName = "FilterDropdownValueContext";
function useFilterDropdownValueContext() {
	return React$1.useContext(FilterDropdownValueContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/store.mjs
const selectors = {
	isEmpty: (state) => state.visibleItemIds === null ? state.registeredItemCount === 0 : state.visibleItemIds.size === 0,
	isItemVisible: (state, id) => state.visibleItemIds === null || state.visibleItemIds.has(id)
};
function createFilterDropdownStore() {
	return new Store({
		visibleItemIds: null,
		registeredItemCount: 0
	});
}
/**
* Stand-in for an item whose owning dropdown is absent, such as a filterable submenu's trigger
* inside a plain parent menu. Nothing registers and every item stays visible.
*/
const DETACHED_OWNER = {
	registerItem: () => NOOP,
	store: createFilterDropdownStore()
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/root/FilterDropdownRoot.mjs
/**
* Holds the filter query, matches it against the registered items, and publishes the result. The
* host owns list navigation; this root moves the highlight through `setActiveIndex`.
*
* @internal
*/
function FilterDropdownRoot(props) {
	const { children, open, disabled = false, openedByKeyboard = false, locale, value, query, onValueChange, filter, autoHighlight = false, triggerId: triggerIdProp, listRef, getActiveIndex, setActiveIndex, focusOwnerRef: focusOwnerRefProp } = props;
	const parentItemContext = React$1.useContext(FilterDropdownItemContext);
	const [renderedListId, setRenderedListId] = React$1.useState(void 0);
	const [inputFocusVisible, setInputFocusVisible] = React$1.useState(openedByKeyboard);
	const [keyboardModality, setKeyboardModality] = React$1.useState(openedByKeyboard);
	const [previousOpen, setPreviousOpen] = React$1.useState(open);
	const [previousOpenedByKeyboard, setPreviousOpenedByKeyboard] = React$1.useState(openedByKeyboard);
	if (openedByKeyboard !== previousOpenedByKeyboard) {
		setPreviousOpenedByKeyboard(openedByKeyboard);
		setInputFocusVisible(openedByKeyboard);
		setKeyboardModality(openedByKeyboard);
	}
	if (open !== previousOpen) {
		setPreviousOpen(open);
		if (open) setKeyboardModality(openedByKeyboard);
	}
	const { items: registeredItems, registerItem: registerInRegistry, liveItems } = useItemRegistry();
	const defaultId = useBaseUiId();
	const store = useRefWithInit(createFilterDropdownStore).current;
	const registerItem = useStableCallback((id, item) => {
		const unregister = registerInRegistry(id, item);
		store.set("registeredItemCount", liveItems.size);
		return () => {
			unregister();
			store.set("registeredItemCount", liveItems.size);
		};
	});
	const fallbackFocusOwnerRef = React$1.useRef(null);
	const lastFilterQueryRef = React$1.useRef(null);
	const defaultMatchItem = React$1.useMemo(() => getFilter({ locale }).contains, [locale]);
	const focusOwnerRef = focusOwnerRefProp ?? fallbackFocusOwnerRef;
	const filterQuery = (query ?? value).trim();
	const matchItem = filterQuery === "" || filter === null ? null : filter ?? defaultMatchItem;
	const autoHighlightEnabled = open && (autoHighlight === "always" || autoHighlight && filterQuery !== "");
	const defaultListId = defaultId ? `${defaultId}-list` : void 0;
	const listId = (renderedListId ?? defaultListId) || void 0;
	const triggerId = triggerIdProp || void 0;
	const handleValueChange = useStableCallback((nextValue, eventDetails) => {
		onValueChange?.(nextValue, eventDetails);
		if (!eventDetails.isCanceled && !autoHighlight) setActiveIndex(null);
	});
	const handleItemsChange = useStableCallback((previousItems) => {
		const items = listRef.current;
		const activeIndex = getActiveIndex();
		if (activeIndex != null && items[activeIndex] != null && items[activeIndex] === previousItems[activeIndex]) return;
		setActiveIndex(autoHighlightEnabled && items.length > 0 ? 0 : null);
	});
	useIsoLayoutEffect(() => {
		if (!open && query === void 0) return;
		const queryChanged = lastFilterQueryRef.current !== null && lastFilterQueryRef.current !== filterQuery;
		lastFilterQueryRef.current = filterQuery;
		if (matchItem === null) {
			store.set("visibleItemIds", null);
			if (autoHighlightEnabled && liveItems.size > 0) {
				if (queryChanged || getActiveIndex() == null) setActiveIndex(0);
			} else if (filterQuery === "" && queryChanged) setActiveIndex(null);
			return;
		}
		const currentIds = store.state.visibleItemIds;
		if (currentIds === null && liveItems.size === 0) return;
		const nextIds = /* @__PURE__ */ new Set();
		let hasNewMatch = currentIds === null;
		liveItems.forEach(({ getText }, id) => {
			const text = getText();
			if (text != null && matchItem(text, filterQuery)) {
				nextIds.add(id);
				hasNewMatch ||= !currentIds?.has(id);
			}
		});
		if (hasNewMatch || currentIds?.size !== nextIds.size) {
			if (autoHighlightEnabled && nextIds.size > 0) setActiveIndex(0);
			else if (currentIds !== null || queryChanged) setActiveIndex(null);
			store.set("visibleItemIds", nextIds);
		} else if (autoHighlightEnabled && queryChanged && nextIds.size > 0) setActiveIndex(0);
	}, [
		open,
		query,
		filterQuery,
		registeredItems,
		liveItems,
		matchItem,
		autoHighlightEnabled,
		store,
		setActiveIndex,
		getActiveIndex
	]);
	const contextValue = React$1.useMemo(() => ({
		open,
		disabled,
		inputFocusVisible,
		setInputFocusVisible,
		keyboardModality,
		setKeyboardModality,
		autoHighlight,
		triggerId,
		defaultListId,
		listId,
		setRenderedListId,
		focusOwnerRef,
		setActiveIndex,
		onItemsChange: handleItemsChange,
		onValueChange: handleValueChange
	}), [
		open,
		disabled,
		inputFocusVisible,
		keyboardModality,
		autoHighlight,
		triggerId,
		defaultListId,
		listId,
		focusOwnerRef,
		setActiveIndex,
		handleItemsChange,
		handleValueChange
	]);
	const itemContextValue = React$1.useMemo(() => ({
		parent: parentItemContext,
		store,
		registerItem,
		listRef
	}), [
		parentItemContext,
		store,
		registerItem,
		listRef
	]);
	return /*#__PURE__*/ jsx(FilterDropdownItemContext.Provider, {
		value: itemContextValue,
		children: /*#__PURE__*/ jsx(FilterDropdownRootContext.Provider, {
			value: contextValue,
			children: /*#__PURE__*/ jsx(FilterDropdownValueContext.Provider, {
				value: query ?? value,
				children
			})
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/root/useKeyboardOpenReset.mjs
/**
* A keyboard open is recorded with the open request, so a controlled close that bypasses it, or a
* controlled `open` that ignores it, must not leave the next programmatic open looking like one.
* An ignored request is cleared a task later, once a controlled `open` prop could have caught up
* with it.
*/
function useKeyboardOpenReset(store, open, keyboardOpen) {
	const timeout = useTimeout();
	useIsoLayoutEffect(() => {
		if (!open) store.set("keyboardOpen", false);
	}, [open, store]);
	useIsoLayoutEffect(() => {
		if (open || !keyboardOpen) return;
		timeout.start(0, () => {
			if (!store.select("open")) store.set("keyboardOpen", false);
		});
	}, [
		open,
		keyboardOpen,
		store,
		timeout
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/root/useFilterDropdownCloseQuery.mjs
/**
* Retains the displayed query and filtered items while a filter popup closes, and clears the
* committed value once it has unmounted. The input lives inside the popup, so the value stays in
* use until then: clearing it earlier would change whatever the consumer renders from it, such
* as externally filtered items, while the popup animates out.
*/
function useFilterDropdownCloseQuery(parameters) {
	const { open, mounted, value, onValueChange } = parameters;
	const [closeQuery, setCloseQuery] = React$1.useState(null);
	const previousOpenRef = React$1.useRef(open);
	const pendingResetRef = React$1.useRef(false);
	const settlePendingReset = useStableCallback(() => {
		pendingResetRef.current = false;
		if (value !== "") onValueChange("", createChangeEventDetails(popupClose));
	});
	useIsoLayoutEffect(() => {
		const wasOpen = previousOpenRef.current;
		previousOpenRef.current = open;
		if (wasOpen && !open && value !== "") {
			pendingResetRef.current = true;
			setCloseQuery(value);
		} else if ((open || !mounted) && closeQuery !== null) {
			setCloseQuery(null);
			settlePendingReset();
		}
	}, [
		open,
		mounted,
		value,
		closeQuery,
		settlePendingReset
	]);
	useIsoLayoutEffect(() => () => {
		if (pendingResetRef.current) settlePendingReset();
	}, [settlePendingReset]);
	return !open && closeQuery !== null ? closeQuery : value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/utils/refocusOwner.mjs
let refocusing = false;
/**
* Hands focus back to the input that owns it while the user keeps interacting: the pointer entered
* its popup, or the list replays a key that landed on it. Focus handlers that run during the call
* see `isRefocusingOwner()` and treat the move as a continuation rather than the user leaving.
* A module-level flag suffices because `focus()` dispatches its events synchronously, and it also
* reaches the handlers of enclosing popups that a nested input's focus event bubbles through.
*/
function refocusOwner(owner) {
	refocusing = true;
	try {
		owner.focus({ preventScroll: true });
	} finally {
		refocusing = false;
	}
}
function isRefocusingOwner() {
	return refocusing;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/popup/useFilterDropdownPopup.mjs
/**
* Interaction props for a filterable popup, whose input keeps real focus while the pointer and
* nested popups move around it.
*
* @param component The public namespace, named in the missing-input warning.
*/
function useFilterDropdownPopup(orientation, component) {
	const context = useFilterDropdownRootContext();
	const direction = useDirection();
	const { focusOwnerRef } = context;
	const nestedFocusRef = React$1.useRef(null);
	const pointerTypeRef = React$1.useRef("mouse");
	function trackPointerType(event) {
		pointerTypeRef.current = event.pointerType || "mouse";
	}
	React$1.useEffect(() => {
		if (context.open && focusOwnerRef.current === null) {
			const name = component.toLowerCase();
			warn(`A filterable ${name} opened without a <${component}.Input>. Render the input inside <${component}.Popup>, or drop <${component}.FilterProvider> for a ${name} that does not filter.`);
		}
	}, [
		context.open,
		focusOwnerRef,
		component
	]);
	function restoreInputFocus(event, enteredTrigger) {
		const focusOwner = focusOwnerRef.current;
		if (!context.open || !focusOwner) return;
		const activeEl = activeElement(ownerDocument(event.currentTarget));
		if (activeEl === focusOwner || contains(event.currentTarget, activeEl)) return;
		let submenuTrigger = null;
		if (event.nativeEvent.composedPath().find((node) => {
			if (!isHTMLElement(node)) return false;
			if (node.getAttribute("role") === "dialog" || node.hasAttribute("data-rootownerid")) return true;
			if (node.hasAttribute("aria-haspopup")) submenuTrigger = node;
			return false;
		}) !== event.currentTarget) return;
		if (nestedFocusRef.current && !(enteredTrigger && submenuTrigger)) return;
		if (enteredTrigger && submenuTrigger && isElement(event.relatedTarget) && contains(submenuTrigger, event.relatedTarget)) return;
		refocusOwner(focusOwner);
	}
	return {
		"aria-activedescendant": void 0,
		"aria-orientation": void 0,
		onMouseDown(event) {
			if (getTarget(event.nativeEvent) === event.currentTarget) event.preventDefault();
		},
		onPointerDown: trackPointerType,
		onPointerOver: trackPointerType,
		onPointerMove: trackPointerType,
		onMouseMove(event) {
			if (pointerTypeRef.current === "mouse") restoreInputFocus(event, false);
		},
		onMouseOver(event) {
			if (pointerTypeRef.current === "mouse" && nestedFocusRef.current) restoreInputFocus(event, true);
		},
		onFocus(event) {
			const target = getTarget(event.nativeEvent);
			if (target === focusOwnerRef.current) nestedFocusRef.current = null;
			else if (isHTMLElement(target) && !contains(event.currentTarget, target) && !isRefocusingOwner()) nestedFocusRef.current = target;
			if (context.open && target === event.currentTarget) focusOwnerRef.current?.focus({ preventScroll: true });
		},
		onKeyDown(event) {
			const target = getTarget(event.nativeEvent);
			if (target === focusOwnerRef.current || isTypeableElement(target)) return;
			if (isCrossOrientationCloseKey(event.key, orientation, direction === "rtl", false)) {
				focusOwnerRef.current?.focus({ preventScroll: true });
				event.stopPropagation();
			}
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/group/FilterDropdownGroupContext.mjs
const FilterDropdownGroupContext = /*#__PURE__*/ React$1.createContext(null);
FilterDropdownGroupContext.displayName = "FilterDropdownGroupContext";
function useFilterDropdownGroupContext() {
	return React$1.useContext(FilterDropdownGroupContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/list/FilterDropdownList.mjs
/**
* @internal
*/
const FilterDropdownList = /*#__PURE__*/ React$1.forwardRef(function FilterDropdownList(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, internalProps, ...elementProps } = componentProps;
	const context = useFilterDropdownRootContext();
	const pointerPressRef = React$1.useRef(false);
	const [id, registerIdRef] = useRenderedId(componentProps, context.defaultListId, context.setRenderedListId);
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, registerIdRef],
		props: [
			{
				tabIndex: -1,
				id,
				onFocus(event) {
					const owner = context.focusOwnerRef.current;
					const pressed = pointerPressRef.current;
					pointerPressRef.current = false;
					if (pressed && owner && event.relatedTarget === owner && getTarget(event.nativeEvent) === event.currentTarget) refocusOwner(owner);
				},
				onPointerMove() {
					context.setKeyboardModality(false);
				},
				onPointerDown() {
					context.setKeyboardModality(false);
					pointerPressRef.current = true;
				},
				onClick() {
					pointerPressRef.current = false;
				},
				onPointerCancel() {
					pointerPressRef.current = false;
				}
			},
			internalProps,
			elementProps,
			{ children: /*#__PURE__*/ jsx(FilterDropdownGroupContext.Provider, {
				value: null,
				children: elementProps.children
			}) }
		]
	});
});
FilterDropdownList.displayName = "FilterDropdownList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/utils/getFilterKeyAction.mjs
/**
* Decides what a key does while the filter input owns the keyboard.
*/
function getFilterKeyAction(event, context) {
	const { orientation, rtl, hasActiveItem, activeItemOpensSubmenu, hasValue } = context;
	const { key } = event;
	if (event.which === 229) return "ignore";
	if (key === "Tab") return event.shiftKey ? "close" : "ignore";
	if (key === "Enter") return hasActiveItem ? "activate" : "block";
	const isArrow = key.startsWith("Arrow");
	const isBoundary = key === "Home" || key === "End";
	if (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return isArrow || isBoundary || key.length === 1 ? "edit" : "navigate";
	if (key === " " && !hasValue) return hasActiveItem ? "activate" : "block";
	if (key.length === 1) return "edit";
	if (isBoundary) return hasActiveItem && !hasValue ? "navigate" : "edit";
	if (!isArrow) return "navigate";
	if (isMainOrientationKey(key, orientation)) return orientation === "horizontal" && !hasActiveItem && hasValue ? "edit" : "navigate";
	if (orientation === "vertical" && context.caretAtStart !== void 0) {
		const atBoundary = isCrossOrientationOpenKey(key, orientation, rtl) ? context.caretAtEnd : context.caretAtStart;
		if (hasValue && !atBoundary) return "edit";
		return activeItemOpensSubmenu ? "submenu" : "navigate";
	}
	if (activeItemOpensSubmenu) return "submenu";
	if (orientation === "horizontal" && !hasActiveItem) return "enter-list";
	return hasValue ? "edit" : "navigate";
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/group/useFilterDropdownGroup.mjs
function isGroupHidden(state, items) {
	if (state.visibleItemIds === null || items.size === 0) return false;
	for (const [id, retained] of items) if (retained || state.visibleItemIds.has(id)) return false;
	return true;
}
/**
* Tracks which items belong to a group and hides the group once none of them match.
*
* @internal
*/
function useFilterDropdownGroup() {
	const { store } = useFilterDropdownItemContext();
	const parentContext = useFilterDropdownGroupContext();
	const { items, registerItem } = useItemRegistry();
	const hidden = useStore(store, isGroupHidden, items);
	const groupId = useRefWithInit(() => Symbol("filter-dropdown-group")).current;
	const registerInParent = parentContext?.registerItem;
	useIsoLayoutEffect(() => registerInParent?.(groupId, !hidden), [
		registerInParent,
		groupId,
		hidden
	]);
	return {
		hidden,
		context: React$1.useMemo(() => ({ registerItem }), [registerItem])
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/item/useFilterDropdownItem.mjs
/** Text of the rendered children, for when the element is filtered out and has no DOM node. */
function childrenText(children) {
	if (typeof children === "string" || typeof children === "number") return String(children);
	if (Array.isArray(children)) return children.map(childrenText).join("");
	if (/*#__PURE__*/ React$1.isValidElement(children)) return childrenText(children.props.children);
	return "";
}
/**
* Registers an item with the enclosing filter root and reports whether the query keeps it.
*
* The item renders once before it is registered so its rendered text can be read and cached: a
* popup can open with a query that already excludes the item, and a hidden item has no text left
* to match against.
*
* @internal
*/
function useFilterDropdownItem(params) {
	const { label, retainGroup = false, children, render, context } = params;
	const nearestContext = useFilterDropdownItemContext(context !== void 0);
	const groupContext = useFilterDropdownGroupContext();
	const { registerItem, store } = (context === void 0 ? nearestContext : context) ?? DETACHED_OWNER;
	const registerGroupItem = groupContext?.registerItem;
	const itemId = useRefWithInit(() => Symbol("filter-dropdown-item")).current;
	const ref = React$1.useRef(null);
	const registeredTextRef = React$1.useRef(void 0);
	const matched = useStore(store, selectors.isItemVisible, itemId);
	const [registered, setRegistered] = React$1.useState(matched);
	const childrenRef = useValueAsRef(children);
	const renderRef = useValueAsRef(render);
	const childrenTextRef = React$1.useRef(void 0);
	const resolveText = React$1.useCallback(() => {
		if (label != null) return label;
		const fromChildren = childrenText(childrenRef.current ?? unwrapLazyRenderProp(renderRef.current));
		const previousChildrenText = childrenTextRef.current;
		childrenTextRef.current = fromChildren;
		if (ref.current !== null) return ref.current.textContent ?? "";
		if (registeredTextRef.current !== void 0 && fromChildren === previousChildrenText) return registeredTextRef.current;
		return fromChildren;
	}, [
		label,
		childrenRef,
		renderRef
	]);
	const register = React$1.useCallback(() => registerItem(itemId, { getText() {
		if (label == null && ref.current) registeredTextRef.current = ref.current.textContent ?? "";
		return registeredTextRef.current;
	} }), [
		itemId,
		label,
		registerItem
	]);
	useIsoLayoutEffect(() => {
		const text = resolveText();
		if (text) registeredTextRef.current = text;
		const unregister = register();
		setRegistered(true);
		return unregister;
	}, [register, resolveText]);
	useIsoLayoutEffect(() => registerGroupItem?.(itemId, retainGroup), [
		registerGroupItem,
		itemId,
		retainGroup
	]);
	useIsoLayoutEffect(() => {
		const text = resolveText();
		if (text !== registeredTextRef.current) {
			registeredTextRef.current = text;
			register();
		}
	}, [
		register,
		resolveText,
		children,
		render,
		label
	]);
	return {
		visible: !registered || matched,
		ref
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/utils/isTypingKey.mjs
/** Whether a key types a character, which belongs in the filter input. */
function isTypingKey(event) {
	return event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/input/FilterDropdownInput.mjs
const NO_FORM_ID = "base-ui-filter-input-no-form";
/**
* @internal
*/
const FilterDropdownInput = /*#__PURE__*/ React$1.forwardRef(function FilterDropdownInput(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, disabled, activeItemId, navigationProps, ...elementProps } = componentProps;
	const id = useBaseUiId(idProp);
	const context = useFilterDropdownRootContext();
	const { listRef } = useFilterDropdownItemContext();
	const value = useFilterDropdownValueContext();
	const [composingValue, setComposingValue] = React$1.useState(null);
	const isComposingRef = React$1.useRef(false);
	const arrowKeyPressedRef = React$1.useRef(false);
	const previousActiveItemIdRef = React$1.useRef(activeItemId);
	useIsoLayoutEffect(() => {
		const previousActiveItemId = previousActiveItemIdRef.current;
		previousActiveItemIdRef.current = activeItemId;
		const arrowKeyPressed = arrowKeyPressedRef.current;
		arrowKeyPressedRef.current = false;
		const input = context.focusOwnerRef.current;
		if (!webkit || !arrowKeyPressed || previousActiveItemId == null || activeItemId != null || input == null || activeElement(ownerDocument(input)) !== input) return;
		closest(input.parentNode, "[role=\"dialog\"]")?.focus({ preventScroll: true });
		refocusOwner(input);
	}, [activeItemId, context.focusOwnerRef]);
	function commitValue(event) {
		if (!context.open) return;
		const nextValue = event.currentTarget.value;
		const reason = nextValue === "" ? inputClear : inputChange;
		context.onValueChange(nextValue, createChangeEventDetails(reason, event.nativeEvent));
	}
	const state = { highlighted: context.inputFocusVisible && (!context.keyboardModality || activeItemId == null) };
	return useRenderElement("input", componentProps, {
		state,
		ref: [forwardedRef, context.focusOwnerRef],
		props: [
			navigationProps,
			{
				id,
				type: "text",
				disabled: context.disabled || disabled,
				"aria-activedescendant": activeItemId,
				role: "searchbox",
				inputMode: "search",
				autoComplete: "off",
				spellCheck: "false",
				autoCorrect: "off",
				autoCapitalize: "none",
				"aria-autocomplete": void 0,
				"aria-controls": context.listId,
				value: composingValue ?? value,
				onCompositionStart(event) {
					if (android) return;
					isComposingRef.current = true;
					setComposingValue(event.currentTarget.value);
				},
				onCompositionEnd(event) {
					if (!isComposingRef.current) return;
					isComposingRef.current = false;
					setComposingValue(null);
					commitValue(event);
				},
				onChange(event) {
					if (isComposingRef.current) {
						setComposingValue(event.currentTarget.value);
						return;
					}
					commitValue(event);
				},
				onKeyDown(event) {
					context.setKeyboardModality(true);
					arrowKeyPressedRef.current = event.key.startsWith("Arrow");
				},
				onPointerDown() {
					context.setKeyboardModality(false);
				},
				onMouseEnter(event) {
					context.setKeyboardModality(false);
					if (context.open) refocusOwner(event.currentTarget);
				},
				onFocus(event) {
					context.setInputFocusVisible(true);
					if (context.autoHighlight === "always" || isRefocusingOwner()) return;
					const from = event.relatedTarget;
					if (from !== null && listRef.current.includes(from)) context.setActiveIndex(null);
				},
				onBlur() {
					context.setInputFocusVisible(false);
				}
			},
			elementProps,
			{
				name: "search",
				form: NO_FORM_ID
			}
		]
	});
});
FilterDropdownInput.displayName = "FilterDropdownInput";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/clear/FilterDropdownClear.mjs
/**
* @internal
*/
const FilterDropdownClear = /*#__PURE__*/ React$1.forwardRef(function FilterDropdownClear(componentProps, forwardedRef) {
	const { render, className, style, disabled: disabledProp = false, nativeButton = true, ...elementProps } = componentProps;
	const context = useFilterDropdownRootContext();
	const value = useFilterDropdownValueContext();
	const disabled = context.disabled || disabledProp;
	const visible = value !== "";
	const { buttonRef, getButtonProps } = useButton({
		disabled,
		native: nativeButton
	});
	return useRenderElement("button", componentProps, {
		enabled: visible,
		state: { disabled },
		ref: [forwardedRef, buttonRef],
		props: [
			{
				tabIndex: -1,
				"aria-hidden": true,
				onMouseDown(event) {
					event.preventDefault();
				},
				onClick(event) {
					const eventDetails = createChangeEventDetails(clearPress, event.nativeEvent);
					context.onValueChange("", eventDetails);
					context.focusOwnerRef.current?.focus({ preventScroll: true });
				}
			},
			elementProps,
			getButtonProps
		]
	});
});
FilterDropdownClear.displayName = "FilterDropdownClear";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/filter-dropdown/empty/FilterDropdownEmpty.mjs
/**
* @internal
*/
const FilterDropdownEmpty = /*#__PURE__*/ React$1.forwardRef(function FilterDropdownEmpty(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { store } = useFilterDropdownItemContext();
	const isEmpty = useStore(store, selectors.isEmpty);
	const [ready, setReady] = React$1.useState(false);
	useIsoLayoutEffect(() => {
		setReady(true);
	}, []);
	const visible = ready && isEmpty;
	const emptyRef = useInitialLiveRegionTextMutation(visible);
	return useRenderElement("div", componentProps, {
		enabled: visible,
		ref: [forwardedRef, emptyRef],
		props: [{
			role: "status",
			"aria-live": "polite",
			"aria-atomic": true
		}, elementProps]
	});
});
FilterDropdownEmpty.displayName = "FilterDropdownEmpty";
//#endregion
export { useFilterDropdownRootContext as _, useFilterDropdownItem as a, FilterDropdownList as c, refocusOwner as d, useFilterDropdownCloseQuery as f, useFilterDropdownItemContext as g, useFilterContextForList as h, isTypingKey as i, FilterDropdownGroupContext as l, FilterDropdownRoot as m, FilterDropdownClear as n, useFilterDropdownGroup as o, useKeyboardOpenReset as p, FilterDropdownInput as r, getFilterKeyAction as s, FilterDropdownEmpty as t, useFilterDropdownPopup as u, useFilterDropdownValueContext as v };
