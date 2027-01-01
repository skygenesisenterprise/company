"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, f as useMergedRefs, n as useRenderElement, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { L as createChangeEventDetails, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as visuallyHiddenInput, r as visuallyHiddenInputPinned } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { t as useAriaLabelledBy } from "./useAriaLabelledBy-ju4ijub4k9ndfghj.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { n as useFieldItemContext } from "./FieldItemContext-btkdk5j7r0lfevml.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { r as dispatchClickWithModifiers, t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { n as useCompositeRootContext } from "./CompositeRootContext-olylki2uudb5vb7c.js";
import { t as resolveRenderedAriaLabel } from "./resolveRenderedAriaLabel-k1hoe2m354t5aof9.js";
import { t as handleHiddenInputInvalid } from "./handleHiddenInputInvalid-olkg1mdxj36jeq7x.js";
import { t as serializeValue } from "./serializeValue-mfyoz2utmkim6m1z.js";
import { t as ACTIVE_COMPOSITE_ITEM } from "./constants-cpziggjqhsbqb70g.js";
import { t as CompositeItem } from "./CompositeItem-bqx6c1qq5kmc0iqg.js";
import { n as useRadioGroupContext } from "./RadioGroupContext-r5yzayuwbxxb7cda.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/radio/root/RadioRootDataAttributes.mjs
var RadioRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	checked: () => checked,
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	touched: () => touched,
	unchecked: () => unchecked,
	valid: () => valid
});
/**
* Present when the radio is checked.
*/
const checked = "data-checked";
/**
* Present when the radio is not checked.
*/
const unchecked = "data-unchecked";
/**
* Present when the radio is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the radio is readonly.
*/
const readonly = "data-readonly";
/**
* Present when the radio is required.
*/
const required = "data-required";
/**
* Present when the radio is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the radio is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the radio has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the radio's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the radio is checked (when wrapped in Field.Root).
*/
const filled = "data-filled";
/**
* Present when the radio is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/radio/utils/stateAttributesMapping.mjs
const stateAttributesMapping = {
	checked(value) {
		if (value) return { [checked]: "" };
		return { [unchecked]: "" };
	},
	...transitionStatusMapping,
	...fieldValidityMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/radio/root/RadioRootContext.mjs
const RadioRootContext = /*#__PURE__*/ React$1.createContext(void 0);
RadioRootContext.displayName = "RadioRootContext";
function useRadioRootContext() {
	const value = React$1.useContext(RadioRootContext);
	if (value === void 0) throw new Error(formatErrorMessage(52, "RadioRootContext is missing. Radio parts must be placed within <Radio.Root>."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/radio/root/RadioRoot.mjs
/**
* Represents the radio button itself.
* Renders a `<span>` element and a hidden `<input>` beside.
*
* Documentation: [Base UI Radio](https://base-ui.com/react/components/radio-group)
*/
const RadioRoot = /*#__PURE__*/ React$1.forwardRef(function RadioRoot(componentProps, forwardedRef) {
	const { render, className, disabled: disabledProp = false, readOnly: readOnlyProp = false, required: requiredProp = false, "aria-labelledby": ariaLabelledByProp, value, inputRef: inputRefProp, nativeButton = false, id: idProp, style, ...elementProps } = componentProps;
	const groupContext = useRadioGroupContext();
	const compositeRootContext = useCompositeRootContext(true);
	const syncTabStop = groupContext ? compositeRootContext?.syncTabStop : void 0;
	const { disabled: disabledGroup, readOnly: readOnlyGroup, required: requiredGroup, form, checkedValue, touched = false, validation, name, setCheckedValue = NOOP, setTouched = NOOP, registerInputRef = NOOP } = groupContext ?? {};
	const { setTouched: setFieldTouched, setFilled, state: fieldState, disabled: fieldDisabled } = useFieldRootContext();
	const fieldItemContext = useFieldItemContext();
	const { labelId, getDescriptionProps } = useLabelableContext();
	const disabled = fieldDisabled || fieldItemContext.disabled || disabledGroup || disabledProp;
	const readOnly = readOnlyGroup || readOnlyProp;
	const required = requiredGroup || requiredProp;
	const checked = groupContext ? checkedValue === value : value === "";
	const radioRef = React$1.useRef(null);
	const setFieldFocused = useSetFieldFocused(disabled, radioRef);
	const inputRef = React$1.useRef(null);
	const registerFieldInput = validation?.registerInput;
	const registerInput = React$1.useCallback((element) => registerFieldInput?.(element, {
		controlRef: radioRef,
		value: void 0
	}), [registerFieldInput]);
	const mergedInputRef = useMergedRefs(inputRefProp, inputRef, registerInputRef, registerInput);
	useIsoLayoutEffect(() => {
		if (inputRef.current?.checked) setFilled(true);
	}, [setFilled]);
	useIsoLayoutEffect(() => {
		if (inputRef.current) registerInputRef(disabled && checked ? null : inputRef.current);
	}, [
		checked,
		disabled,
		registerInputRef
	]);
	useIsoLayoutEffect(() => {
		syncTabStop?.();
	}, [
		syncTabStop,
		checked,
		disabled
	]);
	const id = useBaseUiId();
	const inputId = useLabelableId({ id: idProp });
	const hiddenInputId = nativeButton ? void 0 : inputId;
	const rootProps = {
		role: "radio",
		"aria-checked": checked,
		"aria-labelledby": useAriaLabelledBy(ariaLabelledByProp, labelId, inputRef, !nativeButton, hiddenInputId, resolveRenderedAriaLabel(componentProps)),
		[ACTIVE_COMPOSITE_ITEM]: checked ? "" : void 0,
		id: nativeButton ? inputId : id,
		...disabledGroup && { tabIndex: -1 },
		onKeyDown(event) {
			if (event.key === "Enter") event.preventDefault();
		},
		onClick(event) {
			if (event.defaultPrevented || disabled || readOnly) return;
			event.preventDefault();
			const input = inputRef.current;
			if (!input) return;
			dispatchClickWithModifiers(input, event);
		},
		onFocus(event) {
			setFieldFocused(true);
			if (event.defaultPrevented || disabled || readOnly || !touched) return;
			inputRef.current?.click();
			setTouched(false);
		},
		onBlur() {
			if (!groupContext) setFieldFocused(false);
		}
	};
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton,
		composite: false
	});
	const inputProps = {
		type: "radio",
		ref: mergedInputRef,
		form,
		id: hiddenInputId,
		name,
		tabIndex: -1,
		style: name ? visuallyHiddenInput : visuallyHiddenInputPinned,
		onInvalid: handleHiddenInputInvalid,
		"aria-hidden": true,
		...value !== void 0 ? { value: serializeValue(value) } : EMPTY_OBJECT,
		disabled,
		checked,
		required,
		readOnly,
		onChange(event) {
			if (event.nativeEvent.defaultPrevented) return;
			if (disabled || readOnly || value === void 0) return;
			const details = createChangeEventDetails(none, event.nativeEvent);
			setCheckedValue(value, details);
			if (details.isCanceled) return;
			setFieldTouched(true);
		},
		onClick(event) {
			event.stopPropagation();
		},
		onFocus() {
			radioRef.current?.focus();
		}
	};
	const state = React$1.useMemo(() => ({
		...fieldState,
		required,
		disabled,
		readOnly,
		checked
	}), [
		fieldState,
		disabled,
		readOnly,
		checked,
		required
	]);
	const isRadioGroup = groupContext !== void 0;
	const refs = [
		forwardedRef,
		radioRef,
		buttonRef
	];
	const props = [
		rootProps,
		elementProps,
		getButtonProps,
		getDescriptionProps,
		validation ? (validationProps) => validation.getValidationProps(disabled, validationProps) : EMPTY_OBJECT
	];
	const element = useRenderElement("span", componentProps, {
		enabled: !isRadioGroup,
		state,
		ref: refs,
		props,
		stateAttributesMapping
	});
	return /*#__PURE__*/ jsxs(RadioRootContext.Provider, {
		value: state,
		children: [isRadioGroup ? /*#__PURE__*/ jsx(CompositeItem, {
			tag: "span",
			render,
			className,
			style,
			state,
			refs,
			props,
			stateAttributesMapping
		}) : element, /*#__PURE__*/ jsx("input", {
			...inputProps,
			suppressHydrationWarning: true
		})]
	});
});
RadioRoot.displayName = "RadioRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/radio/indicator/RadioIndicator.mjs
/**
* Indicates whether the radio button is selected.
* Renders a `<span>` element.
*
* Documentation: [Base UI Radio](https://base-ui.com/react/components/radio-group)
*/
const RadioIndicator = /*#__PURE__*/ React$1.forwardRef(function RadioIndicator(componentProps, forwardedRef) {
	const { render, className, style, keepMounted = false, ...elementProps } = componentProps;
	const rootState = useRadioRootContext();
	const rendered = rootState.checked;
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(rendered);
	const state = {
		...rootState,
		transitionStatus
	};
	const indicatorRef = React$1.useRef(null);
	useOpenChangeComplete({
		batch: true,
		enabled: !rendered,
		open: rendered,
		ref: indicatorRef,
		onComplete() {
			if (!rendered) setMounted(false);
		}
	});
	return useRenderElement("span", componentProps, {
		enabled: keepMounted || mounted,
		ref: [forwardedRef, indicatorRef],
		state,
		props: elementProps,
		stateAttributesMapping
	});
});
RadioIndicator.displayName = "RadioIndicator";
//#endregion
export { RadioRoot as n, RadioRootDataAttributes_exports as r, RadioIndicator as t };
