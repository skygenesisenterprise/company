"use client";
import { n as useRenderElement, o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { t as isEligibleInput } from "./useFieldValidation-fufk3sryss77z8jb.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as areArraysEqual } from "./areArraysEqual-iswj2939mi9ps7hf.js";
import { t as CheckboxGroupContext } from "./CheckboxGroupContext-nxb6ij0vrfdfys16.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/checkbox-group/useCheckboxGroupParent.mjs
function hasSameValues(a, b) {
	return a === b || a.length === b.length && a.every((v) => b.includes(v));
}
function useCheckboxGroupParent(params) {
	const { allValues = EMPTY_ARRAY, value, onValueChange } = params;
	const lastChangeRef = React$1.useRef(null);
	const [changeCommit, forceRender] = React$1.useState({});
	const disabledStatesRef = React$1.useRef(/* @__PURE__ */ new Map());
	const [childIdsState, setChildIdsState] = React$1.useState(() => ({ registry: /* @__PURE__ */ new Map() }));
	const checked = value.length === allValues.length;
	const indeterminate = !checked && value.length > 0;
	useIsoLayoutEffect(() => {
		const lastChange = lastChangeRef.current;
		if (lastChange) lastChange.stored ??= value;
	}, [value, changeCommit]);
	const changeValue = useStableCallback((nextValue, mixed, eventDetails, from) => {
		onValueChange?.(nextValue, eventDetails);
		if (!eventDetails.isCanceled) {
			lastChangeRef.current = {
				proposed: nextValue,
				mixed: mixed.length < allValues.length ? mixed : [],
				from
			};
			forceRender({});
		}
	});
	const registerChildId = useStableCallback((childValue, childId) => {
		const childIds = childIdsState.registry;
		childIds.set(childValue, (childIds.get(childValue) ?? EMPTY_ARRAY).concat(childId));
		setChildIdsState({ registry: childIds });
		return () => {
			const nextIds = (childIds.get(childValue) ?? EMPTY_ARRAY).filter((id) => id !== childId);
			if (nextIds.length === 0) childIds.delete(childValue);
			else childIds.set(childValue, nextIds);
			setChildIdsState({ registry: childIds });
		};
	});
	const getParentProps = React$1.useCallback((indeterminateProp) => ({
		indeterminate,
		checked,
		"aria-controls": allValues.flatMap((v) => childIdsState.registry.get(v) ?? EMPTY_ARRAY).join(" ") || void 0,
		onCheckedChange(_, eventDetails) {
			let lastChange = lastChangeRef.current;
			if (indeterminateProp && !indeterminate || !lastChange?.stored || !hasSameValues(value, lastChange.stored) && !hasSameValues(value, lastChange.proposed)) lastChange = null;
			const mixed = lastChange?.mixed ?? value;
			const proposed = lastChange && (!lastChange.from || !hasSameValues(value, lastChange.from)) ? lastChange.proposed : value;
			const disabledStates = disabledStatesRef.current;
			const proposedSet = new Set(proposed);
			const mixedSet = new Set(mixed);
			const isProposed = (v) => proposedSet.has(v);
			const isMixed = (v) => mixedSet.has(v);
			const enabled = allValues.filter((v) => !disabledStates.get(v));
			const allChecked = enabled.every(isProposed);
			const restoreMixed = !allChecked && !enabled.some(isProposed) && enabled.some(isMixed);
			const next = allValues.filter((v) => disabledStates.get(v) ? value.includes(v) : !allChecked && (!restoreMixed || isMixed(v)));
			const nextValue = next.length === mixed.length && next.every(isMixed) ? mixed : next;
			changeValue(nextValue, mixed, eventDetails, value);
		}
	}), [
		allValues,
		changeValue,
		checked,
		childIdsState,
		indeterminate,
		value
	]);
	const getChildProps = React$1.useCallback((childValue) => ({
		checked: value.includes(childValue),
		onCheckedChange(nextChecked, eventDetails) {
			const newValue = value.slice();
			if (nextChecked) newValue.push(childValue);
			else newValue.splice(newValue.indexOf(childValue), 1);
			changeValue(newValue, newValue, eventDetails);
		}
	}), [changeValue, value]);
	return React$1.useMemo(() => ({
		getParentProps,
		getChildProps,
		registerChildId,
		disabledStatesRef
	}), [
		getParentProps,
		getChildProps,
		registerChildId
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/checkbox-group/CheckboxGroup.mjs
/**
* Provides a shared state to a series of checkboxes.
*
* Documentation: [Base UI Checkbox Group](https://base-ui.com/react/components/checkbox-group)
*/
const CheckboxGroup = /*#__PURE__*/ React$1.forwardRef(function CheckboxGroup(componentProps, forwardedRef) {
	const { allValues, className, defaultValue: defaultValueProp, disabled: disabledProp = false, id: idProp, onValueChange, render, value: externalValue, style, ...elementProps } = componentProps;
	const { disabled: fieldDisabled, name: fieldName, state: fieldState, validation, setFilled, setDirty, validityData } = useFieldRootContext();
	const { labelId, registerControlId, getDescriptionProps } = useLabelableContext();
	const { clearErrors, elementRef } = useFormContext();
	const disabled = fieldDisabled || disabledProp;
	const [value, setValueUnwrapped] = useControlled({
		controlled: externalValue,
		default: defaultValueProp ?? EMPTY_ARRAY,
		name: "CheckboxGroup",
		state: "value"
	});
	const setValue = useStableCallback((v, eventDetails) => {
		onValueChange?.(v, eventDetails);
		if (eventDetails.isCanceled) return;
		setValueUnwrapped(v);
	});
	const parent = useCheckboxGroupParent({
		allValues,
		value,
		onValueChange: setValue
	});
	useLabelableId({ id: null });
	const id = useBaseUiId(idProp);
	const getInputControl = validation.getInputControl;
	const controlRef = React$1.useMemo(() => ({ get current() {
		return getInputControl();
	} }), [getInputControl]);
	const getFormValue = useStableCallback(() => {
		const formElement = elementRef.current;
		if (!formElement) return value;
		const successfulValues = /* @__PURE__ */ new Set();
		for (const [input, registration] of validation.registeredInputs) if (registration.value !== void 0 && input.checked && isEligibleInput(input, formElement)) successfulValues.add(registration.value);
		return value.filter((inputValue) => successfulValues.has(inputValue));
	});
	useRegisterFieldControl(controlRef, id, value, getFormValue, !!fieldName && !disabled, fieldName);
	useIsoLayoutEffect(() => {
		setFilled(value.length > 0);
	}, [value, setFilled]);
	useValueChanged(value, () => {
		if (fieldName) clearErrors(fieldName);
		const initialValue = Array.isArray(validityData.initialValue) ? validityData.initialValue : EMPTY_ARRAY;
		setDirty(!areArraysEqual(value, initialValue));
		validation.change(value);
	});
	const state = {
		...fieldState,
		disabled
	};
	const contextValue = React$1.useMemo(() => ({
		allValues,
		value,
		setValue,
		parent,
		disabled,
		validation,
		registerControlId
	}), [
		allValues,
		value,
		setValue,
		parent,
		disabled,
		validation,
		registerControlId
	]);
	const element = useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [
			{
				id: idProp,
				role: "group",
				"aria-labelledby": labelId
			},
			elementProps,
			getDescriptionProps
		],
		stateAttributesMapping: fieldValidityMapping
	});
	return /*#__PURE__*/ jsx(CheckboxGroupContext.Provider, {
		value: contextValue,
		children: element
	});
});
CheckboxGroup.displayName = "CheckboxGroup";
//#endregion
export { CheckboxGroup as t };
