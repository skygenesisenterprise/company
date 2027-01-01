"use client";
import { n as ComboboxItem, w as useCoreFilter, x as AriaCombobox } from "./ComboboxEmpty-dte5pys1p4m1y6ne.js";
import { o as stringifyAsLabel } from "./resolveValueLabel-c76083bwrdb2vrsa.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/autocomplete/root/AutocompleteRoot.mjs
/**
* Groups all parts of the autocomplete.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete)
*/
function AutocompleteRoot(props) {
	const { openOnInputClick = false, value, defaultValue, onValueChange, mode = "list", itemToStringValue, ...other } = props;
	const enableInline = (mode === "inline" || mode === "both") && !props.readOnly;
	const staticItems = mode === "inline" || mode === "none";
	const isControlled = value !== void 0;
	const [internalValue, setInternalValue] = React$1.useState(defaultValue ?? "");
	const [inlineInputValue, setInlineInputValueState] = React$1.useState("");
	const pendingInlineInputValueRef = React$1.useRef(inlineInputValue);
	function setInlineInputValue(nextValue) {
		pendingInlineInputValueRef.current = nextValue;
		setInlineInputValueState(nextValue);
	}
	React$1.useEffect(() => {
		if ((isControlled || !enableInline) && pendingInlineInputValueRef.current !== "") {
			pendingInlineInputValueRef.current = "";
			setInlineInputValueState("");
		}
	}, [
		value,
		isControlled,
		enableInline
	]);
	let resolvedInputValue;
	if (enableInline && inlineInputValue !== "") resolvedInputValue = inlineInputValue;
	else if (isControlled) resolvedInputValue = value ?? "";
	else resolvedInputValue = internalValue;
	const collator = useCoreFilter({ locale: other.locale });
	const resolvedQuery = String((isControlled ? value : internalValue) ?? "").trim();
	const resolvedFilter = staticItems || other.filter === null ? null : other.filter ?? collator.contains;
	function handleValueChange(nextValue, eventDetails) {
		setInlineInputValue("");
		if (!isControlled) setInternalValue(nextValue);
		onValueChange?.(nextValue, eventDetails);
	}
	function handleInlineHighlight(highlightedValue) {
		setInlineInputValue(highlightedValue != null ? stringifyAsLabel(highlightedValue, itemToStringValue) : "");
	}
	return /*#__PURE__*/ jsx(AriaCombobox, {
		...other,
		itemToStringLabel: itemToStringValue,
		openOnInputClick,
		selectionMode: "none",
		fillInputOnItemPress: true,
		filter: resolvedFilter,
		filterQuery: resolvedQuery,
		autoComplete: mode,
		inputValue: resolvedInputValue,
		defaultInputValue: defaultValue,
		onInputValueChange: handleValueChange,
		onInlineHighlight: enableInline ? handleInlineHighlight : void 0
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/autocomplete/item/AutocompleteItem.mjs
/**
* An individual item in the list.
* Renders a `<div>` element.
*
* Documentation: [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete)
*/
const AutocompleteItem = ComboboxItem;
//#endregion
export { AutocompleteRoot as n, AutocompleteItem as t };
