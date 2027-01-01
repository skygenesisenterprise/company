"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as useMergedRefs, l as warn, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect, t as SafeReact } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { w as getWindow } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { H as getTarget, L as ios, N as gecko, P as webkit, U as ownerDocument, z as activeElement } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { t as mergeCleanups } from "./mergeCleanups-krc2kpwtm4pci3mu.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { F as wheel, L as createChangeEventDetails, O as scrub, R as createGenericEventDetails, _ as inputPaste, b as keyboard, f as incrementPress, g as inputClear, h as inputChange, m as inputBlur, o as decrementPress, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { t as useForcedRerendering } from "./useForcedRerendering-i5f6vdg8tc4lb3eh.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { n as visuallyHiddenInput, r as visuallyHiddenInputPinned } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { t as handleHiddenInputInvalid } from "./handleHiddenInputInvalid-olkg1mdxj36jeq7x.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { n as getFormatter, t as formatNumber } from "./formatNumber-ox5kzmi4zhumuxni.js";
import { i as usePressAndHold, n as shiftDecimal, r as isTouchLikePointerType, t as getDecimalPrecision } from "./decimal-o114utddqjk53cc0.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/root/NumberFieldRootContext.mjs
const NumberFieldRootContext = /*#__PURE__*/ React$1.createContext(void 0);
NumberFieldRootContext.displayName = "NumberFieldRootContext";
function useNumberFieldRootContext() {
	const context = React$1.useContext(NumberFieldRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(43, "NumberFieldRootContext is missing. NumberField parts must be placed within <NumberField.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/utils/stateAttributesMapping.mjs
const stateAttributesMapping = {
	inputValue: () => null,
	value: () => null,
	...fieldValidityMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/utils/parse.mjs
const HAN_NUMERALS = "零〇一二三四五六七八九";
const PERCENT_RE = /[%٪％﹪]/;
const PERMILLE_RE = /[‰؉]/;
const ARABIC_PERSIAN_DETECT_RE = /[٠-٩۰-۹]/;
const HAN_DETECT_RE = /[零〇一二三四五六七八九]/;
const ANY_NUMERAL_DETECT_RE = /[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;
function isNumeralChar(char) {
	return ANY_NUMERAL_DETECT_RE.test(char);
}
const SPACE_SEPARATOR_RE = /\p{Zs}/u;
const FORMAT_CONTROL_DETECT_RE = /\p{Cf}/u;
const FORMAT_CONTROL_GLOBAL_RE = /\p{Cf}/gu;
const ANY_MINUS_RE = /[-−－‒–—﹣]/gu;
const ANY_PLUS_RE = /[+＋﹢]/gu;
const ANY_MINUS_DETECT_RE = /[-−－‒–—﹣]/;
const SIGN_RE = /[-−－‒–—﹣+＋﹢]/;
const MINUS_SIGNS = "-−－‒–—﹣";
const FORMAT_SAMPLES = [
	1111111.1,
	11111.1,
	0,
	1,
	2,
	3,
	5,
	6,
	7,
	11,
	21,
	100,
	.02,
	1.01,
	1.5,
	1.49,
	1e6
];
function getLocaleDetails(formatter, locale, options) {
	const symbols = {};
	const labels = /* @__PURE__ */ new Set();
	const digits = [];
	const groups = /* @__PURE__ */ new Set();
	const decimals = /* @__PURE__ */ new Set();
	let keys = ".,．，٫٬+＋﹢";
	function readParts(source, sample, collectDigits = false) {
		let integer = "";
		for (const { type, value } of source.formatToParts(sample)) {
			symbols[type] ??= value;
			if (type === "decimal") decimals.add(value);
			else if (type === "group") groups.add(value);
			else if (type === "currency" || type === "unit" || type === "literal" && /\p{L}/u.test(value)) labels.add(value.replace(FORMAT_CONTROL_GLOBAL_RE, ""));
			else if (collectDigits && type === "integer") integer += value;
			if (type !== "compact") keys += type === "group" && /['’]/.test(value) ? "'’" : value;
		}
		if (collectDigits) digits.unshift(...Array.from(integer).reverse());
	}
	FORMAT_SAMPLES.forEach((sample) => readParts(formatter, sample));
	const displayGroup = symbols.group;
	const digitSample = 9876543210.1;
	if (options?.style === "currency") {
		const { style, currency, currencyDisplay, numberingSystem } = options;
		readParts(getFormatter(locale, {
			style,
			currency,
			currencyDisplay,
			numberingSystem,
			minimumFractionDigits: 1,
			useGrouping: true
		}), digitSample);
	}
	if (options?.numberingSystem) readParts(getFormatter(locale, {
		numberingSystem: options.numberingSystem,
		useGrouping: true
	}), digitSample, true);
	readParts(getFormatter(locale, { useGrouping: true }), digitSample, true);
	if (SPACE_SEPARATOR_RE.test(keys)) keys += " ";
	const unit = options?.style === "unit" ? options.unit : void 0;
	if (options?.style === "percent" || unit === "percent") keys += "%٪％﹪";
	if (options?.style === "percent" || unit === "permille") keys += "‰؉";
	if (ANY_MINUS_DETECT_RE.test(keys)) keys += MINUS_SIGNS;
	return {
		...symbols,
		decimal: symbols.decimal ?? ".",
		group: displayGroup,
		decimals: Array.from(decimals),
		groups,
		digits,
		keys,
		signedKeys: keys + MINUS_SIGNS + (options?.currencySign === "accounting" ? "()" : ""),
		labels: Array.from(labels).sort((a, b) => b.length - a.length)
	};
}
const localeDetails = /* @__PURE__ */ new WeakMap();
function getNumberLocaleDetails(locale, options) {
	const formatter = getFormatter(locale, options);
	let details = localeDetails.get(formatter);
	if (!details) {
		details = getLocaleDetails(formatter, locale, options);
		localeDetails.set(formatter, details);
	}
	return details;
}
function parseNumber(formattedNumber, locale, options) {
	let input = formattedNumber.replace(FORMAT_CONTROL_GLOBAL_RE, "").trim();
	let computedLocale = locale;
	if (computedLocale === void 0) {
		if (ARABIC_PERSIAN_DETECT_RE.test(input)) computedLocale = "ar";
		else if (HAN_DETECT_RE.test(input)) computedLocale = "zh";
	}
	const { groups, decimals, decimal, group: displayGroup, exponentSeparator, labels, digits } = getNumberLocaleDetails(computedLocale, options);
	input = input.replace(ANY_MINUS_RE, "-").replace(ANY_PLUS_RE, "+");
	const labeledInput = input;
	for (const label of labels) if (label !== decimal) input = input.replaceAll(label, "");
	const percent = PERCENT_RE.test(input);
	const permille = PERMILLE_RE.test(input);
	let displayPunctuation = input !== labeledInput || percent || permille;
	input = input.replace(/[%٪％﹪‰؉]/g, "");
	const toAsciiDigits = (text, readInput = false) => text.replace(/[\p{Nd}零〇一二三四五六七八九]/gu, (ch) => {
		const localeDigit = digits.indexOf(ch);
		const hanDigit = HAN_NUMERALS.indexOf(ch);
		if (localeDigit !== -1) {
			if (readInput && localeDigit >= 10) displayPunctuation = true;
			return String(localeDigit % 10);
		}
		if (hanDigit !== -1) return String(Math.max(hanDigit - 1, 0));
		return isNumeralChar(ch) ? String(ch.charCodeAt(0) % 16) : ch;
	});
	input = toAsciiDigits(input, true);
	if (exponentSeparator) input = input.replaceAll(toAsciiDigits(exponentSeparator), "e");
	if (options?.currencySign === "accounting") input = input.replace(/^\s*\(/, "-");
	let isNegative = false;
	input = input.replace(/^\s*[+-]\s*|(?<![\p{L}\p{M}])[+-]\s*$/gu, (sign) => {
		isNegative ||= sign.includes("-");
		return "";
	});
	input = input.replace(/(\d\p{Zs}+\d+)[.,](?=\d+(?![\d.,]))/u, `$1${decimal}`).replace(/(?<=\d)\p{Zs}+(?=\d)/gu, "");
	const labeledGroup = displayPunctuation && (displayGroup && /^\s*\d+(\D+)/u.exec(input)?.[1] === displayGroup ? displayGroup : /^\s*[1-9]\d{0,2}(\D+)\d{3}(?!\d)/u.exec(input)?.[1]);
	const textWithGroups = input;
	const lastDecimal = Math.max(...decimals.map((mark) => textWithGroups.lastIndexOf(mark)));
	for (const separator of groups) {
		const index = textWithGroups.indexOf(separator);
		if (index >= 0 && index === textWithGroups.lastIndexOf(separator) && (index === lastDecimal || lastDecimal < index && separator === "." && separator !== displayGroup) && (separator === decimal || separator !== labeledGroup)) {
			if (lastDecimal >= 0 && index > lastDecimal) input = input.replace(/(,\d{3})\.\s*$/, "$1.0");
			continue;
		}
		let groupPattern = separator;
		if (SPACE_SEPARATOR_RE.test(separator)) groupPattern = /\p{Zs}/gu;
		else if (/['’]/.test(separator)) groupPattern = /['’]/g;
		input = input.replaceAll(groupPattern, "");
	}
	for (const mark of decimals) input = input.replaceAll(mark, ".");
	let unformatted = input.replace(/[．٫]/g, ".").replace(/[，٬]/g, "").replace(/\.(?!\d)/g, "").trim();
	unformatted = unformatted.replace(/\.(?=[^.]*\.)/g, "");
	if (input.includes("∞")) return null;
	let num = parseFloat((isNegative ? "-" : "") + unformatted);
	if (permille) num = shiftDecimal(num, -3);
	else if (!(options?.style === "unit" && options.unit === "percent") && (percent || options?.style === "percent")) num = shiftDecimal(num, -2);
	return Number.isFinite(num) ? num : null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/utils/validate.mjs
const STEP_EPSILON_FACTOR = 1e-10;
const MAX_FLOATING_POINT_CLEANUP_DELTA = 1e-10;
const roundingOptions = [
	"maximumFractionDigits",
	"minimumFractionDigits",
	"maximumSignificantDigits",
	"minimumSignificantDigits",
	"roundingIncrement",
	"roundingMode",
	"roundingPriority"
];
function hasNumberFormatRoundingOptions(format) {
	return format != null && roundingOptions.some((option) => format[option] != null);
}
function cleanWithinTolerance(value, tolerance, rounded = Number(value.toPrecision(15))) {
	return Math.abs(rounded - value) <= Math.min(tolerance, MAX_FLOATING_POINT_CLEANUP_DELTA) ? rounded : value;
}
function removeFloatingPointErrors(value, format) {
	if (!Number.isFinite(value)) return value;
	if (!hasNumberFormatRoundingOptions(format)) return cleanWithinTolerance(value, Number.EPSILON * Math.max(1, Math.abs(value)));
	const formatter = getFormatter("en-US", {
		...format,
		signDisplay: "auto",
		currencySign: "standard",
		notation: format.notation === "compact" ? "standard" : format.notation,
		useGrouping: false
	});
	const roundedText = formatter.format(value);
	const roundedValue = parseNumber(roundedText, "en-US", format);
	return roundedValue !== null && formatter.format(roundedValue) === roundedText ? roundedValue : value;
}
function modulo(value, size) {
	const remainder = value % size;
	return remainder < 0 ? remainder + size : remainder;
}
function stepOperand(value, step, places, snap = false) {
	if (getDecimalPrecision(value) <= places) return value;
	const tolerance = Math.abs(step) * STEP_EPSILON_FACTOR;
	if (snap) return cleanWithinTolerance(value, tolerance, shiftDecimal(Math.round(shiftDecimal(value, places)), -places));
	return cleanWithinTolerance(value, Math.min(Number.EPSILON * Math.abs(value), tolerance));
}
function stepExactly(previousValue, steps, step, base, nearest) {
	const stepPlaces = getDecimalPrecision(step);
	const gridBase = stepOperand(base ?? 0, step, stepPlaces);
	const gridPlaces = Math.max(stepPlaces, getDecimalPrecision(gridBase));
	const previous = stepOperand(previousValue, step, gridPlaces, base !== void 0 && !nearest);
	const places = Math.max(getDecimalPrecision(previous), gridPlaces);
	const start = shiftDecimal(previous, places);
	const stride = shiftDecimal(step, places);
	const origin = shiftDecimal(gridBase, places);
	const delta = steps * stride;
	let result = start + delta;
	if (![
		start,
		stride,
		origin,
		delta,
		result
	].every(Number.isSafeInteger)) return;
	if (base !== void 0) {
		const size = Math.abs(stride);
		const offset = modulo(result, size) - modulo(origin, size);
		result += snapDistance(offset, stride, nearest) - offset;
	}
	return Number.isSafeInteger(result) ? shiftDecimal(result, -places) : void 0;
}
function snapDistance(distance, step, nearest) {
	return (nearest ? Math.round : Math.floor)(distance / step) * step;
}
function toValidatedNumber(value, step, minWithDefault, maxWithDefault, base, format, small, shouldClamp, steps) {
	if (value === null) return value;
	const target = step !== void 0 && steps !== void 0 ? value + step * steps : value;
	const wholeMove = steps !== void 0 && Number.isInteger(steps);
	const exactValue = step && wholeMove ? stepExactly(value, steps, step, base, small) : void 0;
	let nextValue = exactValue ?? (step && base !== void 0 ? base + snapDistance(target - base + step * STEP_EPSILON_FACTOR, step, small) : target);
	if (shouldClamp) nextValue = clamp(nextValue, minWithDefault, maxWithDefault);
	const explicitRounding = hasNumberFormatRoundingOptions(format);
	if ((step == null || exactValue !== void 0) && !explicitRounding) return nextValue;
	nextValue = removeFloatingPointErrors(nextValue, format);
	if (wholeMove && !explicitRounding && Math.sign(nextValue - value) !== Math.sign(target - value)) nextValue = target;
	return shouldClamp ? clamp(nextValue, minWithDefault, maxWithDefault) : nextValue;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/root/NumberFieldRoot.mjs
/**
* Groups all parts of the number field and manages its state.
* Renders a `<div>` element.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldRoot = /*#__PURE__*/ React$1.forwardRef(function NumberFieldRoot(componentProps, forwardedRef) {
	const { id: idProp, min, max, smallStep = .1, step: stepProp = 1, largeStep = 10, required = false, disabled: disabledProp = false, readOnly = false, form, name: nameProp, defaultValue = null, value: valueProp, onValueChange: onValueChangeProp, onValueCommitted: onValueCommittedProp, allowWheelScrub = false, snapOnStep = false, allowOutOfRange = false, format, locale, render, className, inputRef: inputRefProp, style, ...elementProps } = componentProps;
	const { setDirty, validityData, disabled: fieldDisabled, setFilled, name: fieldName, state: fieldState, validation } = useFieldRootContext();
	const { clearErrors } = useFormContext();
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const step = stepProp === "any" ? 1 : stepProp;
	const [isScrubbing, setIsScrubbing] = React$1.useState(false);
	const minWithDefault = min ?? Number.MIN_SAFE_INTEGER;
	const maxWithDefault = max ?? Number.MAX_SAFE_INTEGER;
	const inputRef = React$1.useRef(null);
	const hiddenInputRef = useMergedRefs(inputRefProp, validation.inputRef);
	const id = useLabelableId({ id: idProp });
	const [value, setValueUnwrapped] = useControlled({
		controlled: valueProp,
		default: defaultValue,
		name: "NumberField",
		state: "value"
	});
	const valueRef = useValueAsRef(value);
	useIsoLayoutEffect(() => {
		setFilled(value !== null);
	}, [setFilled, value]);
	const forceRender = useForcedRerendering();
	const formatOptionsRef = useValueAsRef(format);
	const hasPendingCommitRef = React$1.useRef(false);
	const onValueCommitted = useStableCallback((nextValue, eventDetails) => {
		hasPendingCommitRef.current = false;
		onValueCommittedProp?.(nextValue, eventDetails);
	});
	const allowInputSyncRef = React$1.useRef(true);
	const lastChangedValueRef = React$1.useRef(null);
	const [inputValue, setInputValue] = React$1.useState(() => formatNumber(value, locale, format));
	const [inputMode, setInputMode] = React$1.useState("numeric");
	const allowNegative = minWithDefault < 0 || allowOutOfRange;
	const getStepAmount = useStableCallback((event) => {
		if (event?.altKey) return smallStep;
		if (event?.shiftKey) return largeStep;
		return step;
	});
	const setValue = useStableCallback((unvalidatedValue, details, signedStep, steps) => {
		const eventWithOptionalKeyState = details.event;
		const isInputReason = details.reason.startsWith("input-") || details.reason === "none";
		const shouldClampValue = !allowOutOfRange || !isInputReason;
		const validatedValue = toValidatedNumber(unvalidatedValue, signedStep, minWithDefault, maxWithDefault, snapOnStep ? min ?? 0 : void 0, formatOptionsRef.current, eventWithOptionalKeyState?.altKey ?? false, shouldClampValue, steps);
		const shouldFireChange = validatedValue !== value || isInputReason && (unvalidatedValue !== value || allowInputSyncRef.current === false);
		if (shouldFireChange) {
			onValueChangeProp?.(validatedValue, details);
			if (details.isCanceled) return false;
			setValueUnwrapped(validatedValue);
			setDirty(validatedValue !== validityData.initialValue);
			hasPendingCommitRef.current = true;
		}
		lastChangedValueRef.current = validatedValue;
		if (allowInputSyncRef.current) setInputValue(formatNumber(validatedValue, locale, format));
		forceRender();
		return shouldFireChange;
	});
	const incrementValue = useStableCallback(({ direction, currentValue, event, reason, steps = 1 }) => {
		const prevValue = currentValue == null ? valueRef.current : currentValue;
		const nativeEvent = event;
		if (typeof prevValue !== "number") return setValue(0, createChangeEventDetails(reason, nativeEvent));
		return setValue(prevValue, createChangeEventDetails(reason, nativeEvent, void 0, { direction }), getStepAmount(event) * direction, steps);
	});
	useIsoLayoutEffect(function syncFormattedInputValueOnValueChange() {
		if (!allowInputSyncRef.current) return;
		const nextInputValue = formatNumber(value, locale, format);
		if (nextInputValue !== inputValue) setInputValue(nextInputValue);
	});
	useIsoLayoutEffect(function setDynamicInputModeForIOS() {
		if (!ios) return;
		setInputMode(minWithDefault >= 0 ? "decimal" : "text");
	}, [minWithDefault]);
	const focusInput = useStableCallback(() => {
		const input = inputRef.current;
		if (!input) return;
		const length = input.value.length;
		input.setSelectionRange(length, length);
		input.focus();
	});
	React$1.useEffect(function registerElementWheelListener() {
		const element = inputRef.current;
		if (disabled || readOnly || !allowWheelScrub || !element) return;
		function handleWheel(event) {
			if (event.ctrlKey || activeElement(ownerDocument(inputRef.current)) !== inputRef.current) return;
			const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
			const delta = event.shiftKey && isHorizontal ? event.deltaX : event.deltaY;
			if (delta === 0 || !event.shiftKey && isHorizontal) return;
			event.preventDefault();
			allowInputSyncRef.current = true;
			if (incrementValue({
				direction: delta > 0 ? -1 : 1,
				event,
				reason: "wheel"
			})) onValueCommitted(lastChangedValueRef.current, createGenericEventDetails(wheel, event));
		}
		return addEventListener(element, "wheel", handleWheel);
	}, [
		allowWheelScrub,
		incrementValue,
		disabled,
		readOnly,
		onValueCommitted
	]);
	const state = React$1.useMemo(() => ({
		...fieldState,
		disabled,
		readOnly,
		required,
		value,
		inputValue,
		scrubbing: isScrubbing
	}), [
		fieldState,
		disabled,
		readOnly,
		required,
		value,
		inputValue,
		isScrubbing
	]);
	const contextValue = React$1.useMemo(() => ({
		inputRef,
		focusInput,
		minWithDefault,
		maxWithDefault,
		id,
		form,
		setValue,
		incrementValue,
		getStepAmount,
		allowInputSyncRef,
		formatOptionsRef,
		valueRef,
		lastChangedValueRef,
		hasPendingCommitRef,
		name,
		nameProp,
		inputMode,
		allowNegative,
		min,
		max,
		setInputValue,
		locale,
		setIsScrubbing,
		state,
		onValueCommitted
	}), [
		focusInput,
		minWithDefault,
		maxWithDefault,
		id,
		form,
		setValue,
		incrementValue,
		getStepAmount,
		formatOptionsRef,
		valueRef,
		name,
		nameProp,
		inputMode,
		allowNegative,
		min,
		max,
		locale,
		state,
		onValueCommitted
	]);
	const element = useRenderElement("div", componentProps, {
		ref: forwardedRef,
		state,
		props: elementProps,
		stateAttributesMapping
	});
	return /*#__PURE__*/ jsxs(NumberFieldRootContext.Provider, {
		value: contextValue,
		children: [element, /*#__PURE__*/ jsx("input", {
			...validation.getValidationProps(disabled, {
				onFocus: focusInput,
				onChange(event) {
					if (event.nativeEvent.defaultPrevented || disabled || readOnly) return;
					const nextValue = event.currentTarget.valueAsNumber;
					const parsedValue = Number.isNaN(nextValue) ? null : nextValue;
					setValue(parsedValue, createChangeEventDetails(none, event.nativeEvent));
					clearErrors(name);
					validation.change(lastChangedValueRef.current ?? parsedValue);
				}
			}),
			ref: hiddenInputRef,
			type: "number",
			form,
			name,
			value: value ?? "",
			min,
			max,
			step: stepProp,
			disabled,
			readOnly,
			required,
			"aria-hidden": true,
			tabIndex: -1,
			style: name ? visuallyHiddenInput : visuallyHiddenInputPinned,
			onInvalid: handleHiddenInputInvalid,
			suppressHydrationWarning: true
		})]
	});
});
NumberFieldRoot.displayName = "NumberFieldRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/group/NumberFieldGroup.mjs
/**
* Groups the input with the increment and decrement buttons.
* Renders a `<div>` element.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldGroup = /*#__PURE__*/ React$1.forwardRef(function NumberFieldGroup(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { state } = useNumberFieldRootContext();
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		state,
		props: [{ role: "group" }, elementProps],
		stateAttributesMapping
	});
});
NumberFieldGroup.displayName = "NumberFieldGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/root/useNumberFieldStepperButton.mjs
const SELECT_NONE_STYLE = {
	WebkitUserSelect: "none",
	userSelect: "none"
};
/**
* Shared implementation for the increment and decrement stepper buttons. They differ only in the
* direction they step and the boundary (`max` vs `min`) at which they become disabled.
*/
function useNumberFieldStepperButton(componentProps, forwardedRef, isIncrement) {
	const { render, className, disabled: disabledProp = false, nativeButton = true, style, ...elementProps } = componentProps;
	const { allowInputSyncRef, formatOptionsRef, id, incrementValue, inputRef, focusInput, maxWithDefault, minWithDefault, setValue, state, valueRef, locale, lastChangedValueRef, onValueCommitted } = useNumberFieldRootContext();
	const { disabled: contextDisabled, readOnly, value, inputValue } = state;
	const disabled = disabledProp || contextDisabled || value != null && (isIncrement ? value >= maxWithDefault : value <= minWithDefault);
	const direction = isIncrement ? 1 : -1;
	const pressReason = isIncrement ? incrementPress : decrementPress;
	function commitValue(nativeEvent) {
		const shouldCommitInputValue = !allowInputSyncRef.current;
		allowInputSyncRef.current = true;
		if (!shouldCommitInputValue) {
			lastChangedValueRef.current = valueRef.current;
			return;
		}
		const parsedValue = parseNumber(inputValue, locale, formatOptionsRef.current);
		if (parsedValue !== null) {
			const details = createChangeEventDetails(pressReason, nativeEvent);
			setValue(parsedValue, details);
			if (!details.isCanceled) valueRef.current = parsedValue;
		}
	}
	const { pointerHandlers, shouldSkipClick } = usePressAndHold({
		disabled: disabled || readOnly,
		elementRef: inputRef,
		tick: (triggerEvent) => incrementValue({
			direction,
			event: triggerEvent,
			reason: pressReason
		}),
		onStop(nativeEvent) {
			const committed = lastChangedValueRef.current ?? valueRef.current;
			onValueCommitted(committed, createGenericEventDetails(pressReason, nativeEvent));
		}
	});
	const props = {
		disabled,
		"aria-label": isIncrement ? "Increase" : "Decrease",
		"aria-controls": id,
		tabIndex: -1,
		style: SELECT_NONE_STYLE,
		...pointerHandlers,
		onClick(event) {
			if (event.defaultPrevented || disabled || readOnly || shouldSkipClick(event)) return;
			commitValue(event.nativeEvent);
			const prev = valueRef.current;
			incrementValue({
				direction,
				event: event.nativeEvent,
				reason: pressReason
			});
			const committed = lastChangedValueRef.current ?? valueRef.current;
			if (committed !== prev) onValueCommitted(committed, createGenericEventDetails(pressReason, event.nativeEvent));
		},
		onPointerDown(event) {
			if (event.defaultPrevented || readOnly || event.button || disabled) return;
			commitValue(event.nativeEvent);
			lastChangedValueRef.current = null;
			if (!isTouchLikePointerType(event.pointerType)) focusInput();
			pointerHandlers.onPointerDown(event);
		}
	};
	const { getButtonProps, buttonRef } = useButton({
		disabled: disabled || readOnly,
		native: nativeButton,
		focusableWhenDisabled: true
	});
	return useRenderElement("button", componentProps, {
		ref: [forwardedRef, buttonRef],
		state: {
			...state,
			disabled
		},
		props: [
			props,
			elementProps,
			getButtonProps
		],
		stateAttributesMapping
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrement.mjs
/**
* A stepper button that increases the field value when clicked.
* Renders a `<button>` element.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldIncrement = /*#__PURE__*/ React$1.forwardRef(function NumberFieldIncrement(componentProps, forwardedRef) {
	return useNumberFieldStepperButton(componentProps, forwardedRef, true);
});
NumberFieldIncrement.displayName = "NumberFieldIncrement";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/decrement/NumberFieldDecrement.mjs
/**
* A stepper button that decreases the field value when clicked.
* Renders a `<button>` element.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldDecrement = /*#__PURE__*/ React$1.forwardRef(function NumberFieldDecrement(componentProps, forwardedRef) {
	return useNumberFieldStepperButton(componentProps, forwardedRef, false);
});
NumberFieldDecrement.displayName = "NumberFieldDecrement";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/input/NumberFieldInput.mjs
const NAVIGATE_KEYS = /* @__PURE__ */ new Set([
	"Backspace",
	"Delete",
	"ArrowLeft",
	"ArrowRight",
	"Tab",
	"Enter",
	"Escape"
]);
/**
* The native input control in the number field.
* Renders an `<input>` element.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldInput = /*#__PURE__*/ React$1.forwardRef(function NumberFieldInput(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { allowInputSyncRef, formatOptionsRef, allowNegative, id, form, incrementValue, inputMode, max, min, name, nameProp, setValue, state, setInputValue, locale, inputRef, onValueCommitted, lastChangedValueRef, hasPendingCommitRef, valueRef } = useNumberFieldRootContext();
	const { disabled, readOnly, required, value, inputValue } = state;
	const keySet = allowNegative ? "signedKeys" : "keys";
	const { clearErrors } = useFormContext();
	const { validationMode, setTouched, invalid, shouldValidateOnChange, validation } = useFieldRootContext();
	const { labelId } = useLabelableContext();
	const setFocused = useSetFieldFocused(disabled, inputRef);
	const blockRevalidationRef = React$1.useRef(false);
	const pendingCaretRef = React$1.useRef(null);
	useRegisterFieldControl(inputRef, id, value, void 0, !disabled, nameProp);
	useIsoLayoutEffect(() => {
		if (pendingCaretRef.current != null) {
			const caret = pendingCaretRef.current;
			pendingCaretRef.current = null;
			inputRef.current?.setSelectionRange(caret, caret);
		}
	});
	useValueChanged(value, () => {
		clearErrors(name);
		if (blockRevalidationRef.current && !shouldValidateOnChange()) {
			blockRevalidationRef.current = false;
			return;
		}
		validation.change(value);
	});
	return useRenderElement("input", componentProps, {
		ref: [forwardedRef, inputRef],
		state,
		props: [
			{
				id,
				form,
				required,
				disabled,
				readOnly,
				inputMode,
				value: inputValue,
				type: "text",
				autoComplete: "off",
				autoCorrect: "off",
				spellCheck: "false",
				"aria-roledescription": "Number field",
				"aria-invalid": !disabled && invalid ? true : void 0,
				"aria-labelledby": labelId,
				suppressHydrationWarning: true,
				onFocus(event) {
					if (event.defaultPrevented || disabled) return;
					setFocused(true);
				},
				onBlur(event) {
					if (event.defaultPrevented || disabled) return;
					setTouched(true);
					setFocused(false);
					if (readOnly) return;
					const hadManualInput = !allowInputSyncRef.current;
					const hadPendingProgrammaticChange = hasPendingCommitRef.current;
					allowInputSyncRef.current = true;
					if (inputValue.trim() === "") {
						const clearDetails = createChangeEventDetails(inputClear, event.nativeEvent);
						setValue(null, clearDetails);
						if (clearDetails.isCanceled) return;
						if (validationMode === "onBlur") validation.commit(null);
						if (hadManualInput || hadPendingProgrammaticChange || value !== null) onValueCommitted(null, createGenericEventDetails(inputClear, event.nativeEvent));
						return;
					}
					const formatOptions = formatOptionsRef.current;
					let committed = hadManualInput ? parseNumber(inputValue, locale, formatOptions) : value;
					if (hadManualInput && committed === null) return;
					if (committed !== null && hasNumberFormatRoundingOptions(formatOptions)) committed = removeFloatingPointErrors(committed, formatOptions);
					const nextEventDetails = createGenericEventDetails(inputBlur, event.nativeEvent);
					const shouldUpdateValue = value !== committed && !Number.isNaN(committed);
					let committedValue = committed;
					if (shouldUpdateValue) {
						const changeDetails = createChangeEventDetails(inputBlur, event.nativeEvent);
						blockRevalidationRef.current = true;
						setValue(committed, changeDetails);
						if (changeDetails.isCanceled) {
							blockRevalidationRef.current = false;
							return;
						}
						committedValue = lastChangedValueRef.current;
						if (committedValue === value) blockRevalidationRef.current = false;
					}
					if (validationMode === "onBlur") validation.commit(committedValue);
					if (hadManualInput || shouldUpdateValue || hadPendingProgrammaticChange) onValueCommitted(committedValue, nextEventDetails);
					const canonicalText = formatNumber(committedValue, locale, formatOptions);
					if (inputValue !== canonicalText) setInputValue(canonicalText);
				},
				onChange(event) {
					if (event.nativeEvent.defaultPrevented) return;
					const targetValue = event.currentTarget.value;
					if (targetValue.trim() === "") {
						allowInputSyncRef.current = false;
						setInputValue(targetValue);
						setValue(null, createChangeEventDetails(inputClear, event.nativeEvent));
						return;
					}
					const allowedKeys = getNumberLocaleDetails(locale, formatOptionsRef.current)[keySet];
					if (!Array.from(targetValue).every((ch) => isNumeralChar(ch) || ANY_MINUS_DETECT_RE.test(ch) || allowedKeys.includes(ch) || FORMAT_CONTROL_DETECT_RE.test(ch))) return;
					allowInputSyncRef.current = false;
					const parsedValue = parseNumber(targetValue, locale, formatOptionsRef.current);
					setInputValue(targetValue);
					if (parsedValue !== null) setValue(parsedValue, createChangeEventDetails(inputChange, event.nativeEvent));
				},
				onKeyDown(event) {
					if (event.defaultPrevented || readOnly || disabled) return;
					const nativeEvent = event.nativeEvent;
					const hadManualInput = !allowInputSyncRef.current;
					const details = getNumberLocaleDetails(locale, formatOptionsRef.current);
					const allowedKeys = details[keySet];
					let isAllowedNonNumericKey = event.key.length === 1 && allowedKeys.includes(event.key);
					const { decimal, currency, percentSign } = details;
					const { selectionStart, selectionEnd } = event.currentTarget;
					const key = event.key;
					if (isAllowedNonNumericKey && (SIGN_RE.test(key) || [
						decimal,
						currency,
						percentSign
					].includes(key))) {
						const index = SIGN_RE.test(key) ? inputValue.search(SIGN_RE) : inputValue.indexOf(key);
						isAllowedNonNumericKey = index < 0 || selectionStart != null && selectionEnd != null && selectionStart <= index && index < selectionEnd;
					}
					const isStepKey = event.key === "ArrowUp" || event.key === "ArrowDown";
					if (event.which === 229 || event.altKey && !isStepKey || event.ctrlKey || event.metaKey || isAllowedNonNumericKey || isNumeralChar(event.key) || NAVIGATE_KEYS.has(event.key)) return;
					let boundaryValue = null;
					if (event.key === "Home" && min != null) boundaryValue = min;
					else if (event.key === "End" && max != null) boundaryValue = max;
					if (event.key.length > 1 && !isStepKey && boundaryValue === null) return;
					const currentValue = hadManualInput ? parseNumber(inputValue, locale, formatOptionsRef.current) : null;
					event.preventDefault();
					event.stopPropagation();
					const commitDetails = createGenericEventDetails(keyboard, nativeEvent);
					let changed = false;
					if (isStepKey || boundaryValue !== null) allowInputSyncRef.current = true;
					if (isStepKey) {
						if (!hadManualInput) lastChangedValueRef.current = valueRef.current;
						changed = incrementValue({
							direction: event.key === "ArrowUp" ? 1 : -1,
							currentValue,
							event: nativeEvent,
							reason: keyboard
						});
					} else if (boundaryValue !== null) changed = setValue(boundaryValue, createChangeEventDetails(keyboard, nativeEvent));
					if (changed) onValueCommitted(lastChangedValueRef.current, commitDetails);
				},
				onPaste(event) {
					if (event.defaultPrevented || readOnly || disabled) return;
					let pastedData = "";
					try {
						pastedData = event.clipboardData?.getData("text/plain") ?? "";
					} catch {
						{
							const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
							warn("<NumberField.Input> could not read clipboard text during paste handling.", ownerStackMessage);
						}
						return;
					}
					event.preventDefault();
					const input = event.currentTarget;
					const selectionStart = input.selectionStart;
					const selectionEnd = input.selectionEnd;
					const nextText = inputValue.slice(0, selectionStart) + pastedData + inputValue.slice(selectionEnd);
					const parsedValue = parseNumber(nextText, locale, formatOptionsRef.current);
					if (parsedValue !== null) {
						allowInputSyncRef.current = false;
						pendingCaretRef.current = selectionStart + pastedData.length;
						setValue(parsedValue, createChangeEventDetails(inputPaste, event.nativeEvent));
						setInputValue(nextText);
					}
				}
			},
			elementProps,
			(props) => validation.getValidationProps(disabled, props)
		],
		stateAttributesMapping
	});
});
NumberFieldInput.displayName = "NumberFieldInput";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubAreaContext.mjs
const NumberFieldScrubAreaContext = /*#__PURE__*/ React$1.createContext(void 0);
NumberFieldScrubAreaContext.displayName = "NumberFieldScrubAreaContext";
function useNumberFieldScrubAreaContext() {
	const context = React$1.useContext(NumberFieldScrubAreaContext);
	if (context === void 0) throw new Error(formatErrorMessage(44, "NumberFieldScrubAreaContext is missing. NumberFieldScrubArea parts must be placed within <NumberField.ScrubArea>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/utils/getViewportRect.mjs
function getViewportRect(teleportDistance, scrubAreaEl) {
	const win = getWindow(scrubAreaEl);
	if (teleportDistance != null) {
		const rect = scrubAreaEl.getBoundingClientRect();
		return {
			left: rect.left - teleportDistance / 2,
			top: rect.top - teleportDistance / 2,
			right: rect.right + teleportDistance / 2,
			bottom: rect.bottom + teleportDistance / 2
		};
	}
	const vV = win.visualViewport;
	if (vV) return {
		left: vV.offsetLeft,
		top: vV.offsetTop,
		right: vV.offsetLeft + vV.width,
		bottom: vV.offsetTop + vV.height
	};
	return {
		left: 0,
		top: 0,
		right: win.document.documentElement.clientWidth,
		bottom: win.document.documentElement.clientHeight
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubArea.mjs
const SCRUB_AREA_STYLE = {
	touchAction: "none",
	WebkitUserSelect: "none",
	userSelect: "none"
};
function exitPointerLock(element) {
	try {
		ownerDocument(element).exitPointerLock();
	} catch {}
}
/**
* An interactive area where the user can click and drag to change the field value.
* Renders a `<span>` element.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldScrubArea = /*#__PURE__*/ React$1.forwardRef(function NumberFieldScrubArea(componentProps, forwardedRef) {
	const { render, className, direction = "horizontal", pixelSensitivity = 2, teleportDistance, style, ...elementProps } = componentProps;
	const { state, setIsScrubbing: setRootScrubbing, inputRef, focusInput, incrementValue, allowInputSyncRef, getStepAmount, onValueCommitted, lastChangedValueRef, valueRef } = useNumberFieldRootContext();
	const { disabled, readOnly } = state;
	const scrubAreaRef = React$1.useRef(null);
	const isScrubbingRef = React$1.useRef(false);
	const didMoveRef = React$1.useRef(false);
	const pointerDownTargetRef = React$1.useRef(null);
	const nativeClickReceivedRef = React$1.useRef(false);
	const scrubAreaCursorRef = React$1.useRef(null);
	const virtualCursorCoords = React$1.useRef({
		x: 0,
		y: 0
	});
	const exitPointerLockTimeout = useTimeout();
	const syntheticClickTimeout = useTimeout();
	const [isTouchInput, setIsTouchInput] = React$1.useState(false);
	const [isPointerLockDenied, setIsPointerLockDenied] = React$1.useState(false);
	const [isScrubbing, setIsScrubbing] = React$1.useState(false);
	function moveCursor(virtualCursor, x, y) {
		virtualCursorCoords.current = {
			x,
			y
		};
		const scale = getWindow(virtualCursor).visualViewport?.scale ?? 1;
		virtualCursor.style.transform = `translate3d(${x}px,${y}px,0) scale(${1 / scale})`;
	}
	const onScrub = useStableCallback(({ movementX, movementY }) => {
		const virtualCursor = scrubAreaCursorRef.current;
		const scrubAreaEl = scrubAreaRef.current;
		if (!virtualCursor || !scrubAreaEl) return;
		const rect = getViewportRect(teleportDistance, scrubAreaEl);
		const coords = virtualCursorCoords.current;
		const wrap = (coord, halfSize, low, high) => {
			if (coord + halfSize < low) return high - halfSize;
			if (coord + halfSize > high) return low - halfSize;
			return coord;
		};
		moveCursor(virtualCursor, wrap(Math.round(coords.x + movementX), virtualCursor.offsetWidth / 2, rect.left, rect.right), wrap(Math.round(coords.y + movementY), virtualCursor.offsetHeight / 2, rect.top, rect.bottom));
	});
	const onScrubbingChange = useStableCallback((scrubbingValue, { clientX, clientY }) => {
		ReactDOM.flushSync(() => {
			setIsScrubbing(scrubbingValue);
			setRootScrubbing(scrubbingValue);
		});
		const virtualCursor = scrubAreaCursorRef.current;
		if (!virtualCursor || !scrubbingValue) return;
		moveCursor(virtualCursor, clientX - virtualCursor.offsetWidth / 2, clientY - virtualCursor.offsetHeight / 2);
	});
	React$1.useEffect(function registerGlobalScrubbingEventListeners() {
		if (!inputRef.current || disabled || readOnly || !isScrubbing) return;
		let cumulativeDelta = 0;
		function handleScrubPointerUp(event) {
			function handler() {
				exitPointerLock(scrubAreaRef.current);
				isScrubbingRef.current = false;
				onScrubbingChange(false, event);
				onValueCommitted(lastChangedValueRef.current ?? valueRef.current, createGenericEventDetails(scrub, event));
				const pointerDownTarget = pointerDownTargetRef.current;
				const input = inputRef.current;
				if (!didMoveRef.current && pointerDownTarget != null && input) {
					const MouseEventConstructor = getWindow(input).MouseEvent;
					syntheticClickTimeout.start(0, () => {
						if (nativeClickReceivedRef.current) return;
						pointerDownTarget.dispatchEvent(new MouseEventConstructor("click", {
							bubbles: true,
							cancelable: true
						}));
					});
				}
				didMoveRef.current = false;
				pointerDownTargetRef.current = null;
			}
			if (gecko) exitPointerLockTimeout.start(20, handler);
			else handler();
		}
		function handleScrubPointerMove(event) {
			if (!isScrubbingRef.current) return;
			event.preventDefault();
			onScrub(event);
			const { movementX, movementY } = event;
			cumulativeDelta += direction === "vertical" ? movementY : movementX;
			if (Math.abs(cumulativeDelta) >= pixelSensitivity) {
				cumulativeDelta = 0;
				didMoveRef.current = true;
				const dValue = direction === "vertical" ? -movementY : movementX;
				const rawAmount = dValue * getStepAmount(event);
				if (rawAmount !== 0) {
					allowInputSyncRef.current = true;
					const stepDirection = rawAmount >= 0 ? 1 : -1;
					incrementValue({
						steps: dValue * stepDirection,
						direction: stepDirection,
						event,
						reason: scrub
					});
				}
			}
		}
		const win = getWindow(inputRef.current);
		return mergeCleanups(exitPointerLockTimeout.clear, addEventListener(win, "pointerup", handleScrubPointerUp, true), addEventListener(win, "pointermove", handleScrubPointerMove, true));
	}, [
		disabled,
		readOnly,
		allowInputSyncRef,
		incrementValue,
		isScrubbing,
		getStepAmount,
		inputRef,
		onScrubbingChange,
		onScrub,
		direction,
		pixelSensitivity,
		lastChangedValueRef,
		onValueCommitted,
		valueRef,
		exitPointerLockTimeout,
		syntheticClickTimeout
	]);
	React$1.useEffect(() => () => {
		if (isScrubbingRef.current) {
			isScrubbingRef.current = false;
			setRootScrubbing(false);
			exitPointerLock(scrubAreaRef.current);
		}
	}, [setRootScrubbing]);
	React$1.useEffect(function registerScrubberTouchPreventListener() {
		const element = scrubAreaRef.current;
		if (!element || disabled || readOnly) return;
		function handleTouchStart(event) {
			if (event.touches.length === 1) event.preventDefault();
		}
		return addEventListener(element, "touchstart", handleTouchStart);
	}, [disabled, readOnly]);
	const element = useRenderElement("span", componentProps, {
		ref: [forwardedRef, scrubAreaRef],
		state,
		props: [{
			role: "presentation",
			style: SCRUB_AREA_STYLE,
			onClickCapture() {
				nativeClickReceivedRef.current = true;
			},
			async onPointerDown(event) {
				if (event.defaultPrevented || readOnly || event.button || disabled) return;
				const isTouch = event.pointerType === "touch";
				setIsTouchInput(isTouch);
				if (event.pointerType === "mouse") {
					event.preventDefault();
					focusInput();
				}
				isScrubbingRef.current = true;
				didMoveRef.current = false;
				nativeClickReceivedRef.current = false;
				syntheticClickTimeout.clear();
				pointerDownTargetRef.current = getTarget(event.nativeEvent);
				onScrubbingChange(true, event.nativeEvent);
				if (!isTouch && !webkit) try {
					await ownerDocument(scrubAreaRef.current).body.requestPointerLock();
					setIsPointerLockDenied(false);
				} catch {
					setIsPointerLockDenied(true);
				} finally {
					if (isScrubbingRef.current) onScrubbingChange(true, event.nativeEvent);
				}
			}
		}, elementProps],
		stateAttributesMapping
	});
	const contextValue = React$1.useMemo(() => ({
		isScrubbing,
		isTouchInput,
		isPointerLockDenied,
		scrubAreaCursorRef
	}), [
		isScrubbing,
		isTouchInput,
		isPointerLockDenied
	]);
	return /*#__PURE__*/ jsx(NumberFieldScrubAreaContext.Provider, {
		value: contextValue,
		children: element
	});
});
NumberFieldScrubArea.displayName = "NumberFieldScrubArea";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/scrub-area-cursor/NumberFieldScrubAreaCursor.mjs
const CURSOR_STYLE = {
	position: "fixed",
	top: 0,
	left: 0,
	pointerEvents: "none"
};
/**
* A custom element to display instead of the native cursor while using the scrub area.
* Renders a `<span>` element.
*
* This component uses the [Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API), which may prompt the browser to display a related notification. It is disabled
* in Safari to avoid a layout shift that this notification causes there.
*
* Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
*/
const NumberFieldScrubAreaCursor = /*#__PURE__*/ React$1.forwardRef(function NumberFieldScrubAreaCursor(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { state } = useNumberFieldRootContext();
	const { isScrubbing, isTouchInput, isPointerLockDenied, scrubAreaCursorRef } = useNumberFieldScrubAreaContext();
	const [domElement, setDomElement] = React$1.useState(null);
	const element = useRenderElement("span", componentProps, {
		enabled: isScrubbing && !webkit && !isTouchInput && !isPointerLockDenied,
		ref: [
			forwardedRef,
			scrubAreaCursorRef,
			setDomElement
		],
		state,
		props: [{
			role: "presentation",
			style: CURSOR_STYLE
		}, elementProps],
		stateAttributesMapping
	});
	return element && /*#__PURE__*/ ReactDOM.createPortal(element, ownerDocument(domElement).body);
});
NumberFieldScrubAreaCursor.displayName = "NumberFieldScrubAreaCursor";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Decrement: () => NumberFieldDecrement,
	Group: () => NumberFieldGroup,
	Increment: () => NumberFieldIncrement,
	Input: () => NumberFieldInput,
	Root: () => NumberFieldRoot,
	ScrubArea: () => NumberFieldScrubArea,
	ScrubAreaCursor: () => NumberFieldScrubAreaCursor
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/root/NumberFieldRootDataAttributes.mjs
var NumberFieldRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
/**
* Present while scrubbing.
*/
const scrubbing = "data-scrubbing";
/**
* Present when the number field is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the number field is readonly.
*/
const readonly = "data-readonly";
/**
* Present when the number field is required.
*/
const required = "data-required";
/**
* Present when the number field is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the number field is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the number field has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the number field's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the number field is filled (when wrapped in Field.Root).
*/
const filled = "data-filled";
/**
* Present when the number field is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/group/NumberFieldGroupDataAttributes.mjs
var NumberFieldGroupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrementDataAttributes.mjs
var NumberFieldIncrementDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/decrement/NumberFieldDecrementDataAttributes.mjs
var NumberFieldDecrementDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/input/NumberFieldInputDataAttributes.mjs
var NumberFieldInputDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubAreaDataAttributes.mjs
var NumberFieldScrubAreaDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/number-field/scrub-area-cursor/NumberFieldScrubAreaCursorDataAttributes.mjs
var NumberFieldScrubAreaCursorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	scrubbing: () => scrubbing,
	touched: () => touched,
	valid: () => valid
});
//#endregion
export { NumberFieldIncrementDataAttributes_exports as a, index_parts_exports as c, NumberFieldDecrementDataAttributes_exports as i, NumberFieldScrubAreaDataAttributes_exports as n, NumberFieldGroupDataAttributes_exports as o, NumberFieldInputDataAttributes_exports as r, NumberFieldRootDataAttributes_exports as s, NumberFieldScrubAreaCursorDataAttributes_exports as t };
