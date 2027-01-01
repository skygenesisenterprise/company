"use client";
import { t as serializeValue } from "./serializeValue-mfyoz2utmkim6m1z.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function isGroup(item) {
	return typeof item === "object" && item != null && Array.isArray(item.items);
}
function isGroupedItems(items) {
	return isGroup(items?.[0]);
}
function flattenLeafItems(items) {
	return isGroupedItems(items) ? items.flatMap((group) => group.items) : items;
}
function someLabeledItem(items, predicate) {
	return isGroupedItems(items) ? items.some((group) => group.items.some(predicate)) : items.some(predicate);
}
/**
* Checks if the items array contains an item with a null value that has a non-null label.
*/
function hasNullItemLabel(items) {
	if (!Array.isArray(items)) return items != null && "null" in items;
	return someLabeledItem(items, (item) => item != null && item.value == null && item.label != null);
}
function stringifyAsLabel(item, itemToStringLabel) {
	if (itemToStringLabel && item != null) return itemToStringLabel(item) ?? "";
	if (item && typeof item === "object") {
		if ("label" in item && item.label != null) return String(item.label);
		if ("value" in item) return String(item.value);
	}
	return serializeValue(item);
}
function stringifyAsValue(item, itemToStringValue) {
	if (itemToStringValue && item != null) return itemToStringValue(item) ?? "";
	if (item && typeof item === "object" && "value" in item && "label" in item) return serializeValue(item.value);
	return serializeValue(item);
}
function resolveSelectedLabel(value, items, itemToStringLabel) {
	if (itemToStringLabel && value != null) return itemToStringLabel(value);
	const isObjectValue = value != null && typeof value === "object";
	if (isObjectValue && "label" in value && value.label != null) return value.label;
	let label;
	if (Array.isArray(items)) {
		if (!isObjectValue || "value" in value) {
			const itemValue = isObjectValue ? value.value : value;
			someLabeledItem(items, (item) => {
				if (item != null && item.value === itemValue) {
					label = item.label;
					return true;
				}
				return false;
			});
		}
	} else if (items && Object.hasOwn(items, value)) label = items[value];
	return label ?? stringifyAsLabel(value);
}
function resolveMultipleLabels(values, items, itemToStringLabel) {
	const labels = [];
	values.forEach((value, index) => {
		if (index > 0) labels.push(", ");
		labels.push(/*#__PURE__*/ jsx(React$1.Fragment, { children: resolveSelectedLabel(value, items, itemToStringLabel) }, index));
	});
	return labels;
}
//#endregion
export { resolveSelectedLabel as a, resolveMultipleLabels as i, hasNullItemLabel as n, stringifyAsLabel as o, isGroupedItems as r, stringifyAsValue as s, flattenLeafItems as t };
