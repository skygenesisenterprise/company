"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, f as useMergedRefs, i as mergeProps, n as useRenderElement, o as EMPTY_ARRAY, p as useRefWithInit, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { E as isHTMLElement, S as getOverflowAncestors } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, F as android, H as getTarget, N as gecko, V as contains, d as getGridNavigatedIndex, g as isIndexOutOfListBounds, j as stopEvent, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { E as pointer, L as createChangeEventDetails, R as createGenericEventDetails, b as keyboard, g as inputClear, h as inputChange, i as closePress, l as escapeKey, v as inputPress, w as none, y as itemPress } from "./reason-parts-obo7xu8zj57hocn5.js";
import { f as pressableTriggerOpenStateMapping } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { f as popupOpen$1, p as pressed$1 } from "./element-k80ketbe1h0qw4wf.js";
import { n as useDismiss } from "./useUnmountAfterClose-muu7g6tmcyl00on7.js";
import { _ as useSingleAnchorPopupRoot, c as FOCUSABLE_POPUP_PROPS, n as createInitialPopupStoreState, r as createPopupStoreContext, s as popupStoreSelectors } from "./store-eklejlcwrtuvzwv5.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as visuallyHiddenInput, r as visuallyHiddenInputPinned } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import { a as useFieldRootContext, c as fieldValidityMapping, i as FieldRootContext, n as useLabelableContext, o as DEFAULT_FIELD_STATE_ATTRIBUTES, r as DEFAULT_FIELD_ROOT_CONTEXT } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { t as handleHiddenInputInvalid } from "./handleHiddenInputInvalid-olkg1mdxj36jeq7x.js";
import { r as isScrollableY } from "./scrollable-k8qqu3ctjyzh8qo0.js";
import { a as defaultItemEquality, c as isSelectedValueDirty, d as selectedValueIncludes, f as useOnFirstRender, i as compareItemEquality, l as removeItem, n as ValuePopupStore, o as findItemIndex, r as valuePopupSelectors, s as findSelectionIndex, t as getHiddenInputType, u as resolveSelectedIndex } from "./getHiddenInputType-ocsu7oz89j6j96sq.js";
import { i as useOpenInteractionType } from "./FloatingFocusManager-e6mmmshqvgs5trx9.js";
import { o as useListNavigation, t as getHighlightReason } from "./getHighlightReason-o552xepb2ffa0i7p.js";
import { t as useClick } from "./useClick-cl4dvvc7oiq3tgod.js";
import { n as hasNullItemLabel, o as stringifyAsLabel, r as isGroupedItems, s as stringifyAsValue, t as flattenLeafItems } from "./resolveValueLabel-c76083bwrdb2vrsa.js";
import { n as getFilter, t as useInitialLiveRegionTextMutation } from "./useInitialLiveRegionTextMutation-f23scgh1jw1q0j1s.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/gridNavigation.mjs
/**
* Positional arguments are deliberate: property names of an options object
* don't minify, and the signature is locked to the caller via `typeof` on the
* `grid` option of `useListNavigation`.
*
* The injected grid navigator only ever operates on a uniform 1x1 grid (sizes are
* always `1x1` and packing is never dense), so the cell-map machinery that supports
* multi-cell items collapses to an identity transform over the item list. Calling
* `getGridNavigatedIndex` directly keeps the cell-map helpers
* (`createGridCellMap`/`getGridCellIndexOfCorner`/`getGridCellIndices`) out of
* grid-combobox bundles.
*/
function gridNavigation(event, prevIndex, listRef, orientation, loopFocus, rtl, disabledIndices, minIndex, maxIndex, cols = 2) {
	const nextIndex = getGridNavigatedIndex(listRef.current, {
		event,
		orientation,
		loopFocus,
		rtl,
		cols,
		disabledIndices,
		minIndex,
		maxIndex,
		prevIndex: prevIndex > maxIndex ? minIndex : prevIndex,
		stopEvent: true
	});
	return isIndexOutOfListBounds(listRef.current, nextIndex) ? void 0 : nextIndex;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
const ComboboxRootContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxRootContext.displayName = "ComboboxRootContext";
const ComboboxDerivedItemsContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxDerivedItemsContext.displayName = "ComboboxDerivedItemsContext";
const ComboboxHasItemsContext = /*#__PURE__*/ React$1.createContext(false);
ComboboxHasItemsContext.displayName = "ComboboxHasItemsContext";
const ComboboxInputValueContext = /*#__PURE__*/ React$1.createContext("");
ComboboxInputValueContext.displayName = "ComboboxInputValueContext";
const ComboboxDisabledContext = /*#__PURE__*/ React$1.createContext(false);
ComboboxDisabledContext.displayName = "ComboboxDisabledContext";
function useComboboxRootContext() {
	const context = React$1.useContext(ComboboxRootContext);
	if (!context) throw new Error(formatErrorMessage(22, "ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>."));
	return context;
}
function useComboboxDerivedItemsContext() {
	const context = React$1.useContext(ComboboxDerivedItemsContext);
	if (!context) throw new Error(formatErrorMessage(24, "ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>."));
	return context;
}
function useComboboxInputValueContext() {
	return React$1.useContext(ComboboxInputValueContext);
}
function useComboboxHasItemsContext() {
	return React$1.useContext(ComboboxHasItemsContext);
}
function useComboboxDisabledContext() {
	return React$1.useContext(ComboboxDisabledContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/store.mjs
/**
* Non-reactive values shared with the combobox parts. Nothing here is observable through
* `selectors`, so writing to a ref never notifies subscribers.
*/
const selectors = {
	...valuePopupSelectors,
	items: (state) => state.items,
	hasNullItemLabel: (state, enabled) => enabled ? hasNullItemLabel(state.items) : false,
	hasSelectionChips: (state) => {
		const selectedValue = state.selectedValue;
		return Array.isArray(selectedValue) && selectedValue.length > 0;
	},
	hasSelectedValue: (state) => {
		const { selectedValue, selectionMode } = state;
		if (selectedValue == null) return false;
		if (selectionMode === "multiple" && Array.isArray(selectedValue)) return selectedValue.length > 0;
		return true;
	},
	inline: (state) => state.inline,
	isSelected: (state, itemValue) => {
		const comparer = state.isItemEqualToValue;
		const selectedValue = state.selectedValue;
		if (Array.isArray(selectedValue)) return selectedValue.some((selectedItem) => compareItemEquality(itemValue, selectedItem, comparer));
		return compareItemEquality(itemValue, selectedValue, comparer);
	},
	listProps: (state) => state.listProps,
	inputProps: (state) => state.inputProps,
	itemRoot: (state) => state.itemRoot,
	popupElementId: (state) => state.popupElementId,
	inputElement: (state) => state.inputElement,
	inputGroupElement: (state) => state.inputGroupElement,
	interactionOpen: (state) => popupStoreSelectors.open(state) || state.inline,
	interactionPositionerElement: (state) => state.positionerElement,
	inputInsidePopup: (state) => state.inputInsidePopup,
	inputOwnsFormValue: (state) => state.inputOwnsFormValue,
	name: (state) => state.name,
	form: (state) => state.form,
	grid: (state) => state.grid,
	virtualized: (state) => state.virtualized,
	autoHighlight: (state) => state.autoHighlight,
	adaptiveOrigin: (state) => state.adaptiveOrigin
};
var ComboboxStore = class extends ValuePopupStore {
	/**
	* The store the interaction hooks read. An inline list renders for as long as it's in the tree,
	* so the hooks see it as open (`interactionOpen`) even while the open state is `false`. They also
	* see the positioner element for as long as it's in the DOM. Everything else is the store itself.
	*/
	interactions = createInteractionView(this);
	getAnchorElement(state) {
		return state.inputInsidePopup ? state.triggerElement : state.inputElement;
	}
	isOpenChangeIgnored(nextOpen) {
		return nextOpen === this.select("open");
	}
	prepareUnmount() {
		this.context.handleUnmount();
		return {};
	}
};
function createInteractionView(store) {
	const getKey = (key) => {
		if (key === "open") return "interactionOpen";
		return key === "positionerElement" ? "interactionPositionerElement" : key;
	};
	return {
		select: (key) => store.select(getKey(key)),
		useState: (key) => store.useState(getKey(key)),
		set: (key, value) => store.set(key, value),
		setOpen: store.setOpen,
		context: store.context,
		clearPositioning: () => store.clearPositioning()
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/root/utils/index.mjs
/**
* Derives the default id assigned to `Combobox.Popup` when the input is rendered inside it.
* Shared by the popup (which applies it) and the trigger (which references it via `aria-controls`)
* so the convention only lives in one place.
*/
function getComboboxPopupId(rootId) {
	return rootId == null ? void 0 : `${rootId}-popup`;
}
/**
* Enhanced filter using Intl.Collator for more robust string matching.
* Uses the provided `itemToStringLabel` function if available, otherwise falls back to:
* • When `item` is an object with a `value` property, that property is used.
* • When `item` is a primitive (e.g. `string`), it is used directly.
*/
function createCollatorItemFilter(collatorFilter, itemToStringLabel) {
	return (item, query) => {
		if (item == null) return false;
		return collatorFilter.contains(item, query, itemToStringLabel);
	};
}
/**
* Whether `query` matches `selectedLabel` when surrounding whitespace on either side is ignored.
*/
function matchesSelectedLabel(collatorFilter, selectedLabel, query) {
	const trimmedSelected = selectedLabel.trim();
	const trimmedQuery = query.trim();
	return trimmedSelected !== "" && trimmedSelected.length === trimmedQuery.length && collatorFilter.contains(trimmedSelected, trimmedQuery);
}
/**
* Enhanced filter for single selection mode using Intl.Collator that shows all items
* when query is empty or matches the current selection, making it easier to browse options.
*/
function createSingleSelectionCollatorFilter(collatorFilter, itemToStringLabel, selectedValue) {
	return (item, query) => {
		if (item == null) return false;
		if (!query) return true;
		const selectedValueToString = itemToStringLabel?.selected ?? itemToStringLabel;
		const selectedString = selectedValue != null ? stringifyAsLabel(selectedValue, selectedValueToString) : "";
		if (selectedString && matchesSelectedLabel(collatorFilter, selectedString, query)) return true;
		return collatorFilter.contains(item, query, itemToStringLabel);
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/root/utils/useFilter.mjs
/**
* Matches items against a query using `Intl.Collator` for robust string matching.
*/
const useCoreFilter = getFilter;
/**
* Matches items against a query using `Intl.Collator` for robust string matching.
*/
function useComboboxFilter(options = {}) {
	const { multiple = false, value, ...collatorOptions } = options;
	const coreFilter = getFilter(collatorOptions);
	const contains = React$1.useCallback((item, query, itemToString) => {
		if (multiple) return createCollatorItemFilter(coreFilter, itemToString)(item, query);
		return createSingleSelectionCollatorFilter(coreFilter, itemToString, value)(item, query);
	}, [
		coreFilter,
		value,
		multiple
	]);
	return React$1.useMemo(() => ({
		...coreFilter,
		contains
	}), [contains, coreFilter]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function findCollectionItem(valueToItem, itemValue, isEqual) {
	const exactItem = valueToItem.get(itemValue);
	if (exactItem !== void 0 || isEqual === defaultItemEquality) return exactItem;
	for (const [derivedValue, item] of valueToItem) if (compareItemEquality(derivedValue, itemValue, isEqual)) return item;
}
/**
* An opaque collection created by `createItems()`.
*
* It carries the source item and derived value types so the root can infer the list item and
* selection value types.
*
* Pass it directly to the root's `items` prop; it has no public members.
*/
/**
* Internal shape of a collection. The extra members let the root project items to
* their values and resolve a selected value back to its label while items are unmounted.
*/
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
/**
* @internal
*/
function AriaCombobox(props) {
	const { id: idProp, onOpenChangeComplete: onOpenChangeCompleteProp, defaultSelectedValue = null, selectedValue: selectedValueProp, onSelectedValueChange, defaultInputValue, inputValue: inputValueProp, open: openProp, defaultOpen = false, selectionMode, name: nameProp, form, disabled: disabledProp = false, readOnly = false, required = false, inputRef: inputRefProp, grid = false, items: itemsProp, filteredItems: filteredItemsProp, filter: filterProp, filterQuery: filterQueryProp, openOnInputClick = true, autoHighlight = false, keepHighlight = false, highlightItemOnHover = true, loopFocus = true, itemToStringLabel: itemToStringLabelProp, itemToStringValue, isItemEqualToValue = defaultItemEquality, virtualized = false, inline: inlineProp = false, fillInputOnItemPress = true, modal = false, limit = -1, autoComplete = "list", formAutoComplete, locale, submitOnItemClick = false } = props;
	const { clearErrors } = useFormContext();
	const { setDirty, validityData, setFilled, name: fieldName, disabled: fieldDisabled, setTouched, setFocused, validationMode, validation, setValidityData } = useFieldRootContext();
	const direction = useDirection();
	const id = useLabelableId({ id: idProp });
	const collatorFilter = useCoreFilter({ locale });
	const collection = Array.isArray(itemsProp) ? null : itemsProp;
	if (collection && typeof collection.label !== "function") throw new Error(formatErrorMessage(100, "the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems"));
	const items = collection ? collection.data : itemsProp;
	const itemToValue = collection?.value;
	const storeItems = itemToValue ? void 0 : items;
	const externalWindow = React$1.useMemo(() => {
		if (!filteredItemsProp || !itemToValue) return;
		const flat = flattenLeafItems(filteredItemsProp);
		const values = flat.map(itemToValue);
		let valueToItem;
		return {
			values,
			findItem(itemValue, isEqual) {
				if (!valueToItem) {
					valueToItem = /* @__PURE__ */ new Map();
					for (let i = 0; i < values.length; i += 1) if (!valueToItem.has(values[i])) valueToItem.set(values[i], flat[i]);
				}
				return findCollectionItem(valueToItem, itemValue, isEqual);
			}
		};
	}, [filteredItemsProp, itemToValue]);
	const itemToStringLabel = React$1.useMemo(() => {
		if (!collection) return itemToStringLabelProp;
		return (itemValue) => {
			return collection.label(itemValue, isItemEqualToValue, (unresolvedValue) => {
				const externalItem = externalWindow?.findItem(unresolvedValue, isItemEqualToValue);
				if (externalItem != null) return collection.itemLabel(externalItem);
				return stringifyAsLabel(unresolvedValue, itemToStringLabelProp);
			});
		};
	}, [
		collection,
		itemToStringLabelProp,
		externalWindow,
		isItemEqualToValue
	]);
	const filterItemToString = React$1.useMemo(() => {
		if (!collection) return itemToStringLabelProp;
		return Object.assign((item) => collection.itemLabel(item), { selected: (value) => stringifyAsLabel(value, itemToStringLabel) });
	}, [
		collection,
		itemToStringLabel,
		itemToStringLabelProp
	]);
	function stringifyValueLabel(item) {
		return stringifyAsLabel(item, itemToStringLabel);
	}
	const [queryChangedAfterOpen, setQueryChangedAfterOpen] = React$1.useState(false);
	const [closeQuery, setCloseQuery] = React$1.useState(null);
	const previousCloseQueryRef = React$1.useRef(closeQuery);
	const listRef = React$1.useRef([]);
	const labelsRef = React$1.useRef([]);
	const popupRef = React$1.useRef(null);
	const inputRef = React$1.useRef(null);
	const hiddenInputElementRef = React$1.useRef(null);
	const startDismissRef = React$1.useRef(null);
	const endDismissRef = React$1.useRef(null);
	const emptyRef = React$1.useRef(null);
	const hadInputClearRef = React$1.useRef(false);
	const chipsContainerRef = React$1.useRef(null);
	const clearRef = React$1.useRef(null);
	const selectionEventRef = React$1.useRef(null);
	const lastHighlight = useRefWithInit(() => ({
		index: -1,
		query: null
	})).current;
	const pendingQueryHighlightRef = React$1.useRef(null);
	/**
	* Contains the currently visible list of item values post-filtering.
	*/
	const valuesRef = React$1.useRef([]);
	/**
	* The item element that received the last `pointerdown`, used to detect whether a
	* `mouseup` on an item belongs to a drag-select gesture that started elsewhere.
	*/
	const pointerDownItemRef = React$1.useRef(null);
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const multiple = selectionMode === "multiple";
	const single = selectionMode === "single";
	const hasInputValue = inputValueProp !== void 0 || defaultInputValue !== void 0;
	const hasItems = items !== void 0;
	const hasFilteredItemsProp = filteredItemsProp !== void 0;
	const hasItemData = hasItems || hasFilteredItemsProp;
	let autoHighlightMode;
	if (autoHighlight === "always") autoHighlightMode = "always";
	else autoHighlightMode = autoHighlight ? "input-change" : false;
	const [selectedValue, setSelectedValueUnwrapped] = useControlled({
		controlled: selectedValueProp,
		default: multiple ? defaultSelectedValue ?? EMPTY_ARRAY : defaultSelectedValue,
		name: "Combobox",
		state: "selectedValue"
	});
	const filter = React$1.useMemo(() => {
		if (filterProp === null) return () => true;
		if (filterProp !== void 0) return filterProp;
		return createCollatorItemFilter(collatorFilter, filterItemToString);
	}, [
		filterProp,
		collatorFilter,
		filterItemToString
	]);
	const initialDefaultInputValue = useRefWithInit(() => {
		if (hasInputValue) return defaultInputValue ?? "";
		if (single) return stringifyValueLabel(selectedValue);
		return "";
	}).current;
	const [inputValue, setInputValueUnwrapped] = useControlled({
		controlled: inputValueProp,
		default: initialDefaultInputValue,
		name: "Combobox",
		state: "inputValue"
	});
	const rootValues = {
		id,
		selectedValue,
		items: storeItems,
		inline: inlineProp,
		selectionMode,
		name,
		form,
		disabled,
		readOnly,
		required,
		grid,
		virtualized,
		openOnInputClick,
		itemToStringLabel,
		modal,
		autoHighlight: autoHighlightMode,
		isItemEqualToValue,
		submitOnItemClick,
		hasInputValue
	};
	const animatedPopupRef = useRefWithInit(() => ({
		target: popupRef,
		get current() {
			return this.target.current;
		}
	})).current;
	const { store, open, transitionStatus } = useSingleAnchorPopupRoot({
		open: openProp,
		defaultOpen,
		onOpenChange: (nextOpen, eventDetails) => handleOpenChange(nextOpen, eventDetails),
		onOpenChangeComplete: onOpenChangeCompleteProp,
		actionsRef: props.actionsRef
	}, (initialState, defaultPopupId) => new ComboboxStore({
		...createInitialPopupStoreState(defaultPopupId),
		...initialState,
		...rootValues,
		labelId: void 0,
		forceMounted: false,
		activeIndex: null,
		selectedIndex: null,
		listProps: {},
		inputProps: {},
		itemRoot: {
			props: EMPTY_OBJECT,
			id,
			selectionMode,
			disabled,
			readOnly,
			isItemEqualToValue
		},
		listElement: null,
		popupElementId: void 0,
		triggerElement: null,
		inputElement: null,
		inputGroupElement: null,
		popupSide: null,
		openMethod: null,
		inputInsidePopup: true,
		inputOwnsFormValue: selectionMode === "none",
		instantType: void 0,
		adaptiveOrigin: void 0
	}, {
		...createPopupStoreContext(),
		handleUnmount: NOOP,
		setInputValue: NOOP,
		setSelectedValue: NOOP,
		setIndices: NOOP,
		handleSelection: NOOP,
		forceMount: NOOP,
		requestSubmit: NOOP,
		listRef,
		labelsRef,
		popupRef,
		emptyRef,
		inputRef,
		startDismissRef,
		endDismissRef,
		chipsContainerRef,
		clearRef,
		valuesRef,
		pointerDownItemRef,
		selectionEventRef
	}, selectors), animatedPopupRef);
	const isGrouped = isGroupedItems(items);
	const query = !open && closeQuery !== null ? closeQuery : String(inputValue).trim();
	const selectedLabelString = single ? stringifyValueLabel(selectedValue) : "";
	const shouldBypassFiltering = single && !queryChangedAfterOpen && query !== "" && matchesSelectedLabel(collatorFilter, selectedLabelString, query);
	const inputQuery = filterQueryProp ?? query;
	const filterQuery = shouldBypassFiltering ? "" : inputQuery;
	const shouldIgnoreExternalFiltering = hasItems && hasFilteredItemsProp && shouldBypassFiltering && (!collection || collection.hasValue(selectedValue, isItemEqualToValue));
	const flatItems = React$1.useMemo(() => items ? flattenLeafItems(items) : EMPTY_ARRAY, [items]);
	const filteredItems = React$1.useMemo(() => {
		if (filteredItemsProp && !shouldIgnoreExternalFiltering) return filteredItemsProp;
		if (!items) return EMPTY_ARRAY;
		if (isGrouped) {
			const groupedItems = items;
			const resultingGroups = [];
			let currentCount = 0;
			for (const group of groupedItems) {
				if (limit > -1 && currentCount >= limit) break;
				const remainingLimit = limit > -1 ? limit - currentCount : Infinity;
				const itemsToTake = filterQuery === "" ? group.items.slice(0, remainingLimit) : [];
				if (filterQuery !== "") for (const item of group.items) {
					if (itemsToTake.length >= remainingLimit) break;
					if (filter(item, filterQuery, filterItemToString)) itemsToTake.push(item);
				}
				if (itemsToTake.length > 0) {
					const newGroup = {
						...group,
						items: itemsToTake
					};
					resultingGroups.push(newGroup);
					currentCount += itemsToTake.length;
				}
			}
			return resultingGroups;
		}
		if (filterQuery === "") return limit > -1 ? flatItems.slice(0, limit) : flatItems;
		const limitedItems = [];
		for (const item of flatItems) {
			if (limit > -1 && limitedItems.length >= limit) break;
			if (filter(item, filterQuery, filterItemToString)) limitedItems.push(item);
		}
		return limitedItems;
	}, [
		filteredItemsProp,
		shouldIgnoreExternalFiltering,
		items,
		isGrouped,
		filterQuery,
		limit,
		filter,
		filterItemToString,
		flatItems
	]);
	/**
	* The filtered items flattened across groups and projected to their selection values.
	*/
	const flatFilteredValues = React$1.useMemo(() => {
		if (externalWindow && filteredItems === filteredItemsProp) return externalWindow.values;
		const flat = flattenLeafItems(filteredItems);
		return itemToValue ? flat.map((item) => itemToValue(item)) : flat;
	}, [
		filteredItems,
		filteredItemsProp,
		externalWindow,
		itemToValue
	]);
	useOnFirstRender(() => {
		if (inlineProp && open && hasItems && selectionMode !== "none") store.set("selectedIndex", findSelectionIndex(flatFilteredValues, selectedValue, isItemEqualToValue, multiple));
	});
	const fieldRawValue = selectionMode === "none" ? inputValue : selectedValue;
	const fieldStringValue = React$1.useMemo(() => {
		if (selectionMode === "none") return fieldRawValue;
		if (Array.isArray(selectedValue)) return selectedValue.map((value) => stringifyAsValue(value, itemToStringValue));
		return stringifyAsValue(selectedValue, itemToStringValue);
	}, [
		fieldRawValue,
		itemToStringValue,
		selectionMode,
		selectedValue
	]);
	const activeIndex = store.useState("activeIndex");
	const selectedIndex = store.useState("selectedIndex");
	const positionerElement = store.useState("positionerElement");
	const listElement = store.useState("listElement");
	const triggerElement = store.useState("triggerElement");
	const inputElement = store.useState("inputElement");
	const inputGroupElement = store.useState("inputGroupElement");
	const inline = store.useState("inline");
	const inputInsidePopup = store.useState("inputInsidePopup");
	const inputOwnsFormValue = store.useState("inputOwnsFormValue");
	const inputTracksSelection = single && !hasInputValue && !inputInsidePopup;
	const syncLabelOnItemsChange = inputTracksSelection && !queryChangedAfterOpen;
	const listQuery = hasItemData && (open || inline) ? syncLabelOnItemsChange ? selectedLabelString : inputQuery : null;
	const inputMatchesSelectedValue = single && !inputInsidePopup && inputValue === selectedLabelString;
	const triggerRef = useValueAsRef(triggerElement);
	const { openMethod, triggerProps } = useOpenInteractionType(open);
	const getStringifiedValueForForm = useStableCallback(() => fieldStringValue);
	useRegisterFieldControl(inputInsidePopup ? triggerRef : inputRef, id, fieldRawValue, getStringifiedValueForForm, !disabled, nameProp);
	const forceMount = useStableCallback(() => {
		if (items) labelsRef.current = flatFilteredValues.map(stringifyValueLabel);
		else store.set("forceMounted", true);
	});
	/**
	* Emits `onItemHighlighted` for the item at `index`, or clears the highlight when `index` is `-1`
	* (a no-op if nothing was highlighted). Omit `type` when reindexing to preserve the
	* navigation choice; highlights without an event are reported as `none`.
	*/
	function emitHighlight(value, index, type, event) {
		if (index === -1 && lastHighlight.index === -1) return;
		lastHighlight.value = value;
		lastHighlight.index = index;
		if (type !== void 0) {
			lastHighlight.pointer = type === pointer;
			lastHighlight.query = index === -1 || type === "none" ? null : listQuery;
			lastHighlight.selection = selectedValue;
		}
		const reason = event && type ? type : none;
		const onInlineHighlight = lastHighlight.pointer ? void 0 : props.onInlineHighlight;
		props.onItemHighlighted?.(value, createGenericEventDetails(reason, event, { index }));
		onInlineHighlight?.(value);
	}
	const setIndices = useStableCallback((options) => {
		const update = {};
		if (options.activeIndex !== void 0) update.activeIndex = options.activeIndex;
		if (options.selectedIndex !== void 0) update.selectedIndex = options.selectedIndex;
		store.update(update);
		const activeIndexOption = options.activeIndex;
		if (activeIndexOption === void 0) return;
		emitHighlight(activeIndexOption === null ? void 0 : valuesRef.current[activeIndexOption], activeIndexOption ?? -1, options.type || "none", options.event);
	});
	const setInputValue = useStableCallback((next, eventDetails) => {
		props.onInputValueChange?.(next, eventDetails);
		if (eventDetails.isCanceled) return;
		hadInputClearRef.current = eventDetails.reason === inputClear;
		if (eventDetails.reason === "input-change") {
			if (open && closeQuery !== null) setCloseQuery(null);
			const event = eventDetails.event;
			const inputType = event.inputType;
			if (event.type === "compositionend" || inputType != null && inputType !== "" && inputType !== "insertReplacementText") {
				const hasQuery = next.trim() !== "";
				if (hasQuery) setQueryChangedAfterOpen(true);
				pendingQueryHighlightRef.current = { hasQuery };
				const list = store.state.listElement;
				if (!store.state.virtualized && list) {
					const popup = popupRef.current;
					for (const ancestor of getOverflowAncestors(list.firstElementChild ?? list)) {
						if (!isHTMLElement(ancestor) || (popup ? !contains(popup, ancestor) : ancestor.getAttribute("role") === "dialog")) break;
						if (isScrollableY(ancestor)) {
							ancestor.scrollTop = 0;
							break;
						}
					}
				}
				if (hasQuery && autoHighlightMode && store.state.activeIndex == null && (open || inline)) store.set("activeIndex", 0);
			}
		} else if (eventDetails.reason === "input-clear" && next === "" && store.state.inputInsidePopup) pendingQueryHighlightRef.current = {
			hasQuery: false,
			selection: true
		};
		setInputValueUnwrapped(next);
	});
	const handleInterruptedReopen = useStableCallback((isInputChange) => {
		const clearsPendingInput = !isInputChange && inputInsidePopup && !inline && inputValue !== "" && (String(inputValue).trim() === closeQuery || inputValue === selectedLabelString);
		if (!isInputChange && (clearsPendingInput || inputValue === "" || inputMatchesSelectedValue)) setQueryChangedAfterOpen(false);
		setCloseQuery(null);
		if (clearsPendingInput) setInputValue("", createChangeEventDetails(inputClear));
	});
	const handleOpenChange = useStableCallback((nextOpen, eventDetails) => {
		if (eventDetails.reason === "escape-key" && hasItems && flatFilteredValues.length === 0 && !emptyRef.current) eventDetails.allowPropagation();
		props.onOpenChange?.(nextOpen, eventDetails);
		if (pendingQueryHighlightRef.current?.hasQuery && eventDetails.reason === "input-change" === eventDetails.isCanceled) pendingQueryHighlightRef.current = null;
		if (eventDetails.isCanceled) return;
		lastHighlight.openedByKey = nextOpen && eventDetails.reason === "list-navigation";
		if (nextOpen && closeQuery !== null) handleInterruptedReopen(eventDetails.reason === inputChange);
		if (!nextOpen && queryChangedAfterOpen) {
			if (single) {
				if (!inline) setCloseQuery(query);
				if (query === "") setQueryChangedAfterOpen(false);
			} else if (multiple) {
				if (!inline) setCloseQuery(query);
				if (inputInsidePopup) setIndices({ activeIndex: null });
				if (!inputInsidePopup || inline) setInputValue("", createChangeEventDetails(inputClear, eventDetails.event, void 0, { isItemPress: eventDetails.reason === itemPress }));
			}
		}
		if (!nextOpen && inputInsidePopup && (eventDetails.reason === "focus-out" || eventDetails.reason === "outside-press")) {
			setTouched(true);
			setFocused(false);
			if (validationMode === "onBlur") {
				const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
				validation.commit(valueToValidate);
			}
		}
	});
	const setSelectedValue = useStableCallback((nextValue, eventDetails) => {
		onSelectedValueChange?.(nextValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setSelectedValueUnwrapped(nextValue);
		if (selectionMode === "none" && popupRef.current && fillInputOnItemPress || single && !store.state.inputInsidePopup) setInputValue(stringifyValueLabel(nextValue), createChangeEventDetails(eventDetails.reason, eventDetails.event));
	});
	const handleSelection = useStableCallback((event, itemValue) => {
		const targetEl = getTarget(event);
		const overrideEvent = selectionEventRef.current ?? event;
		selectionEventRef.current = null;
		const eventDetails = createChangeEventDetails(itemPress, overrideEvent);
		const href = closest(targetEl, "a")?.getAttribute("href");
		if (href) {
			if (href.startsWith("#")) store.setOpen(false, eventDetails);
			return;
		}
		if (multiple) {
			const currentSelectedValue = Array.isArray(selectedValue) ? selectedValue : [];
			const isCurrentlySelected = selectedValueIncludes(currentSelectedValue, itemValue, isItemEqualToValue);
			const nextValue = isCurrentlySelected ? removeItem(currentSelectedValue, itemValue, isItemEqualToValue) : [...currentSelectedValue, itemValue];
			setSelectedValue(nextValue, eventDetails);
			if (eventDetails.isCanceled) return;
			if (!(inputRef.current ? inputRef.current.value.trim() !== "" : false)) return;
			if (store.state.inputInsidePopup) {
				setInputValue("", createChangeEventDetails(inputClear, eventDetails.event, void 0, { isItemPress: true }));
				const pendingHighlight = pendingQueryHighlightRef.current;
				if (pendingHighlight && !isCurrentlySelected) pendingHighlight.toggledValue = itemValue;
			} else store.setOpen(false, eventDetails);
		} else {
			setSelectedValue(itemValue, eventDetails);
			if (eventDetails.isCanceled) return;
			store.setOpen(false, eventDetails);
		}
	});
	const requestSubmit = useStableCallback(() => {
		const formElement = hiddenInputElementRef.current?.form ?? store.state.inputElement?.form;
		if (formElement && typeof formElement.requestSubmit === "function") formElement.requestSubmit();
	});
	const handleUnmount = useStableCallback(() => {
		setQueryChangedAfterOpen(false);
		setCloseQuery(null);
		if (selectionMode === "none") setIndices({
			activeIndex: null,
			selectedIndex: null
		});
		else setIndices({ activeIndex: null });
		if (single || multiple && !hadInputClearRef.current) {
			const stringVal = single && !store.state.inputInsidePopup ? stringifyValueLabel(selectedValue) : "";
			if (inputRef.current && inputRef.current.value !== stringVal) setInputValue(stringVal, createChangeEventDetails(stringVal === "" ? inputClear : none));
		}
	});
	const resolvedPopupRef = React$1.useMemo(() => {
		if (inline && positionerElement) return { current: closest(positionerElement, "[role=\"dialog\"]") };
		return popupRef;
	}, [inline, positionerElement]);
	useIsoLayoutEffect(() => {
		animatedPopupRef.target = resolvedPopupRef;
	}, [animatedPopupRef, resolvedPopupRef]);
	useIsoLayoutEffect(function syncSelectedIndex() {
		const closeQueryReleased = previousCloseQueryRef.current !== null && closeQuery === null;
		previousCloseQueryRef.current = closeQuery;
		if (open && (!closeQueryReleased || !hasItems)) return;
		if (!open) pointerDownItemRef.current = null;
		if (selectionMode === "none") return;
		const registry = hasItems ? flatFilteredValues : valuesRef.current;
		setIndices({ selectedIndex: findSelectionIndex(registry, selectedValue, isItemEqualToValue, multiple) });
	}, [
		open,
		closeQuery,
		selectedValue,
		selectionMode,
		multiple,
		hasItems,
		flatFilteredValues,
		isItemEqualToValue,
		setIndices
	]);
	useIsoLayoutEffect(() => {
		if (items) {
			valuesRef.current = flatFilteredValues;
			listRef.current.length = flatFilteredValues.length;
		}
	}, [items, flatFilteredValues]);
	useIsoLayoutEffect(() => {
		if (!open && pendingQueryHighlightRef.current?.hasQuery) pendingQueryHighlightRef.current = null;
	}, [open]);
	const syncHighlight = useStableCallback(() => {
		if (lastHighlight.query !== listQuery || pendingQueryHighlightRef.current) lastHighlight.query = null;
		if (!open && inline && resolvedPopupRef.current) {
			lastHighlight.query = null;
			pendingQueryHighlightRef.current = null;
			return;
		}
		const candidateItems = hasItemData ? flatFilteredValues : valuesRef.current;
		const pendingHighlight = pendingQueryHighlightRef.current;
		if (pendingHighlight) {
			const listIsNavigable = open || inline || store.state.positionerElement?.hidden === false;
			if (pendingHighlight.hasQuery) {
				const input = inputRef.current;
				if (!autoHighlightMode || String(inputValue).trim() === "" || inline && autoHighlightMode !== "always" && (!input || activeElement(input.ownerDocument) !== input)) pendingQueryHighlightRef.current = null;
				else if (listIsNavigable && (candidateItems[0] !== void 0 || !hasItemData)) {
					store.set("activeIndex", 0);
					pendingQueryHighlightRef.current = null;
				}
			} else if (String(inputValue).trim() === "") {
				pendingQueryHighlightRef.current = null;
				if (listIsNavigable) {
					const clearedBySelection = pendingHighlight.selection;
					if (autoHighlightMode === "always" && !clearedBySelection && store.state.selectionMode === "none") store.set("activeIndex", 0);
					queueMicrotask(() => {
						if (!store.select("open") && (!store.state.inline || resolvedPopupRef.current) || inputRef.current && inputRef.current.value.trim() !== "") return;
						const currentSelectedValue = store.state.selectedValue;
						const isMultiple = store.state.selectionMode === "multiple";
						if (isMultiple && Array.isArray(currentSelectedValue) ? currentSelectedValue.length > 0 : store.state.selectionMode !== "none" && currentSelectedValue != null) {
							const registry = hasItemData ? flatFilteredValues : valuesRef.current;
							const toggledIndex = findItemIndex(registry, pendingHighlight.toggledValue, store.state.isItemEqualToValue);
							store.set("activeIndex", toggledIndex !== -1 ? toggledIndex : findSelectionIndex(registry, currentSelectedValue, store.state.isItemEqualToValue, isMultiple));
						} else if (clearedBySelection) store.set("activeIndex", null);
						else if (autoHighlightMode === "always") store.set("activeIndex", 0);
					});
				}
			}
		}
		if (!open && !inline) return;
		const storeActiveIndex = store.state.activeIndex;
		if (storeActiveIndex == null) {
			if (autoHighlightMode === "always" && candidateItems.length > 0) {
				store.set("activeIndex", 0);
				return;
			}
			emitHighlight(void 0, -1, none);
			return;
		}
		const itemValue = candidateItems[storeActiveIndex];
		const previousValue = lastHighlight.value;
		const isSameItem = compareItemEquality(itemValue, previousValue, isItemEqualToValue);
		if (lastHighlight.query !== null && previousValue !== void 0 && lastHighlight.index === storeActiveIndex && !isSameItem) {
			const newIndex = findItemIndex(flatFilteredValues, previousValue, isItemEqualToValue);
			if (newIndex !== -1) {
				store.set("activeIndex", newIndex);
				emitHighlight(flatFilteredValues[newIndex], newIndex);
				return;
			}
		}
		if (storeActiveIndex >= candidateItems.length) {
			emitHighlight(void 0, -1, none);
			store.set("activeIndex", null);
			return;
		}
		if (lastHighlight.index !== storeActiveIndex || !isSameItem) emitHighlight(itemValue, storeActiveIndex, none);
	});
	useIsoLayoutEffect(syncHighlight, [
		activeIndex,
		autoHighlightMode,
		syncHighlight,
		lastHighlight,
		listQuery,
		hasItemData,
		flatFilteredValues,
		inline,
		open,
		resolvedPopupRef,
		store,
		inputValue
	]);
	useIsoLayoutEffect(() => {
		if (selectionMode === "none") {
			setFilled(String(inputValue) !== "");
			return;
		}
		setFilled(multiple ? Array.isArray(selectedValue) && selectedValue.length > 0 : selectedValue != null);
	}, [
		setFilled,
		selectionMode,
		inputValue,
		selectedValue,
		multiple
	]);
	React$1.useEffect(() => {
		if (hasItems && autoHighlightMode && flatFilteredValues.length === 0) setIndices({ activeIndex: null });
	}, [
		hasItems,
		autoHighlightMode,
		flatFilteredValues.length,
		setIndices
	]);
	function handleQueryChanged() {
		if (open && query !== "" && query !== String(initialDefaultInputValue) && !inputMatchesSelectedValue) setQueryChangedAfterOpen(true);
	}
	function handleOpenChanged() {
		if (open && closeQuery !== null) handleInterruptedReopen(false);
	}
	let syncedSelectedLabel = false;
	function syncInputToSelectedLabel() {
		if (!syncedSelectedLabel && inputValue !== selectedLabelString) {
			syncedSelectedLabel = true;
			setInputValue(selectedLabelString, createChangeEventDetails(none));
		}
	}
	function handleSelectedValueChanged() {
		if (selectionMode === "none") return;
		clearErrors(name);
		setDirty(isSelectedValueDirty(selectedValue, validityData.initialValue, isItemEqualToValue));
		validation.change(selectedValue);
		if (inputTracksSelection) syncInputToSelectedLabel();
	}
	function syncInputAfterItemsOrLabelChange() {
		if (syncLabelOnItemsChange) syncInputToSelectedLabel();
	}
	function handleInputValueChanged() {
		if (selectionMode !== "none") return;
		clearErrors(name);
		setDirty(inputValue !== validityData.initialValue);
		validation.change(inputValue);
	}
	useValueChanged(query, handleQueryChanged);
	useValueChanged(open, handleOpenChanged);
	useValueChanged(selectedValue, handleSelectedValueChanged);
	useValueChanged(selectedLabelString, syncInputAfterItemsOrLabelChange);
	useValueChanged(items, syncInputAfterItemsOrLabelChange);
	useValueChanged(inputValue, handleInputValueChanged);
	const ariaHasPopup = grid ? "grid" : "listbox";
	const expanded = open || inline;
	const ariaExpanded = expanded ? "true" : "false";
	const ariaControls = expanded ? listElement?.id : void 0;
	const role = React$1.useMemo(() => {
		const isPlainInput = inputElement?.tagName === "INPUT";
		const shouldTreatAsInput = inputElement == null || isPlainInput;
		const shouldApplyAria = shouldTreatAsInput || expanded;
		const reference = shouldTreatAsInput ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		if (shouldApplyAria) {
			reference.role = "combobox";
			reference["aria-expanded"] = ariaExpanded;
			reference["aria-haspopup"] = ariaHasPopup;
			reference["aria-controls"] = ariaControls;
			reference["aria-autocomplete"] = readOnly ? "none" : autoComplete;
		}
		return {
			reference,
			floating: { role: "presentation" }
		};
	}, [
		inputElement,
		expanded,
		ariaExpanded,
		ariaHasPopup,
		ariaControls,
		autoComplete,
		readOnly
	]);
	const click = useClick(store.interactions, {
		enabled: !disabled && openOnInputClick,
		event: "mousedown-only",
		toggle: false,
		touchOpenDelay: inputInsidePopup ? 0 : 100,
		reason: inputPress
	});
	const dismiss = useDismiss(store.interactions, {
		enabled: !disabled && !inline,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: inline ? true : void 0,
		outsidePress(event) {
			const target = getTarget(event);
			return !contains(triggerElement, target) && !contains(clearRef.current, target) && !contains(chipsContainerRef.current, target) && !contains(inputGroupElement, target);
		}
	});
	const listNavigation$1 = useListNavigation(store.interactions, {
		enabled: !disabled,
		id,
		listRef,
		activeIndex,
		selectedIndex,
		virtual: true,
		loopFocus,
		allowEscape: loopFocus && !autoHighlightMode,
		focusItemOnOpen: queryChangedAfterOpen || selectionMode === "none" && !autoHighlightMode ? false : "auto",
		focusItemOnHover: highlightItemOnHover,
		resetOnPointerLeave: !keepHighlight,
		orientation: grid ? "horizontal" : void 0,
		rtl: direction === "rtl",
		disabledIndices: EMPTY_ARRAY,
		grid: grid ? gridNavigation : void 0,
		onNavigate(nextActiveIndex, event) {
			if (!event && !open && !(inline && nextActiveIndex === null) || !open && transitionStatus === "ending") return;
			const openedByKey = lastHighlight.openedByKey;
			lastHighlight.openedByKey = false;
			const previousSelection = lastHighlight.selection;
			if (!event && nextActiveIndex !== null && lastHighlight.query !== null && (Object.is(previousSelection, selectedValue) || (multiple ? !isSelectedValueDirty(selectedValue, previousSelection, isItemEqualToValue) : compareItemEquality(selectedValue, previousSelection, isItemEqualToValue)))) return;
			setIndices({
				activeIndex: nextActiveIndex,
				type: openedByKey && !event ? keyboard : getHighlightReason(event),
				event: event?.nativeEvent
			});
		}
	});
	const inputProps = React$1.useMemo(() => mergeProps(listNavigation$1.reference, { onKeyDown(event) {
		if (grid && store.state.activeIndex == null && (event.key === "ArrowLeft" || event.key === "ArrowRight")) event.preventBaseUIHandler();
	} }, dismiss.reference, click.reference, role.reference), [
		listNavigation$1.reference,
		dismiss.reference,
		click.reference,
		role.reference,
		grid,
		store
	]);
	const popupProps = React$1.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, dismiss.floating), [dismiss.floating]);
	const listProps = React$1.useMemo(() => mergeProps(listNavigation$1.floating, role.floating), [listNavigation$1.floating, role.floating]);
	const itemRoot = React$1.useMemo(() => {
		const listNavigationItemProps = listNavigation$1.item;
		return {
			props: listNavigationItemProps ? {
				...listNavigationItemProps,
				onFocus: void 0
			} : EMPTY_OBJECT,
			id,
			selectionMode,
			disabled,
			readOnly,
			isItemEqualToValue
		};
	}, [
		listNavigation$1.item,
		id,
		selectionMode,
		disabled,
		readOnly,
		isItemEqualToValue
	]);
	store.useContextCallback("handleUnmount", handleUnmount);
	store.useContextCallback("setInputValue", setInputValue);
	store.useContextCallback("setSelectedValue", setSelectedValue);
	store.useContextCallback("setIndices", setIndices);
	store.useContextCallback("handleSelection", handleSelection);
	store.useContextCallback("forceMount", forceMount);
	store.useContextCallback("requestSubmit", requestSubmit);
	const propBags = {
		popupProps,
		listProps,
		inputProps,
		activeTriggerProps: triggerProps,
		itemRoot
	};
	useOnFirstRender(() => {
		store.update(propBags);
	});
	const syncedValues = {
		...rootValues,
		...propBags,
		openMethod
	};
	useIsoLayoutEffect(() => {
		store.update({
			...syncedValues,
			inputOwnsFormValue: selectionMode === "none" && (inlineProp || !store.state.inputInsidePopup)
		});
	}, [store, ...Object.values(syncedValues)]);
	const hiddenInputRef = useMergedRefs(inputRefProp, validation.inputRef, hiddenInputElementRef);
	const itemsContextValue = React$1.useMemo(() => ({
		hasItems,
		filteredItems,
		flatFilteredValues
	}), [
		hasItems,
		filteredItems,
		flatFilteredValues
	]);
	const serializedValue = React$1.useMemo(() => {
		if (Array.isArray(fieldRawValue)) return "";
		return stringifyAsValue(fieldRawValue, itemToStringValue);
	}, [fieldRawValue, itemToStringValue]);
	const hasMultipleSelection = multiple && Array.isArray(selectedValue) && selectedValue.length > 0;
	const hiddenInputOwnsValue = !multiple && !(selectionMode === "none" && inputOwnsFormValue);
	const hiddenInputName = hiddenInputOwnsValue ? name : void 0;
	const hiddenInputs = React$1.useMemo(() => {
		if (!multiple || !Array.isArray(selectedValue) || !name) return null;
		return selectedValue.map((value) => {
			const currentSerializedValue = stringifyAsValue(value, itemToStringValue);
			return /*#__PURE__*/ jsx("input", {
				type: "hidden",
				form,
				name,
				value: currentSerializedValue,
				disabled
			}, currentSerializedValue);
		});
	}, [
		multiple,
		selectedValue,
		form,
		name,
		itemToStringValue,
		disabled
	]);
	const children = /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		props.children,
		/*#__PURE__*/ jsx("input", {
			...validation.getValidationProps(disabled, {
				onFocus() {
					if (inputInsidePopup) {
						triggerElement?.focus();
						return;
					}
					(inputRef.current || triggerElement)?.focus();
				},
				onChange(event) {
					if (!hiddenInputOwnsValue || event.nativeEvent.defaultPrevented || disabled || readOnly) return;
					const nextValue = event.currentTarget.value;
					const nextValueLower = nextValue.toLowerCase();
					const details = createChangeEventDetails(none, event.nativeEvent);
					const findSerializedMatchIndex = () => valuesRef.current.findIndex((candidate) => stringifyAsValue(candidate, itemToStringValue).toLowerCase() === nextValueLower || stringifyValueLabel(candidate).toLowerCase() === nextValueLower);
					function handleChange() {
						if (selectionMode === "none") {
							setInputValue(nextValue, details);
							return;
						}
						let matchingIndex = findSerializedMatchIndex();
						if (matchingIndex === -1) matchingIndex = valuesRef.current.findIndex((_, index) => {
							const renderedLabel = labelsRef.current[index];
							return renderedLabel != null && renderedLabel.toLowerCase() === nextValueLower;
						});
						const matchingValue = valuesRef.current[matchingIndex];
						if (matchingValue != null) setSelectedValue(matchingValue, details);
					}
					if (single) {
						forceMount();
						if (items && findSerializedMatchIndex() === -1) store.set("forceMounted", true);
					}
					queueMicrotask(handleChange);
				}
			}),
			id: id && hiddenInputName == null ? `${id}-hidden-input` : void 0,
			form,
			name: hiddenInputName,
			type: getHiddenInputType(setValidityData !== NOOP, name, formAutoComplete, required, inputRefProp),
			autoComplete: formAutoComplete,
			disabled,
			required: required && !hasMultipleSelection,
			readOnly,
			value: serializedValue,
			ref: hiddenInputRef,
			style: hiddenInputName ? visuallyHiddenInput : visuallyHiddenInputPinned,
			onInvalid: handleHiddenInputInvalid,
			tabIndex: -1,
			"aria-hidden": true,
			suppressHydrationWarning: true
		}),
		hiddenInputs
	] });
	return /*#__PURE__*/ jsx(ComboboxRootContext.Provider, {
		value: store,
		children: /*#__PURE__*/ jsx(ComboboxHasItemsContext.Provider, {
			value: hasItems,
			children: /*#__PURE__*/ jsx(ComboboxDerivedItemsContext.Provider, {
				value: itemsContextValue,
				children: /*#__PURE__*/ jsx(ComboboxInputValueContext.Provider, {
					value: inputValue,
					children: /*#__PURE__*/ jsx(ComboboxDisabledContext.Provider, {
						value: disabled,
						children
					})
				})
			})
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/input/ComboboxInputDataAttributes.mjs
var ComboboxInputDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	listEmpty: () => listEmpty,
	popupOpen: () => popupOpen,
	popupSide: () => popupSide,
	pressed: () => pressed,
	readonly: () => readonly,
	required: () => required,
	touched: () => touched,
	valid: () => valid
});
/**
* Present when the corresponding popup is open.
*/
const popupOpen = popupOpen$1;
/**
* Present when the input is pressed.
*/
const pressed = pressed$1;
/**
* Present when the component is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the component is readonly.
*/
const readonly = "data-readonly";
/**
* Indicates which side the corresponding popup is positioned relative to its anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null}
*/
const popupSide = "data-popup-side";
/**
* Present when the component is required.
*/
const required = "data-required";
/**
* Present when the component is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the component is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the component has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the component's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the component has a value (when wrapped in Field.Root).
*/
const filled = "data-filled";
/**
* Present when the input is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
/**
* Present when the corresponding items list is empty.
*/
const listEmpty = "data-list-empty";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/utils/stateAttributesMapping.mjs
const triggerStateAttributesMapping = {
	...pressableTriggerOpenStateMapping,
	...fieldValidityMapping,
	popupSide: (side) => side ? { [popupSide]: side } : null,
	listEmpty: (empty) => empty ? { [listEmpty]: "" } : null
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/chips/ComboboxChipsContext.mjs
/**
* The rendered chip elements.
*/
const ComboboxChipsContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxChipsContext.displayName = "ComboboxChipsContext";
function useComboboxChipsContext() {
	return React$1.useContext(ComboboxChipsContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
const ComboboxPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxPositionerContext.displayName = "ComboboxPositionerContext";
function useComboboxPositionerContext(optional) {
	const context = React$1.useContext(ComboboxPositionerContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(21, "<Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component"));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
/**
* @internal
*/
const ComboboxInternalDismissButton = /*#__PURE__*/ React$1.forwardRef(function ComboboxInternalDismissButton(_, forwardedRef) {
	const store = useComboboxRootContext();
	const { buttonRef, getButtonProps } = useButton({ native: false });
	const mergedRef = useMergedRefs(forwardedRef, buttonRef);
	function handleDismiss(event) {
		store.setOpen(false, createChangeEventDetails(closePress, event.nativeEvent, event.currentTarget));
	}
	const dismissProps = getButtonProps({ onClick: handleDismiss });
	return /*#__PURE__*/ jsx("span", {
		ref: mergedRef,
		...dismissProps,
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: visuallyHiddenInput
	});
});
ComboboxInternalDismissButton.displayName = "ComboboxInternalDismissButton";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/utils/parts.mjs
/**
* The popup side is only meaningful while the positioner is mounted, as the store retains the
* last resolved side after the popup unmounts.
*/
function usePopupSide(store) {
	const mounted = store.useState("mounted");
	const popupSide = store.useState("popupSide");
	const positionerElement = store.useState("positionerElement");
	return mounted && positionerElement ? popupSide : null;
}
/**
* Whether the filtered list has no items to show.
*/
function useListEmpty() {
	return useComboboxDerivedItemsContext().filteredItems.length === 0;
}
/**
* The arrow keys that move the chip highlight backwards and forwards, in that order.
*/
function getChipNavigationKeys(direction) {
	return direction === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
/**
* Where the highlight lands once the chip at `index` is removed, or `undefined` for no highlight.
*/
function getIndexAfterChipRemoval(index, chipCount) {
	const nextIndex = index >= chipCount - 1 ? chipCount - 2 : index;
	return nextIndex >= 0 ? nextIndex : void 0;
}
/**
* Commits the highlighted item by clicking it, tagging the originating event so the item's
* handler can attribute the selection to it.
*/
function clickHighlightedItem(store, activeIndex, nativeEvent) {
	const listItem = store.context.listRef.current[activeIndex];
	if (listItem) {
		store.context.selectionEventRef.current = nativeEvent;
		listItem.click();
		store.context.selectionEventRef.current = null;
	}
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
/**
* A text input to search for items in the list.
* Renders an `<input>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxInput = /*#__PURE__*/ React$1.forwardRef(function ComboboxInput(componentProps, forwardedRef) {
	const { render, className, disabled: disabledProp = false, id: idProp, style, ...elementProps } = componentProps;
	const { state: fieldState, disabled: fieldDisabled, setTouched, validationMode, validation } = useFieldRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const chipsRef = useComboboxChipsContext();
	const positioning = useComboboxPositionerContext(true);
	const hasPositionerParent = Boolean(positioning);
	const store = useComboboxRootContext();
	const inputValue = useComboboxInputValueContext();
	const direction = useDirection();
	const required = store.useState("required");
	const comboboxDisabled = useComboboxDisabledContext();
	const readOnly = store.useState("readOnly");
	const name = store.useState("name");
	const form = store.useState("form");
	const selectionMode = store.useState("selectionMode");
	const autoHighlightMode = store.useState("autoHighlight");
	const inputProps = store.useState("inputProps");
	const triggerProps = store.useState("triggerProps", true);
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const selectedValue = store.useState("selectedValue");
	const rootId = store.useState("id");
	const inline = store.useState("inline");
	const modal = store.useState("modal");
	const autoHighlightEnabled = Boolean(autoHighlightMode);
	const popupSide = usePopupSide(store);
	const disabled = fieldDisabled || comboboxDisabled || disabledProp;
	const listEmpty = useListEmpty();
	const setFocused = useSetFieldFocused(disabled, store.context.inputRef);
	const isInsidePopup = hasPositionerParent || inline;
	const focusManagerModal = !isInsidePopup || modal;
	const id = useBaseUiId(idProp ?? (!isInsidePopup ? rootId : void 0));
	const fieldStateForInput = hasPositionerParent ? DEFAULT_FIELD_STATE_ATTRIBUTES : fieldState;
	const [composingValue, setComposingValue] = React$1.useState(null);
	const isComposingRef = React$1.useRef(false);
	const lastActiveIndexRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		if (!open) lastActiveIndexRef.current = null;
	}, [open]);
	const inputOwnsFormValue = selectionMode === "none" && !hasPositionerParent;
	const setInputElement = useStableCallback((element) => {
		const nextIsInsidePopup = hasPositionerParent || store.state.inline;
		if (nextIsInsidePopup && !store.state.hasInputValue) store.context.setInputValue("", createChangeEventDetails(none));
		store.update({
			inputElement: element,
			inputInsidePopup: nextIsInsidePopup,
			inputOwnsFormValue
		});
	});
	const validationProps = hasPositionerParent ? elementProps : validation.getValidationProps(disabled, elementProps);
	function clearHighlight(event) {
		store.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: getHighlightReason(event),
			event
		});
	}
	const state = {
		...fieldStateForInput,
		open,
		disabled,
		readOnly,
		popupSide,
		listEmpty
	};
	const element = useRenderElement("input", componentProps, {
		state,
		ref: [
			forwardedRef,
			store.context.inputRef,
			setInputElement
		],
		props: [
			inputProps,
			triggerProps,
			{
				value: composingValue ?? inputValue,
				"aria-readonly": readOnly || void 0,
				"aria-required": required || void 0,
				"aria-labelledby": fieldLabelId,
				disabled,
				readOnly,
				required: selectionMode === "none" ? required : void 0,
				form,
				...inputOwnsFormValue && name && { name },
				id,
				onFocus() {
					setFocused(true);
					if (!inline) return;
					const nextActiveIndex = lastActiveIndexRef.current;
					lastActiveIndexRef.current = null;
					if (nextActiveIndex == null || !Object.hasOwn(store.context.valuesRef.current, nextActiveIndex)) return;
					store.context.setIndices({ activeIndex: nextActiveIndex });
				},
				onBlur() {
					setTouched(true);
					setFocused(false);
					const activeIndex = store.state.activeIndex;
					if (inline && activeIndex !== null && autoHighlightMode !== "always") {
						lastActiveIndexRef.current = activeIndex;
						store.context.setIndices({ activeIndex: null });
					}
					if (validationMode === "onBlur") {
						const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
						validation.commit(valueToValidate);
					}
				},
				onCompositionStart(event) {
					if (android) return;
					isComposingRef.current = true;
					setComposingValue(event.currentTarget.value);
				},
				onCompositionEnd(event) {
					isComposingRef.current = false;
					const next = event.currentTarget.value;
					setComposingValue(null);
					store.context.setInputValue(next, createChangeEventDetails(inputChange, event.nativeEvent));
				},
				onChange(event) {
					const nativeEvent = event.nativeEvent;
					const inputType = nativeEvent.inputType;
					const autofillLikeInput = !inputType || inputType === "insertReplacementText";
					const shouldOpenOnInput = isComposingRef.current || !autofillLikeInput;
					function maybeOpenOnInput(trimmed) {
						if (readOnly || disabled || !trimmed || !shouldOpenOnInput) return;
						store.setOpen(true, createChangeEventDetails(inputChange, nativeEvent));
						if (!autoHighlightEnabled) clearHighlight(nativeEvent);
					}
					if (isComposingRef.current) {
						const nextVal = event.currentTarget.value;
						setComposingValue(nextVal);
						if (nextVal === "" && !store.state.openOnInputClick && !store.state.inputInsidePopup) store.setOpen(false, createChangeEventDetails(inputClear, nativeEvent));
						const trimmed = nextVal.trim();
						const shouldMaintainHighlight = autoHighlightEnabled && trimmed !== "";
						maybeOpenOnInput(trimmed);
						if (open && store.state.activeIndex !== null && !shouldMaintainHighlight) clearHighlight(nativeEvent);
						return;
					}
					const inputChangeDetails = createChangeEventDetails(inputChange, nativeEvent);
					store.context.setInputValue(event.currentTarget.value, inputChangeDetails);
					if (inputChangeDetails.isCanceled) return;
					const empty = event.currentTarget.value === "";
					const clearDetails = createChangeEventDetails(inputClear, nativeEvent);
					if (empty && !store.state.inputInsidePopup) {
						if (selectionMode === "single") store.context.setSelectedValue(null, clearDetails);
						if (!store.state.openOnInputClick) store.setOpen(false, clearDetails);
					}
					maybeOpenOnInput(event.currentTarget.value.trim());
					if (open && store.state.activeIndex !== null && !autoHighlightEnabled) clearHighlight(nativeEvent);
				},
				onKeyDown(event) {
					if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
					if (disabled || readOnly) {
						if (readOnly && event.key === "Enter" && open && store.state.activeIndex !== null) stopEvent(event);
						return;
					}
					const input = event.currentTarget;
					const scrollAmount = input.scrollWidth - input.clientWidth;
					const isRTL = direction === "rtl";
					if (event.key === "Home") {
						stopEvent(event);
						const cursor = gecko && isRTL ? input.value.length : 0;
						input.setSelectionRange(cursor, cursor);
						input.scrollLeft = 0;
						return;
					}
					if (event.key === "End") {
						stopEvent(event);
						const cursor = gecko && isRTL ? 0 : input.value.length;
						input.setSelectionRange(cursor, cursor);
						input.scrollLeft = isRTL ? -scrollAmount : scrollAmount;
						return;
					}
					if (!mounted && event.key === "Escape") {
						const isClear = selectionMode === "multiple" && Array.isArray(selectedValue) ? selectedValue.length === 0 : selectedValue === null;
						const details = createChangeEventDetails(escapeKey, event.nativeEvent);
						const value = selectionMode === "multiple" ? [] : null;
						store.context.setInputValue("", details);
						store.context.setSelectedValue(value, details);
						if (!isClear && !store.state.inline && !details.isPropagationAllowed) event.stopPropagation();
						return;
					}
					if (chipsRef && event.key === "Backspace" && input.value === "" && Array.isArray(selectedValue) && selectedValue.length > 0) {
						const renderedChipsCount = chipsRef.current.length;
						const removalIndex = renderedChipsCount > 0 ? renderedChipsCount - 1 : selectedValue.length - 1;
						const newValue = selectedValue.filter((_, index) => index !== removalIndex);
						clearHighlight(event.nativeEvent);
						store.context.setSelectedValue(newValue, createChangeEventDetails(none, event.nativeEvent));
						return;
					}
					if (chipsRef && event.key === getChipNavigationKeys(direction)[0] && (input.selectionStart ?? 0) === 0 && selectedValue.length > 0) {
						event.preventDefault();
						chipsRef.current[chipsRef.current.length - 1]?.focus();
					}
					if (event.which === 229) return;
					if (event.key === " " && open && input.value === "") {
						stopEvent(event);
						if (store.state.activeIndex !== null) clickHighlightedItem(store, store.state.activeIndex, event.nativeEvent);
						return;
					}
					if (event.key === "Enter" && open) {
						const activeIndex = store.state.activeIndex;
						const nativeEvent = event.nativeEvent;
						if (activeIndex === null) {
							if (inline) return;
							store.setOpen(false, createChangeEventDetails(none, nativeEvent));
							return;
						}
						stopEvent(event);
						clickHighlightedItem(store, activeIndex, nativeEvent);
					}
				}
			},
			validationProps
		],
		stateAttributesMapping: triggerStateAttributesMapping
	});
	const renderedInput = hasPositionerParent ? /*#__PURE__*/ jsx(FieldRootContext.Provider, {
		value: DEFAULT_FIELD_ROOT_CONTEXT,
		children: element
	}) : element;
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [open && focusManagerModal && /*#__PURE__*/ jsx(ComboboxInternalDismissButton, { ref: store.context.startDismissRef }), renderedInput] });
});
ComboboxInput.displayName = "ComboboxInput";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
/**
* The items of the closest `Combobox.Group` that received `items`.
*/
const GroupCollectionContext = /*#__PURE__*/ React$1.createContext(null);
GroupCollectionContext.displayName = "GroupCollectionContext";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
/**
* Renders filtered list items.
* Doesn't render its own HTML element.
*
* If rendering a flat list, pass a function child to the `List` component instead, which implicitly wraps it.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
function ComboboxCollection(props) {
	const { children } = props;
	const { filteredItems } = useComboboxDerivedItemsContext();
	const itemsToRender = React$1.useContext(GroupCollectionContext) || filteredItems;
	return /*#__PURE__*/ jsx(React$1.Fragment, { children: itemsToRender.map(children) });
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
/**
* A list container for the items.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxList = /*#__PURE__*/ React$1.forwardRef(function ComboboxList(componentProps, forwardedRef) {
	var _ComboboxCollection;
	const { render, className, style, children, ...elementProps } = componentProps;
	const store = useComboboxRootContext();
	const hasPositionerContext = Boolean(useComboboxPositionerContext(true));
	const { filteredItems, hasItems } = useComboboxDerivedItemsContext();
	const selectionMode = store.useState("selectionMode");
	const grid = store.useState("grid");
	const readOnly = store.useState("readOnly");
	const listProps = store.useState("listProps");
	const virtualized = store.useState("virtualized");
	const forceMounted = store.useState("forceMounted");
	const multiple = selectionMode === "multiple";
	const empty = filteredItems.length === 0;
	const setPositionerElement = store.useStateSetter("positionerElement");
	const setListElement = store.useStateSetter("listElement");
	const resolvedChildren = React$1.useMemo(() => {
		if (typeof children === "function") return _ComboboxCollection || (_ComboboxCollection = /*#__PURE__*/ jsx(ComboboxCollection, { children }));
		return children;
	}, [children]);
	const state = { empty };
	const defaultPopupId = store.useState("defaultPopupId");
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			setListElement,
			hasPositionerContext ? null : setPositionerElement
		],
		props: [
			listProps,
			{
				children: resolvedChildren,
				tabIndex: -1,
				id: defaultPopupId,
				role: grid ? "grid" : "listbox",
				"aria-multiselectable": multiple ? "true" : void 0,
				"aria-readonly": !grid && readOnly ? true : void 0,
				onKeyDown(event) {
					if (store.state.disabled || store.state.readOnly) return;
					if (event.key === "Enter") {
						const activeIndex = store.state.activeIndex;
						if (activeIndex == null) return;
						stopEvent(event);
						clickHighlightedItem(store, activeIndex, event.nativeEvent);
					}
				}
			},
			elementProps
		]
	});
	if (virtualized) return element;
	const labelsRef = hasItems && !forceMounted ? void 0 : store.context.labelsRef;
	return /*#__PURE__*/ jsx(CompositeList, {
		elementsRef: store.context.listRef,
		labelsRef,
		children: element
	});
});
ComboboxList.displayName = "ComboboxList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/group/ComboboxGroupContext.mjs
/**
* Registers the id of the group's label.
*/
const ComboboxGroupContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxGroupContext.displayName = "ComboboxGroupContext";
function useComboboxGroupContext() {
	const context = React$1.useContext(ComboboxGroupContext);
	if (context === void 0) throw new Error(formatErrorMessage(18, "ComboboxGroupContext is missing. ComboboxGroup parts must be placed within <Combobox.Group>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/group/ComboboxGroup.mjs
/**
* Groups related items with the corresponding label.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxGroup = /*#__PURE__*/ React$1.forwardRef(function ComboboxGroup(componentProps, forwardedRef) {
	const { render, className, style, items, ...elementProps } = componentProps;
	const grid = useComboboxRootContext().useState("grid");
	const [labelId, setLabelId] = React$1.useState();
	const element = useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: [{
			role: grid ? "rowgroup" : "group",
			"aria-labelledby": labelId
		}, elementProps]
	});
	const wrappedElement = /*#__PURE__*/ jsx(ComboboxGroupContext.Provider, {
		value: setLabelId,
		children: element
	});
	if (items) return /*#__PURE__*/ jsx(GroupCollectionContext.Provider, {
		value: items,
		children: wrappedElement
	});
	return wrappedElement;
});
ComboboxGroup.displayName = "ComboboxGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/group-label/ComboboxGroupLabel.mjs
/**
* An accessible label that is automatically associated with its parent group.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxGroupLabel = /*#__PURE__*/ React$1.forwardRef(function ComboboxGroupLabel(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const setLabelId = useComboboxGroupContext();
	const id = useRegisteredLabelId(componentProps, setLabelId);
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: [{
			id,
			"aria-hidden": true
		}, elementProps]
	});
});
ComboboxGroupLabel.displayName = "ComboboxGroupLabel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
/**
* Whether the item is selected.
*/
const ComboboxItemContext = /*#__PURE__*/ React$1.createContext(void 0);
ComboboxItemContext.displayName = "ComboboxItemContext";
function useComboboxItemContext() {
	const context = React$1.useContext(ComboboxItemContext);
	if (context === void 0) throw new Error(formatErrorMessage(19, "ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
const ComboboxRowContext = /*#__PURE__*/ React$1.createContext(false);
ComboboxRowContext.displayName = "ComboboxRowContext";
function useComboboxRowContext() {
	return React$1.useContext(ComboboxRowContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function ComboboxItemInner(props) {
	const { componentProps, forwardedRef, virtualized, indexFromFilter } = props;
	const { render, className, style, value: itemValue = null, index: indexProp, disabled: disabledProp = false, nativeButton = false, ...elementProps } = componentProps;
	const listItem = useCompositeListItem({
		guess: true,
		index: indexProp
	});
	const store = useComboboxRootContext();
	const isRow = useComboboxRowContext();
	const hasItems = useComboboxHasItemsContext();
	const { props: itemProps, id: rootId, selectionMode, disabled: rootDisabled, readOnly, isItemEqualToValue } = store.useState("itemRoot");
	const disabled = rootDisabled || disabledProp;
	const selectable = selectionMode !== "none";
	const index = indexProp ?? indexFromFilter ?? listItem.index;
	const hasRegistered = index !== -1;
	const highlighted = store.useState("isActive", index);
	const matchesSelectedValue = store.useState("isSelected", itemValue);
	const itemRef = React$1.useRef(null);
	const id = rootId != null && hasRegistered ? `${rootId}-${index}` : void 0;
	const selected = Boolean(matchesSelectedValue) && selectable;
	useIsoLayoutEffect(() => {
		if (!(hasRegistered && (virtualized || indexProp != null))) return;
		const list = store.context.listRef.current;
		list[index] = itemRef.current;
		return () => {
			delete list[index];
		};
	}, [
		hasRegistered,
		virtualized,
		index,
		indexProp,
		store
	]);
	useIsoLayoutEffect(() => {
		if (!hasRegistered || hasItems) return;
		const visibleValues = store.context.valuesRef.current;
		visibleValues[index] = itemValue;
		return () => {
			delete visibleValues[index];
		};
	}, [
		hasRegistered,
		hasItems,
		index,
		itemValue,
		store
	]);
	useIsoLayoutEffect(() => {
		if (!hasRegistered || hasItems) return;
		const selectedValue = store.state.selectedValue;
		let nextIndex = store.state.selectedIndex;
		if (store.state.selectionMode === "multiple" && Array.isArray(selectedValue)) nextIndex = resolveSelectedIndex(index, itemValue, store.context.valuesRef.current, selectedValue, isItemEqualToValue, nextIndex);
		else if (compareItemEquality(itemValue, selectedValue, isItemEqualToValue)) nextIndex = index;
		store.set("selectedIndex", nextIndex);
	}, [
		hasRegistered,
		hasItems,
		store,
		index,
		itemValue,
		isItemEqualToValue
	]);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled: true,
		native: nativeButton,
		composite: true
	});
	const state = {
		disabled,
		selected,
		highlighted
	};
	function commitSelection(nativeEvent) {
		function selectItem() {
			store.context.handleSelection(nativeEvent, itemValue);
		}
		if (store.state.submitOnItemClick) {
			ReactDOM.flushSync(selectItem);
			store.context.requestSubmit();
		} else selectItem();
	}
	const defaultProps = {
		id,
		role: isRow ? "gridcell" : "option",
		"aria-selected": selectable ? selected : void 0,
		tabIndex: void 0,
		onPointerDownCapture(event) {
			if (event.isPrimary) store.context.pointerDownItemRef.current = event.currentTarget;
			event.preventDefault();
		},
		onMouseDown(event) {
			event.preventDefault();
		},
		onClick(event) {
			if (disabled || readOnly) return;
			commitSelection(event.nativeEvent);
		},
		onMouseUp(event) {
			const pointerStartedOnItem = store.context.pointerDownItemRef.current === event.currentTarget;
			store.context.pointerDownItemRef.current = null;
			if (disabled || readOnly || event.button !== 0 || pointerStartedOnItem || !highlighted) return;
			commitSelection(event.nativeEvent);
		}
	};
	const element = useRenderElement("div", componentProps, {
		ref: [
			buttonRef,
			forwardedRef,
			listItem.ref,
			itemRef
		],
		state,
		props: [
			itemProps,
			defaultProps,
			elementProps,
			getButtonProps
		]
	});
	return /*#__PURE__*/ jsx(ComboboxItemContext.Provider, {
		value: selected,
		children: element
	});
}
/**
* Resolves the index from the filtered items for the virtualized fallback (no `index` prop).
* Isolated here so that this per-keystroke subscription to the derived-items context is only
* paid by virtualized items. Those re-render on every input change anyway — the parent
* virtualizer re-windows the list as the filtered set changes — so the extra subscription costs
* them nothing, while it keeps every non-virtualized item off that context.
*/
function ComboboxItemVirtualizedIndex(props) {
	const { componentProps, forwardedRef } = props;
	const isItemEqualToValue = useComboboxRootContext().useState("isItemEqualToValue");
	const { flatFilteredValues } = useComboboxDerivedItemsContext();
	const lookupValue = componentProps.value ?? null;
	const indexFromFilter = findItemIndex(flatFilteredValues, lookupValue, isItemEqualToValue);
	return /*#__PURE__*/ jsx(ComboboxItemInner, {
		componentProps,
		forwardedRef,
		virtualized: true,
		indexFromFilter
	});
}
/**
* An individual item in the list.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxItem = /*#__PURE__*/ React$1.memo(/*#__PURE__*/ React$1.forwardRef(function ComboboxItem(componentProps, forwardedRef) {
	const virtualized = useComboboxRootContext().useState("virtualized");
	if (virtualized && componentProps.index == null) return /*#__PURE__*/ jsx(ComboboxItemVirtualizedIndex, {
		componentProps,
		forwardedRef
	});
	return /*#__PURE__*/ jsx(ComboboxItemInner, {
		componentProps,
		forwardedRef,
		virtualized,
		indexFromFilter: void 0
	});
}));
ComboboxItem.displayName = "ComboboxItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/empty/ComboboxEmpty.mjs
/**
* Renders its children only when the list is empty.
* Requires the `items` prop on the root component.
* Announces changes politely to screen readers.
* This component's root element must remain mounted in the DOM to announce
* changes consistently across screen readers. Avoid hiding or removing the
* component itself with `display: none`, `hidden`, `aria-hidden`, or conditional
* rendering. Prefer updating or conditionally rendering its children instead.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxEmpty = /*#__PURE__*/ React$1.forwardRef(function ComboboxEmpty(componentProps, forwardedRef) {
	const { render, className, style, children: childrenProp, ...elementProps } = componentProps;
	const { filteredItems } = useComboboxDerivedItemsContext();
	const store = useComboboxRootContext();
	const emptyRef = useInitialLiveRegionTextMutation();
	const children = filteredItems.length === 0 ? childrenProp : null;
	return useRenderElement("div", componentProps, {
		ref: [
			forwardedRef,
			store.context.emptyRef,
			emptyRef
		],
		props: [{
			children,
			role: "status",
			"aria-live": "polite",
			"aria-atomic": true
		}, elementProps]
	});
});
ComboboxEmpty.displayName = "ComboboxEmpty";
//#endregion
export { useComboboxFilter as C, useComboboxDisabledContext as D, useComboboxDerivedItemsContext as E, useComboboxInputValueContext as O, findCollectionItem as S, getComboboxPopupId as T, ComboboxChipsContext as _, ComboboxGroupLabel as a, ComboboxInputDataAttributes_exports as b, ComboboxCollection as c, getIndexAfterChipRemoval as d, useListEmpty as f, useComboboxPositionerContext as g, ComboboxPositionerContext as h, useComboboxItemContext as i, useComboboxRootContext as k, ComboboxInput as l, ComboboxInternalDismissButton as m, ComboboxItem as n, ComboboxGroup as o, usePopupSide as p, ComboboxRowContext as r, ComboboxList as s, ComboboxEmpty as t, getChipNavigationKeys as u, useComboboxChipsContext as v, useCoreFilter as w, AriaCombobox as x, triggerStateAttributesMapping as y };
