"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { t as FieldControlOwnerContext } from "./FieldControlOwnerContext-m78lsz8pdy7r01jy.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/control/useFieldControl.mjs
/**
* The behavior of `Field.Control`: its id, value, dirty, filled, focused and touched state, and
* validation. Components whose value is a plain text input, such as `PasswordField.Input`, render
* their own element with these props so they can add their own state.
*
* Rendered as another control's render element, it passes the owner's props through and calls
* its own `onValueChange`, so the Field sees one control. The owner's `value` and
* `onValueChange` drive the Field, so set them on the owner.
*/
function useFieldControl(componentProps) {
	const { render, className, id: idProp, name: nameProp, value, disabled: disabledProp = false, onValueChange, defaultValue, autoFocus = false, style, ...elementProps } = componentProps;
	const { state: fieldState, name: fieldName, disabled: fieldDisabled, setTouched, setDirty, validityData, setFilled, validationMode, validation } = useFieldRootContext();
	const { clearErrors, elementRef: formElementRef, submitCountRef } = useFormContext();
	const ownerState = React$1.useContext(FieldControlOwnerContext);
	const owned = ownerState !== void 0;
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const state = {
		...fieldState,
		disabled
	};
	const { labelId } = useLabelableContext();
	const id = useLabelableId({
		id: idProp,
		enabled: !owned
	});
	const isControlled = value !== void 0;
	const initialValue = validityData.initialValue ?? "";
	const serializedValue = value == null ? void 0 : String(value);
	const getValueFromInput = useStableCallback(() => validation.inputRef.current?.value);
	useRegisterFieldControl(validation.inputRef, id, serializedValue, getValueFromInput, !disabled && !owned, nameProp);
	useIsoLayoutEffect(() => {
		if (owned) return;
		const currentValue = serializedValue ?? validation.inputRef.current?.value;
		if (currentValue !== void 0) setFilled(currentValue !== "");
	}, [
		owned,
		serializedValue,
		defaultValue,
		validation.inputRef,
		setFilled
	]);
	useValueChanged(serializedValue, () => {
		if (owned || serializedValue === void 0) return;
		clearErrors(name);
		setDirty(serializedValue !== initialValue);
		validation.change(serializedValue);
	});
	const inputRef = React$1.useRef(null);
	const setFocused = useSetFieldFocused(disabled, inputRef);
	const enterValidationTimeout = useTimeout();
	const baseProps = {
		id,
		disabled,
		name,
		autoFocus,
		...isControlled ? { value } : { defaultValue }
	};
	if (owned) return {
		state: ownerState,
		ref: inputRef,
		props: [{
			...baseProps,
			onChange(event) {
				onValueChange?.(event.currentTarget.value, createChangeEventDetails(none, event.nativeEvent));
			}
		}, elementProps]
	};
	return {
		state,
		ref: inputRef,
		props: [
			{
				...baseProps,
				ref: validation.inputRef,
				"aria-labelledby": labelId,
				onChange(event) {
					const inputValue = event.currentTarget.value;
					const details = createChangeEventDetails(none, event.nativeEvent);
					onValueChange?.(inputValue, details);
					if (isControlled) return;
					setDirty(inputValue !== initialValue);
					setFilled(inputValue !== "");
					if (!event.nativeEvent.defaultPrevented && !details.isCanceled) {
						clearErrors(name);
						validation.change(inputValue);
					}
				},
				onFocus() {
					setFocused(true);
				},
				onBlur(event) {
					setTouched(true);
					setFocused(false);
					if (validationMode === "onBlur") {
						const inputValue = event.currentTarget.value;
						validation.commit(inputValue);
						if (isControlled) queueMicrotask(() => {
							const nextValue = validation.inputRef.current?.value;
							if (nextValue !== void 0 && nextValue !== inputValue && nextValue !== initialValue) validation.commit(nextValue);
						});
					}
				},
				onKeyDown(event) {
					const input = event.currentTarget;
					if (input.tagName === "INPUT" && event.key === "Enter") {
						setTouched(true);
						if (input.form && input.form === formElementRef.current && !event.defaultPrevented) {
							const submitCount = submitCountRef.current;
							enterValidationTimeout.start(0, () => {
								if (submitCountRef.current === submitCount) validation.commit(input.value);
							});
						} else validation.commit(input.value);
					}
				}
			},
			elementProps,
			(externalProps) => validation.getValidationProps(disabled, externalProps)
		]
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/control/FieldControl.mjs
/**
* The form control to label and validate.
* Renders an `<input>` element.
*
* You can omit this part and use any Base UI input component instead. For example,
* [Input](https://base-ui.com/react/components/input), [Checkbox](https://base-ui.com/react/components/checkbox),
* or [Select](https://base-ui.com/react/components/select), among others, will work with Field out of the box.
*
* Documentation: [Base UI Field](https://base-ui.com/react/components/field)
*/
const FieldControl = /*#__PURE__*/ React$1.forwardRef(function FieldControl(componentProps, forwardedRef) {
	const { state, ref, props } = useFieldControl(componentProps);
	return useRenderElement("input", componentProps, {
		ref: [forwardedRef, ref],
		state,
		props,
		stateAttributesMapping: fieldValidityMapping
	});
});
FieldControl.displayName = "FieldControl";
//#endregion
export { FieldControl as t };
