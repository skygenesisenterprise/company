"use client";
import { i as mergeProps, p as useRefWithInit, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { n as useLabelableContext, s as DEFAULT_VALIDITY_STATE } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/utils/getCombinedFieldValidityData.mjs
/**
* Combines the field's client-side, stateful validity data with the external invalid state to
* determine the field's true validity.
*/
function getCombinedFieldValidityData(validityData, invalid) {
	return {
		...validityData,
		state: {
			...validityData.state,
			valid: !invalid && validityData.state.valid
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/root/useFieldValidation.mjs
const validityKeys = Object.keys(DEFAULT_VALIDITY_STATE);
/**
* Whether an input participates in the surrounding Base UI Form. Inputs that are effectively
* disabled, or whose `form` attribute explicitly associates them with another form, are excluded.
* DOM position only matters when it associates the input with a different form. Otherwise, field
* registration is context-driven, so portaled inputs (for example inside a dialog) still belong to
* the form for both validation and values projected into `onFormSubmit`.
*/
function isEligibleInput(input, formElement) {
	if (input.matches(":disabled")) return false;
	if (!formElement || input.form === formElement) return true;
	return input.form === null && !input.hasAttribute("form");
}
/**
* Picks the input whose native validity should represent a field that owns several inputs (such as a
* checkbox or radio group). Prefers the first eligible currently-invalid input, where "first" follows
* registration order (mount order), and otherwise returns the first eligible input.
*/
function findRepresentativeInput(inputs, formElement) {
	let fallback = null;
	for (const input of inputs.keys()) {
		if (!isEligibleInput(input, formElement)) continue;
		if (!input.validity.valid) return input;
		fallback ??= input;
	}
	return fallback;
}
function makeState(customError) {
	return {
		...DEFAULT_VALIDITY_STATE,
		valid: !customError,
		customError
	};
}
function hasOtherError(validity, ignoredKey) {
	return validityKeys.some((key) => key !== "valid" && key !== "valueMissing" && key !== ignoredKey && validity[key]);
}
function getNativeErrors(element) {
	return element && element.validationMessage ? [element.validationMessage] : [];
}
function useFieldValidation(params) {
	const { elementRef, formRef } = useFormContext();
	const { setValidityData, validate, validityData, validationDebounceTime, invalid, markedDirtyRef, state, shouldValidateOnChange, validationMode, registeredFieldIdRef } = params;
	const { controlId, getDescriptionProps } = useLabelableContext();
	const timeout = useTimeout();
	const inputRef = React$1.useRef(null);
	const registeredInputs = useRefWithInit(() => /* @__PURE__ */ new Map()).current;
	const validationCommitIdRef = React$1.useRef(0);
	const customValidityRef = React$1.useRef(null);
	const registerInput = React$1.useCallback((element, registration) => {
		registeredInputs.set(element, registration);
		return () => {
			registeredInputs.delete(element);
		};
	}, [registeredInputs]);
	const getInputControl = useStableCallback(() => {
		const element = findRepresentativeInput(registeredInputs, elementRef.current);
		return element && registeredInputs.get(element)?.controlRef.current || null;
	});
	const commit = useStableCallback(async (value, revalidate = false) => {
		validationCommitIdRef.current += 1;
		const validationCommitId = validationCommitIdRef.current;
		function clearCustomValidity() {
			const record = customValidityRef.current;
			customValidityRef.current = null;
			if (record && (!record[0].willValidate || record[0].validationMessage === record[1])) record[0].setCustomValidity(record[2]);
		}
		function publish(validityState, errorMessages, externalInvalid = invalid) {
			const errors = validityState.valid === false ? errorMessages : [];
			const nextValidityData = {
				value,
				state: validityState,
				error: errors[0] ?? "",
				errors,
				initialValue: validityData.initialValue
			};
			const fieldId = registeredFieldIdRef.current ?? controlId ?? "";
			const currentFieldData = formRef.current.fields.get(fieldId);
			if (currentFieldData) formRef.current.fields.set(fieldId, {
				...currentFieldData,
				validityData: getCombinedFieldValidityData(nextValidityData, externalInvalid)
			});
			setValidityData(nextValidityData);
		}
		function resolveRepresentativeInput() {
			return registeredInputs.size > 0 ? findRepresentativeInput(registeredInputs, elementRef.current) : inputRef.current;
		}
		let element = resolveRepresentativeInput();
		function refreshState() {
			element = resolveRepresentativeInput();
			if (!element?.willValidate) return makeState(false);
			const { validity } = element;
			const computedState = {};
			for (const key of validityKeys) computedState[key] = validity[key];
			if (computedState.valueMissing && !markedDirtyRef.current && !hasOtherError(computedState)) {
				computedState.valid = true;
				computedState.valueMissing = false;
			}
			return computedState;
		}
		if (revalidate) {
			if (state.valid !== false || !element) return;
			if (!element.validity.valueMissing) {
				clearCustomValidity();
				const currentElement = resolveRepresentativeInput();
				const foreign = currentElement?.validity.customError ? getNativeErrors(currentElement) : [];
				publish(makeState(foreign.length > 0), foreign, false);
				return;
			}
			if (hasOtherError(element.validity, "customError")) return;
		}
		timeout.clear();
		clearCustomValidity();
		let nextState = refreshState();
		let validationErrors = getNativeErrors(element);
		if (validationErrors.length === 0 || shouldValidateOnChange()) {
			const formValues = {};
			formRef.current.fields.forEach((field) => {
				if (field.name) formValues[field.name] = field.getValue();
			});
			const resultOrPromise = validate(value, formValues);
			let result;
			if (resultOrPromise && typeof resultOrPromise === "object" && "then" in resultOrPromise) {
				if (nextState.valid === false || validationMode === "onSubmit" || !validityData.state.customError) {
					nextState.valid &&= null;
					publish(nextState, validationErrors);
				}
				result = await resultOrPromise;
				if (validationCommitId !== validationCommitIdRef.current) return;
				nextState = refreshState();
			} else result = resultOrPromise;
			validationErrors = result ? [].concat(result).filter(Boolean) : [];
			if (validationErrors.length > 0) {
				nextState.valid = false;
				nextState.customError = true;
				if (element?.willValidate) {
					const displaced = element.validity.customError ? element.validationMessage : "";
					const ownedMessage = validationErrors.join("\n").replace(/\r\n?/g, "\n");
					element.setCustomValidity(ownedMessage);
					customValidityRef.current = [
						element,
						ownedMessage,
						displaced
					];
				}
			} else validationErrors = getNativeErrors(element);
		}
		publish(nextState, validationErrors);
	});
	const change = useStableCallback((value, cancelPending = false) => {
		timeout.clear();
		validationCommitIdRef.current += 1;
		if (cancelPending) return;
		const validateOnChange = shouldValidateOnChange();
		if (validateOnChange && value !== "" && validationDebounceTime) timeout.start(validationDebounceTime, () => {
			commit(value);
		});
		else commit(value, !validateOnChange);
	});
	const getValidationProps = React$1.useCallback((disabled, externalProps = {}) => mergeProps(getDescriptionProps(externalProps), state.valid === false && !state.disabled && !disabled ? { "aria-invalid": true } : EMPTY_OBJECT), [
		getDescriptionProps,
		state.disabled,
		state.valid
	]);
	return React$1.useMemo(() => ({
		getValidationProps,
		inputRef,
		registeredInputs,
		registerInput,
		getInputControl,
		commit,
		change
	}), [
		getValidationProps,
		registeredInputs,
		registerInput,
		getInputControl,
		commit,
		change
	]);
}
//#endregion
export { useFieldValidation as n, getCombinedFieldValidityData as r, isEligibleInput as t };
