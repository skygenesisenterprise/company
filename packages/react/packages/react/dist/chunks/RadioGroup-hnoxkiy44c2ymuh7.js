"use client";
import { f as useMergedRefs } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { V as contains } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as useFieldsetRootContext } from "./FieldsetRootContext-lqy0n0i35dldbsdd.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as isEligibleInput } from "./useFieldValidation-fufk3sryss77z8jb.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { u as SHIFT } from "./composite-ivi5uppuu8jt1m2q.js";
import { t as CompositeRoot } from "./CompositeRoot-bux6csdqz9l5qwum.js";
import { t as RadioGroupContext } from "./RadioGroupContext-r5yzayuwbxxb7cda.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/radio-group/RadioGroup.mjs
const MODIFIER_KEYS = [SHIFT];
/**
* Provides shared state to a series of radio buttons.
* Renders a `<div>` element.
*
* Documentation: [Base UI Radio Group](https://base-ui.com/react/components/radio-group)
*/
const RadioGroup = /*#__PURE__*/ React$1.forwardRef(function RadioGroup(componentProps, forwardedRef) {
	const { render, className, disabled: disabledProp, readOnly, required, onValueChange: onValueChangeProp, value: externalValue, defaultValue, form, name: nameProp, inputRef: inputRefProp, id: idProp, style, ...elementProps } = componentProps;
	const { setTouched: setFieldTouched, setFocused, validationMode, name: fieldName, disabled: fieldDisabled, state: fieldState, validation, setDirty, setFilled, validityData } = useFieldRootContext();
	const { labelId } = useLabelableContext();
	const { clearErrors, elementRef } = useFormContext();
	const fieldsetContext = useFieldsetRootContext(true);
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const id = useBaseUiId(idProp);
	const [checkedValue, setCheckedValueUnwrapped] = useControlled({
		controlled: externalValue,
		default: defaultValue,
		name: "RadioGroup",
		state: "value"
	});
	const [touched, setTouched] = React$1.useState(false);
	const setCheckedValue = useStableCallback((value, eventDetails) => {
		onValueChangeProp?.(value, eventDetails);
		if (eventDetails.isCanceled) return;
		setCheckedValueUnwrapped(value);
	});
	const getInputControl = validation.getInputControl;
	const controlRef = React$1.useMemo(() => ({ get current() {
		return getInputControl();
	} }), [getInputControl]);
	const groupInputRef = React$1.useRef(null);
	const firstEnabledInputRef = React$1.useRef(null);
	const mergedInputRef = useMergedRefs(groupInputRef, inputRefProp);
	const lastAppliedInputRef = React$1.useRef(mergedInputRef);
	const setInputRef = useStableCallback((hiddenInput) => {
		if (groupInputRef.current === hiddenInput && lastAppliedInputRef.current === mergedInputRef) return;
		lastAppliedInputRef.current = mergedInputRef;
		mergedInputRef?.(hiddenInput);
	});
	useIsoLayoutEffect(() => {
		setInputRef(groupInputRef.current);
	}, [mergedInputRef, setInputRef]);
	const registerInputRef = useStableCallback((input) => {
		if (!input) return;
		if (!input.disabled) {
			if (!firstEnabledInputRef.current) firstEnabledInputRef.current = input;
			const currentInput = groupInputRef.current;
			if (input.checked || currentInput == null || currentInput.disabled) setInputRef(input);
		}
		return () => {
			if (firstEnabledInputRef.current === input) firstEnabledInputRef.current = null;
			if (groupInputRef.current === input) setInputRef(null);
		};
	});
	const getFormValue = useStableCallback(() => {
		const formElement = elementRef.current;
		if (!formElement) return checkedValue ?? null;
		for (const input of validation.registeredInputs.keys()) if (input.checked && isEligibleInput(input, formElement)) return checkedValue ?? null;
		return null;
	});
	useRegisterFieldControl(controlRef, id, checkedValue ?? null, getFormValue, !disabled, nameProp);
	useValueChanged(checkedValue, () => {
		clearErrors(name);
		setDirty(checkedValue !== validityData.initialValue);
		setFilled(checkedValue != null);
		validation.change(checkedValue);
		const fallbackInput = firstEnabledInputRef.current;
		if (checkedValue == null && fallbackInput && !fallbackInput.disabled) setInputRef(fallbackInput);
	});
	const ariaLabelledby = labelId ?? fieldsetContext?.legendId;
	const state = {
		...fieldState,
		disabled: disabled ?? false,
		required: required ?? false,
		readOnly: readOnly ?? false
	};
	const contextValue = React$1.useMemo(() => ({
		checkedValue,
		disabled,
		form,
		validation,
		name,
		readOnly,
		registerInputRef,
		required,
		setCheckedValue,
		setTouched,
		touched
	}), [
		checkedValue,
		disabled,
		form,
		validation,
		name,
		readOnly,
		registerInputRef,
		required,
		setCheckedValue,
		setTouched,
		touched
	]);
	const defaultProps = {
		id: idProp,
		role: "radiogroup",
		"aria-required": required || void 0,
		"aria-disabled": disabled || void 0,
		"aria-readonly": readOnly || void 0,
		"aria-labelledby": ariaLabelledby,
		onBlur(event) {
			if (!contains(event.currentTarget, event.relatedTarget)) {
				setTouched(false);
				setFieldTouched(true);
				setFocused(false);
				if (validationMode === "onBlur") validation.commit(checkedValue);
			}
		},
		onKeyDownCapture(event) {
			if (event.key.startsWith("Arrow")) setTouched(true);
		}
	};
	return /*#__PURE__*/ jsx(RadioGroupContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ jsx(CompositeRoot, {
			render,
			className,
			style,
			state,
			props: [
				defaultProps,
				elementProps,
				(props) => validation.getValidationProps(disabled ?? false, props)
			],
			refs: [forwardedRef],
			stateAttributesMapping: fieldValidityMapping,
			enableHomeAndEndKeys: false,
			modifierKeys: MODIFIER_KEYS
		})
	});
});
RadioGroup.displayName = "RadioGroup";
//#endregion
export { RadioGroup as t };
