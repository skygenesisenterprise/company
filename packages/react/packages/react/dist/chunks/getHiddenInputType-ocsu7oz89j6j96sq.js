"use client";
import { a as getPressPopupInstantType, s as popupStoreSelectors, t as BasePopupStore } from "./store-eklejlcwrtuvzwv5.js";
import { t as areArraysEqual } from "./areArraysEqual-iswj2939mi9ps7hf.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@18.3.5_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/utils/useOnFirstRender.mjs
function useOnFirstRender(fn) {
	const ref = React$1.useRef(true);
	if (ref.current) {
		ref.current = false;
		fn();
	}
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/itemEquality.mjs
const defaultItemEquality = (itemValue, selectedValue) => Object.is(itemValue, selectedValue);
function compareItemEquality(itemValue, selectedValue, comparer) {
	if (itemValue == null || selectedValue == null) return Object.is(itemValue, selectedValue);
	return comparer(itemValue, selectedValue);
}
function isSelectedValueDirty(currentValue, initialValue, comparer) {
	if (Array.isArray(currentValue) && Array.isArray(initialValue)) return !areArraysEqual(currentValue, initialValue, (itemValue, initialItemValue) => compareItemEquality(itemValue, initialItemValue, comparer));
	return currentValue !== initialValue;
}
function selectedValueIncludes(selectedValues, itemValue, comparer) {
	if (!selectedValues) return false;
	return selectedValues.some((selectedValue) => {
		if (selectedValue === void 0) return false;
		return compareItemEquality(itemValue, selectedValue, comparer);
	});
}
function findItemIndex(itemValues, selectedValue, comparer) {
	if (!itemValues) return -1;
	return itemValues.findIndex((itemValue) => {
		if (itemValue === void 0) return false;
		return compareItemEquality(itemValue, selectedValue, comparer);
	});
}
function createSelectionMatcher(selectedValues, comparer) {
	if (comparer !== defaultItemEquality) return (itemValue) => selectedValueIncludes(selectedValues, itemValue, comparer);
	const index = new Set(selectedValues);
	index.delete(void 0);
	return (itemValue) => index.has(itemValue) && (itemValue !== 0 || selectedValues.some((v) => Object.is(itemValue, v)));
}
function findSelectionIndex(itemValues, selectedValue, comparer, multiple) {
	const index = multiple && Array.isArray(selectedValue) ? itemValues.findIndex(createSelectionMatcher(selectedValue, comparer)) : findItemIndex(itemValues, selectedValue, comparer);
	return index === -1 ? null : index;
}
/** Resolves the first selected index as items register or change. */
function resolveSelectedIndex(index, itemValue, registry, selectedValues, comparer, currentIndex) {
	if (selectedValueIncludes(selectedValues, itemValue, comparer)) return currentIndex != null && index > currentIndex && selectedValueIncludes(selectedValues, registry[currentIndex], comparer) ? currentIndex : index;
	return index === currentIndex ? findSelectionIndex(registry, selectedValues, comparer, true) : currentIndex;
}
function removeItem(selectedValues, itemValue, comparer) {
	return selectedValues.filter((selectedValue) => !compareItemEquality(itemValue, selectedValue, comparer));
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/value-popup/ValuePopupStore.mjs
/**
* State common to popups that pick a value from a list of items: Select, Combobox and
* Autocomplete.
*/
/**
* Non-reactive values common to popups that pick a value from a list of items.
*/
const valuePopupSelectors = {
	...popupStoreSelectors,
	id: (state) => state.id,
	labelId: (state) => state.labelId,
	itemToStringLabel: (state) => state.itemToStringLabel,
	isItemEqualToValue: (state) => state.isItemEqualToValue,
	selectedValue: (state) => state.selectedValue,
	selectionMode: (state) => state.selectionMode,
	forceMounted: (state) => state.forceMounted,
	openMethod: (state) => state.openMethod,
	instantType: (state) => state.instantType,
	activeIndex: (state) => state.activeIndex,
	selectedIndex: (state) => state.selectedIndex,
	isActive: (state, index) => state.activeIndex === index,
	triggerElement: (state) => state.triggerElement,
	listElement: (state) => state.listElement,
	popupSide: (state) => state.popupSide,
	anchor: (state) => state.anchorOverride ?? state.anchorElement,
	disabled: (state) => state.disabled,
	readOnly: (state) => state.readOnly,
	required: (state) => state.required,
	modal: (state) => state.modal
};
/**
* The store of a popup that picks a value from a list of items. It has a single anchor (see
* `getAnchorElement`) and no trigger registry.
*/
var ValuePopupStore = class extends BasePopupStore {
	/**
	* Returns the element the popup belongs to, which the interaction hooks see as its anchor.
	*/
	setState(newState) {
		const previous = this.state;
		const anchorElement = this.getAnchorElement(newState);
		if (anchorElement !== this.getAnchorElement(previous) || popupStoreSelectors.open(newState) !== popupStoreSelectors.open(previous) || newState.positionerElement !== previous.positionerElement) {
			super.setState({
				...newState,
				anchorElement
			});
			return;
		}
		super.setState(newState);
	}
	anchorsToActiveTrigger() {
		return false;
	}
	prepareOpenChange(nextOpen, eventDetails) {
		return { instantType: getPressPopupInstantType(nextOpen, eventDetails.reason, eventDetails.event) };
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/getHiddenInputType.mjs
/**
* The visually hidden input of a control without a native input (Select, Combobox) is only needed
* for submission, constraint validation, autofill, Field validation or focus via `inputRef`.
* Otherwise it can be `type="hidden"`, which password managers skip instead of treating each one
* as a form field and rescanning the page whenever one is added or removed.
*/
function getHiddenInputType(inField, name, autoComplete, required, inputRef) {
	return inField || name || autoComplete || required || inputRef ? void 0 : "hidden";
}
//#endregion
export { defaultItemEquality as a, isSelectedValueDirty as c, selectedValueIncludes as d, useOnFirstRender as f, compareItemEquality as i, removeItem as l, ValuePopupStore as n, findItemIndex as o, valuePopupSelectors as r, findSelectionIndex as s, getHiddenInputType as t, resolveSelectedIndex as u };
