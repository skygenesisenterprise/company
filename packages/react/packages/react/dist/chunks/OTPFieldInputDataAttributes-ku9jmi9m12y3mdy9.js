"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as useMergedRefs, l as warn, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect, t as SafeReact } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { F as android, U as ownerDocument, V as contains, j as stopEvent, z as activeElement } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { L as createChangeEventDetails, R as createGenericEventDetails, _ as inputPaste, b as keyboard, g as inputClear, h as inputChange } from "./reason-parts-obo7xu8zj57hocn5.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { n as visuallyHiddenInput, r as visuallyHiddenInputPinned } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useAriaLabelledBy } from "./useAriaLabelledBy-ju4ijub4k9ndfghj.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as handleHiddenInputInvalid } from "./handleHiddenInputInvalid-olkg1mdxj36jeq7x.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import { t as Separator } from "./Separator-ezpz9k808jx2bic4.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/root/OTPFieldRootContext.mjs
const OTPFieldRootContext = /*#__PURE__*/ React$1.createContext(void 0);
OTPFieldRootContext.displayName = "OTPFieldRootContext";
function useOTPFieldRootContext() {
	const context = React$1.useContext(OTPFieldRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(98, "OTPFieldRootContext is missing. OTPField parts must be placed within <OTPField.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/utils/stateAttributesMapping.mjs
const rootStateAttributesMapping = {
	value: () => null,
	length: () => null,
	...fieldValidityMapping
};
const inputStateAttributesMapping = {
	value: () => null,
	index: () => null,
	...fieldValidityMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/utils/otp.mjs
const OTP_VALIDATION_CONFIG = {
	numeric: {
		slotPattern: "\\d{1}",
		getRootPattern: (length) => `\\d{${length}}`,
		regexp: /[^\d]/g,
		inputMode: "numeric"
	},
	alpha: {
		slotPattern: "[a-zA-Z]{1}",
		getRootPattern: (length) => `[a-zA-Z]{${length}}`,
		regexp: /[^a-zA-Z]/g,
		inputMode: "text"
	},
	alphanumeric: {
		slotPattern: "[a-zA-Z0-9]{1}",
		getRootPattern: (length) => `[a-zA-Z0-9]{${length}}`,
		regexp: /[^a-zA-Z0-9]/g,
		inputMode: "text"
	}
};
function getOTPValidationConfig(validationType) {
	return validationType === "none" ? null : OTP_VALIDATION_CONFIG[validationType];
}
function stripOTPWhitespace(value) {
	return (value ?? "").replace(/\s/g, "");
}
function applyOTPValidation(value, validation) {
	return validation ? value.replace(validation.regexp, "") : value;
}
/**
* Normalizes user-entered OTP text by stripping whitespace, applying validation and custom
* normalization, and clamping the final value to the configured slot count.
*/
function normalizeOTPValueWithDetails(value, length, validationType, normalizeValue) {
	const strippedValue = stripOTPWhitespace(value);
	const validation = getOTPValidationConfig(validationType);
	let normalizedValue = applyOTPValidation(strippedValue, validation);
	let didRejectCharacters = strippedValue.length > normalizedValue.length;
	if (normalizeValue) {
		const customNormalizedValue = normalizeValue(normalizedValue);
		didRejectCharacters ||= normalizedValue.length > customNormalizedValue.length;
		normalizedValue = applyOTPValidation(customNormalizedValue, validation);
		didRejectCharacters ||= customNormalizedValue.length > normalizedValue.length;
	}
	const maxLength = length < 0 ? 0 : length;
	const normalizedCharacters = Array.from(normalizedValue);
	return [normalizedCharacters.slice(0, maxLength).join(""), didRejectCharacters || normalizedCharacters.length > maxLength];
}
function normalizeOTPValue(value, length, validationType, normalizeValue) {
	return normalizeOTPValueWithDetails(value, length, validationType, normalizeValue)[0];
}
/**
* Replaces characters starting at the provided slot index, then re-normalizes the final OTP value
* so paste and multi-character edits stay contiguous and length-bounded.
*/
function replaceOTPValue(currentValue, index, nextValue, length, validationType, normalizeValue) {
	const normalizedValue = normalizeOTPValue(nextValue, length, validationType, normalizeValue);
	return normalizeOTPValue(`${currentValue.slice(0, index)}${normalizedValue}${currentValue.slice(index + normalizedValue.length)}`, length, validationType, normalizeValue);
}
function removeOTPCharacter(currentValue, index) {
	if (index < 0 || index >= currentValue.length) return currentValue;
	return `${currentValue.slice(0, index)}${currentValue.slice(index + 1)}`;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/root/OTPFieldRoot.mjs
/**
* Groups all OTP field parts and manages their state.
* Renders a `<div>` element.
*
* Documentation: [Base UI OTP Field](https://base-ui.com/react/components/otp-field)
*/
const OTPFieldRoot = /*#__PURE__*/ React$1.forwardRef(function OTPFieldRoot(componentProps, forwardedRef) {
	const { "aria-describedby": ariaDescribedByProp, "aria-labelledby": ariaLabelledByProp, id: idProp, autoComplete = "one-time-code", defaultValue = "", value: valueProp, onValueChange, onValueComplete: onValueCompleteProp, form, length, autoSubmit = false, mask = false, inputMode: inputModeProp, validationType = "numeric", normalizeValue, disabled: disabledProp = false, readOnly = false, required = false, name: nameProp, onValueInvalid, render, className, style, ...elementProps } = componentProps;
	const { setDirty, validityData, disabled: fieldDisabled, setFilled, invalid, name: fieldName, state: fieldState, validation, validationMode, setFocused: setFieldFocused, setTouched } = useFieldRootContext();
	const { clearErrors } = useFormContext();
	const { getDescriptionProps, labelId } = useLabelableContext();
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const [valueUnwrapped, setValueUnwrapped] = useControlled({
		controlled: valueProp,
		default: defaultValue,
		name: "OTPField",
		state: "value"
	});
	const rootRef = React$1.useRef(null);
	const inputRefs = React$1.useRef([]);
	const hiddenInputElementRef = React$1.useRef(null);
	const pendingFocusRef = React$1.useRef(null);
	const pendingCompleteValueRef = React$1.useRef(null);
	const firstInputRef = React$1.useMemo(() => ({ get current() {
		return inputRefs.current[0] ?? null;
	} }), []);
	const id = useLabelableId({ id: idProp });
	const ariaLabelledBy = useAriaLabelledBy(ariaLabelledByProp, labelId, firstInputRef, true, id);
	const inputAriaLabelledBy = ariaLabelledByProp == null ? ariaLabelledBy : void 0;
	const descriptionIds = [ariaDescribedByProp, getDescriptionProps({})["aria-describedby"]].join(" ").match(/\S+/g);
	const ariaDescribedBy = descriptionIds ? Array.from(new Set(descriptionIds)).join(" ") : void 0;
	const validationConfig = getOTPValidationConfig(validationType);
	const pattern = validationConfig?.slotPattern;
	const hiddenInputPattern = validationConfig?.getRootPattern(length);
	const inputMode = inputModeProp ?? validationConfig?.inputMode;
	const hasValidLength = Number.isInteger(length) && length > 0;
	const value = normalizeOTPValue(valueUnwrapped, length, validationType, normalizeValue);
	const valueRef = useValueAsRef(value);
	const filled = value !== "";
	const [inputCount, setInputCount] = React$1.useState(0);
	const [focusedIndex, setFocusedIndex] = React$1.useState(() => Math.min(value.length, length - 1));
	const [focused, setFocusedState] = React$1.useState(false);
	const activeIndex = focused ? Math.min(focusedIndex, Math.max(length - 1, 0)) : Math.min(value.length, length - 1);
	useIsoLayoutEffect(() => {
		setFilled(filled);
	}, [filled, setFilled]);
	React$1.useEffect(() => {
		if (!hasValidLength) warn(`<OTPField.Root> \`length\` must be a positive integer. Received \`length={${String(length)}}\`.`, SafeReact.captureOwnerStack?.() || "");
	}, [hasValidLength, length]);
	React$1.useEffect(() => {
		if (hasValidLength && inputCount !== 0 && inputCount !== length) warn(`<OTPField.Root> \`length\` must match the number of rendered <OTPField.Input /> parts. Received \`length={${length}}\` but rendered ${inputCount} input${inputCount === 1 ? "" : "s"}.`, SafeReact.captureOwnerStack?.() || "");
	}, [
		hasValidLength,
		inputCount,
		length
	]);
	useRegisterFieldControl(firstInputRef, id, value, void 0, !disabled, nameProp);
	const focusInput = useStableCallback((index) => {
		const targetIndex = clamp(index, 0, Math.max(inputRefs.current.length - 1, 0));
		const target = inputRefs.current[targetIndex];
		target?.focus();
		target?.select();
	});
	function completeValue(completedValue, eventDetails) {
		onValueCompleteProp?.(completedValue, eventDetails);
		if (!autoSubmit) return;
		let formElement = hiddenInputElementRef.current?.form ?? inputRefs.current[0]?.form ?? null;
		if (form) {
			const associatedElement = ownerDocument(rootRef.current).getElementById(form);
			if (associatedElement?.tagName === "FORM") formElement = associatedElement;
		}
		if (formElement && typeof formElement.requestSubmit === "function") formElement.requestSubmit();
	}
	useValueChanged(value, () => {
		clearErrors(name);
		setDirty(value !== validityData.initialValue);
		validation.change(value);
		const pendingFocus = pendingFocusRef.current;
		pendingFocusRef.current = null;
		if (pendingFocus?.value === value) focusInput(pendingFocus.index);
		const focusedElement = activeElement(ownerDocument(rootRef.current));
		if (focusedElement && inputRefs.current.indexOf(focusedElement) > value.length) {
			focusInput(value.length);
			setFocusedIndex(value.length);
		}
		const pendingCompleteValue = pendingCompleteValueRef.current;
		pendingCompleteValueRef.current = null;
		if (pendingCompleteValue?.value === value) completeValue(value, pendingCompleteValue.eventDetails);
	});
	const setValue = useStableCallback((nextValue, reason, event, focusIndex) => {
		const normalizedValue = normalizeOTPValue(nextValue, length, validationType, normalizeValue);
		const completeEventDetails = (reason === "input-change" || reason === "input-paste") && normalizedValue.length === length && (valueRef.current.length !== length || reason === "input-paste") ? createGenericEventDetails(reason, event) : null;
		if (normalizedValue === valueRef.current) {
			if (completeEventDetails != null) completeValue(normalizedValue, completeEventDetails);
			return null;
		}
		const details = createChangeEventDetails(reason, event);
		onValueChange?.(normalizedValue, details);
		if (details.isCanceled) return null;
		setValueUnwrapped(normalizedValue);
		if (focusIndex != null) pendingFocusRef.current = {
			index: focusIndex,
			value: normalizedValue
		};
		if (completeEventDetails != null) pendingCompleteValueRef.current = {
			value: normalizedValue,
			eventDetails: completeEventDetails
		};
		else if (normalizedValue.length !== length) pendingCompleteValueRef.current = null;
		return normalizedValue;
	});
	const normalizeInput = useStableCallback((rawValue, reason, event) => {
		const [normalizedValue, didRejectCharacters] = normalizeOTPValueWithDetails(rawValue, length, validationType, normalizeValue);
		if (didRejectCharacters) onValueInvalid?.(rawValue, createGenericEventDetails(reason, event));
		return normalizedValue;
	});
	const handleInputFocus = useStableCallback((index, event) => {
		if (index > valueRef.current.length) {
			focusInput(Math.min(valueRef.current.length, length - 1));
			return;
		}
		setFocusedIndex(index);
		event.currentTarget.select();
	});
	const handleInputBlur = useStableCallback((event) => {
		if (contains(rootRef.current, event.relatedTarget)) return;
		setTouched(true);
		setFocusedState(false);
		setFieldFocused(false);
		if (validationMode === "onBlur") validation.commit(valueRef.current);
	});
	const state = React$1.useMemo(() => ({
		...fieldState,
		complete: value.length === length,
		disabled,
		filled,
		focused,
		length,
		readOnly,
		required,
		value
	}), [
		disabled,
		fieldState,
		filled,
		focused,
		length,
		readOnly,
		required,
		value
	]);
	const contextValue = React$1.useMemo(() => ({
		autoComplete,
		activeIndex,
		form,
		focusInput,
		handleInputBlur,
		handleInputFocus,
		id,
		inputMode,
		inputAriaLabelledBy,
		invalid,
		mask,
		pattern,
		normalizeInput,
		normalizeValue,
		setValue,
		setFocused: setFocusedState,
		state,
		validationType
	}), [
		activeIndex,
		autoComplete,
		focusInput,
		form,
		handleInputBlur,
		handleInputFocus,
		id,
		inputMode,
		inputAriaLabelledBy,
		invalid,
		mask,
		pattern,
		normalizeInput,
		normalizeValue,
		setValue,
		state,
		validationType
	]);
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, rootRef],
		state,
		props: [{
			role: "group",
			"aria-describedby": ariaDescribedBy,
			"aria-labelledby": ariaLabelledBy
		}, elementProps],
		stateAttributesMapping: rootStateAttributesMapping
	});
	const hiddenInputRef = useMergedRefs(validation.inputRef, hiddenInputElementRef);
	return /*#__PURE__*/ jsx(CompositeList, {
		elementsRef: inputRefs,
		onMapChange: (newMap) => {
			setInputCount(newMap.size);
		},
		children: /*#__PURE__*/ jsxs(OTPFieldRootContext.Provider, {
			value: contextValue,
			children: [element, hasValidLength && /*#__PURE__*/ jsx("input", {
				...validation.getValidationProps(disabled, {
					onFocus() {
						focusInput(0);
					},
					onChange(event) {
						if (event.nativeEvent.defaultPrevented || disabled || readOnly) return;
						const { nativeEvent } = event;
						const committedValue = setValue(normalizeInput(event.currentTarget.value, "input-change", nativeEvent), "input-change", nativeEvent);
						if (committedValue) pendingFocusRef.current = {
							index: committedValue.length - 1,
							value: committedValue
						};
					}
				}),
				ref: hiddenInputRef,
				type: "text",
				id: id && name == null ? `${id}-hidden-input` : void 0,
				form,
				name,
				value,
				autoComplete,
				inputMode,
				minLength: length,
				maxLength: length,
				pattern: hiddenInputPattern,
				disabled,
				readOnly,
				required,
				"aria-hidden": true,
				tabIndex: -1,
				style: name ? visuallyHiddenInput : visuallyHiddenInputPinned,
				onInvalid: handleHiddenInputInvalid
			})]
		})
	});
});
OTPFieldRoot.displayName = "OTPFieldRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/input/OTPFieldInput.mjs
/**
* An individual OTP character input.
* Renders an `<input>` element.
*
* Documentation: [Base UI OTP Field](https://base-ui.com/react/components/otp-field)
*/
const OTPFieldInput = /*#__PURE__*/ React$1.forwardRef(function OTPFieldInput(componentProps, forwardedRef) {
	const { "aria-label": externalAriaLabel, "aria-labelledby": externalAriaLabelledBy, render, className, style, ...elementProps } = componentProps;
	const { activeIndex, autoComplete, form, focusInput, handleInputBlur, handleInputFocus, id, inputMode, inputAriaLabelledBy, invalid, mask, pattern, normalizeInput, normalizeValue, setFocused: setRootFocused, setValue, state, validationType } = useOTPFieldRootContext();
	const { disabled, length, readOnly, required, value } = state;
	const { ref: listItemRef, index } = useCompositeListItem({ guess: true });
	const inputRef = React$1.useRef(null);
	const setFocused = useSetFieldFocused(disabled, inputRef, setRootFocused);
	const direction = useDirection();
	const [composingValue, setComposingValue] = React$1.useState(null);
	const slotValue = value[index] ?? "";
	const inputState = {
		...state,
		value: slotValue,
		index,
		filled: slotValue !== ""
	};
	const ariaLabel = index === 0 ? void 0 : externalAriaLabel;
	React$1.useEffect(() => {
		if (index !== 0 || externalAriaLabel == null || inputRef.current?.labels?.length) return;
		const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
		warn("<OTPField.Input> ignores `aria-label` on the first input. Use a `<label>` or `<Field.Label>` to label the OTP field.", ownerStackMessage);
	}, [index, externalAriaLabel]);
	function commitValue(rawValue, reason, event) {
		const nextDigits = normalizeInput(rawValue, reason, event.nativeEvent);
		if (nextDigits === "") {
			if (reason === "input-change") {
				if (rawValue === "") setValue(removeOTPCharacter(value, index), inputClear, event.nativeEvent);
				else if (slotValue !== "") {
					event.currentTarget.value = slotValue;
					event.currentTarget.select();
				}
			}
			return;
		}
		setValue(replaceOTPValue(value, index, nextDigits, length, validationType, normalizeValue), reason, event.nativeEvent, Math.min(index + nextDigits.length, length - 1));
	}
	const inputProps = {
		id: index === 0 || id == null ? id : `${id}-${index + 1}`,
		value: composingValue ?? slotValue,
		type: mask ? "password" : "text",
		inputMode,
		autoComplete: index === 0 ? autoComplete : "off",
		autoCorrect: "off",
		spellCheck: "false",
		enterKeyHint: index === length - 1 ? "done" : "next",
		maxLength: index === 0 ? length : void 0,
		tabIndex: activeIndex === index ? 0 : -1,
		disabled,
		form,
		pattern,
		readOnly,
		required,
		"aria-labelledby": ariaLabel == null ? externalAriaLabelledBy ?? inputAriaLabelledBy : void 0,
		"aria-invalid": !disabled && invalid ? true : void 0,
		"aria-label": ariaLabel,
		onMouseDown(event) {
			if (event.defaultPrevented || disabled) return;
			event.preventDefault();
			focusInput(index);
		},
		onFocus(event) {
			if (event.defaultPrevented || disabled) return;
			setFocused(true);
			handleInputFocus(index, event);
		},
		onBlur(event) {
			if (event.defaultPrevented) return;
			handleInputBlur(event);
		},
		onCompositionStart() {
			if (!android) setComposingValue(slotValue);
		},
		onCompositionEnd(event) {
			if (composingValue == null) return;
			setComposingValue(null);
			if (!disabled && !readOnly) commitValue(event.currentTarget.value, inputChange, event);
		},
		onChange(event) {
			if (event.defaultPrevented || disabled || readOnly) return;
			if (composingValue != null) {
				setComposingValue(event.currentTarget.value);
				return;
			}
			commitValue(event.currentTarget.value, inputChange, event);
		},
		onKeyDown(event) {
			if (event.defaultPrevented || disabled || composingValue != null) return;
			const lastIndex = Math.max(length - 1, 0);
			const endTargetIndex = Math.min(value.length, lastIndex);
			const hasBoundaryModifier = (event.ctrlKey || event.metaKey) && !event.altKey;
			const isRtl = direction === "rtl";
			let navigationIndex;
			if (event.key === (isRtl ? "ArrowRight" : "ArrowLeft")) navigationIndex = hasBoundaryModifier ? 0 : index - 1;
			else if (event.key === (isRtl ? "ArrowLeft" : "ArrowRight")) navigationIndex = hasBoundaryModifier ? endTargetIndex : Math.min(lastIndex, index + 1);
			else if (event.key === "Home" || event.key === "ArrowUp") navigationIndex = 0;
			else if (event.key === "End" || event.key === "ArrowDown") navigationIndex = endTargetIndex;
			if (navigationIndex != null) {
				stopEvent(event);
				focusInput(navigationIndex);
				return;
			}
			if (readOnly) return;
			function setKeyboardValue(nextValue, targetIndex) {
				setValue(nextValue, keyboard, event.nativeEvent, targetIndex);
			}
			if (event.key === "Backspace" && hasBoundaryModifier) {
				stopEvent(event);
				setKeyboardValue("", 0);
				return;
			}
			if (event.key === "Delete") {
				stopEvent(event);
				setKeyboardValue(removeOTPCharacter(value, index), index);
				return;
			}
			const fullSelection = event.currentTarget.selectionStart === 0 && event.currentTarget.selectionEnd === event.currentTarget.value.length;
			if (event.key.length === 1 && fullSelection && slotValue === event.key) {
				stopEvent(event);
				if (index < length - 1) focusInput(index + 1);
				return;
			}
			if (event.key === "Backspace") {
				stopEvent(event);
				const targetIndex = Math.max(0, index - 1);
				setKeyboardValue(removeOTPCharacter(value, slotValue === "" ? targetIndex : index), targetIndex);
			}
		},
		onPaste(event) {
			if (event.defaultPrevented || disabled || readOnly) return;
			let rawValue = "";
			try {
				rawValue = event.clipboardData?.getData("text/plain") ?? "";
			} catch {
				{
					const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
					warn("<OTPField.Input> could not read clipboard text during paste handling.", ownerStackMessage);
				}
				return;
			}
			event.preventDefault();
			commitValue(rawValue, inputPaste, event);
		}
	};
	return useRenderElement("input", componentProps, {
		ref: [
			forwardedRef,
			listItemRef,
			inputRef
		],
		state: inputState,
		props: [inputProps, elementProps],
		stateAttributesMapping: inputStateAttributesMapping
	});
});
OTPFieldInput.displayName = "OTPFieldInput";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Input: () => OTPFieldInput,
	Root: () => OTPFieldRoot,
	Separator: () => Separator
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/root/OTPFieldRootDataAttributes.mjs
var OTPFieldRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	complete: () => complete$1,
	dirty: () => dirty$1,
	disabled: () => disabled$1,
	filled: () => filled$1,
	focused: () => focused$1,
	invalid: () => invalid$1,
	readonly: () => readonly$1,
	required: () => required$1,
	touched: () => touched$1,
	valid: () => valid$1
});
/**
* Present when all slots are filled.
*/
const complete$1 = "data-complete";
/**
* Present when the OTP field is disabled.
*/
const disabled$1 = "data-disabled";
/**
* Present when the OTP field is readonly.
*/
const readonly$1 = "data-readonly";
/**
* Present when the OTP field is required.
*/
const required$1 = "data-required";
/**
* Present when the OTP field is in a valid state (when wrapped in Field.Root).
*/
const valid$1 = "data-valid";
/**
* Present when the OTP field is in an invalid state (when wrapped in Field.Root).
*/
const invalid$1 = "data-invalid";
/**
* Present when the OTP field has been touched (when wrapped in Field.Root).
*/
const touched$1 = "data-touched";
/**
* Present when the OTP field's value has changed (when wrapped in Field.Root).
*/
const dirty$1 = "data-dirty";
/**
* Present when the OTP field contains at least one character.
*/
const filled$1 = "data-filled";
/**
* Present when one of the OTP field inputs is focused.
*/
const focused$1 = "data-focused";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/otp-field/input/OTPFieldInputDataAttributes.mjs
var OTPFieldInputDataAttributes_exports = /* @__PURE__ */ __exportAll({
	complete: () => complete,
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	touched: () => touched,
	valid: () => valid
});
/**
* Present when all slots are filled.
*/
const complete = "data-complete";
/**
* Present when the input contains a character.
*/
const filled = "data-filled";
/**
* Present when the OTP field is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the OTP field is readonly.
*/
const readonly = "data-readonly";
/**
* Present when the OTP field is required.
*/
const required = "data-required";
/**
* Present when the OTP field is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the OTP field is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the OTP field has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the OTP field's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when any OTP field input is focused.
*/
const focused = "data-focused";
//#endregion
export { OTPFieldRootDataAttributes_exports as n, index_parts_exports as r, OTPFieldInputDataAttributes_exports as t };
