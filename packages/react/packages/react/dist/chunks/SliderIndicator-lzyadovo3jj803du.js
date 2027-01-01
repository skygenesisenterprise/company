"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as useMergedRefs, i as mergeProps, l as warn, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { E as isHTMLElement, T as isElement, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { H as getTarget, U as ownerDocument, V as contains, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { L as createChangeEventDetails, R as createGenericEventDetails, b as keyboard, c as drag, h as inputChange, j as trackPress, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { l as matchesFocusVisible } from "./element-k80ketbe1h0qw4wf.js";
import { n as useAnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as visuallyHidden } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { n as getControlById, r as useLabel, t as focusElementWithVisible } from "./useLabel-ia737qc95mwgricu.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as areArraysEqual } from "./areArraysEqual-iswj2939mi9ps7hf.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { n as resolveAriaLabelledBy, t as getDefaultLabelId } from "./resolveAriaLabelledBy-da4a5sa69bxdjsl4.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import { a as COMPOSITE_KEYS, c as PAGE_DOWN, l as PAGE_UP } from "./composite-fj5at5ezpm9jwin6.js";
import { t as formatNumber } from "./formatNumber-ox5kzmi4zhumuxni.js";
import { n as valueToPercent, t as useFormatLocale } from "./useFormatLocale-37nl4rb1yaul2vhi.js";
import { t as useIsHydrating } from "./hydration-fb381epw62kv5tgi.js";
import { t as PrehydrationScript } from "./PrehydrationScript-dzojxmwzlqrgzed0.js";
import { r as isTouchLikePointerType, t as getDecimalPrecision } from "./decimal-krbfcnox63vj4yvg.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/asc.mjs
function asc(a, b) {
	return a - b;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/getSliderValue.mjs
function getSliderValue(valueInput, index, min, max, range, values) {
	const clamped = clamp(valueInput, min, max);
	if (!range) return clamped;
	const output = values.slice();
	output[index] = clamp(clamped, values[index - 1] ?? -Infinity, values[index + 1] ?? Infinity);
	return output.sort(asc);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/validateMinimumDistance.mjs
function validateMinimumDistance(values, step, minStepsBetweenValues) {
	if (!Array.isArray(values)) return true;
	const minDistance = step * minStepsBetweenValues;
	for (let i = 0; i < values.length - 1; i += 1) if (!(Math.abs(values[i] - values[i + 1]) >= minDistance)) return false;
	return true;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/root/stateAttributesMapping.mjs
const nullMapping = () => null;
const sliderStateAttributesMapping = {
	activeThumbIndex: nullMapping,
	max: nullMapping,
	min: nullMapping,
	minStepsBetweenValues: nullMapping,
	step: nullMapping,
	values: nullMapping,
	...fieldValidityMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/root/SliderRootContext.mjs
const SliderRootContext = /*#__PURE__*/ React$1.createContext(void 0);
SliderRootContext.displayName = "SliderRootContext";
function useSliderRootContext() {
	const context = React$1.useContext(SliderRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(62, "SliderRootContext is missing. Slider parts must be placed within <Slider.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/root/SliderRoot.mjs
function areValuesEqual(newValue, oldValue) {
	return newValue === oldValue || Array.isArray(newValue) && Array.isArray(oldValue) && areArraysEqual(newValue, oldValue);
}
/**
* Groups all parts of the slider.
* Renders a `<div>` element.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderRoot = /*#__PURE__*/ React$1.forwardRef(function SliderRoot(componentProps, forwardedRef) {
	const { "aria-labelledby": ariaLabelledByProp, className, defaultValue, disabled: disabledProp = false, id: idProp, format, largeStep = 10, locale, render, max = 100, min = 0, minStepsBetweenValues = 0, form, name: nameProp, onValueChange: onValueChangeProp, onValueCommitted: onValueCommittedProp, orientation = "horizontal", step = 1, thumbCollisionBehavior = "push", thumbAlignment = "center", value: valueProp, style, ...elementProps } = componentProps;
	const id = useBaseUiId(idProp);
	const defaultLabelId = getDefaultLabelId(id);
	const onValueChange = useStableCallback(onValueChangeProp);
	const onValueCommitted = useStableCallback(onValueCommittedProp);
	const { clearErrors } = useFormContext();
	const { state: fieldState, disabled: fieldDisabled, name: fieldName, setTouched, setDirty, validityData, validation } = useFieldRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const [labelId, setLabelId] = React$1.useState();
	const ariaLabelledby = ariaLabelledByProp ?? resolveAriaLabelledBy(fieldLabelId, labelId);
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const [valueUnwrapped, setValueUnwrapped] = useControlled({
		controlled: valueProp,
		default: defaultValue ?? min,
		name: "Slider"
	});
	const sliderRef = React$1.useRef(null);
	const controlRef = React$1.useRef(null);
	const thumbRefs = React$1.useRef([]);
	const pressedThumbCenterOffsetRef = React$1.useRef(null);
	const pressedThumbIndexRef = React$1.useRef(-1);
	const lastChangeReasonRef = React$1.useRef(none);
	const [active, setActiveState] = React$1.useState(-1);
	const [lastUsedThumbIndex, setLastUsedThumbIndex] = React$1.useState(-1);
	const [dragging, setDragging] = React$1.useState(false);
	const [thumbMap, setThumbMap] = React$1.useState(() => /* @__PURE__ */ new Map());
	const [indicatorPosition, setIndicatorPosition] = React$1.useState([void 0, void 0]);
	const setActive = useStableCallback((value) => {
		setActiveState(value);
		if (value !== -1) setLastUsedThumbIndex(value);
	});
	const registerFieldControlRef = useStableCallback((element) => {
		if (element) controlRef.current = element;
	});
	const range = Array.isArray(valueUnwrapped);
	const values = React$1.useMemo(() => {
		if (!range) return [clamp(valueUnwrapped, min, max)];
		return valueUnwrapped.map((value) => clamp(value, min, max)).sort(asc);
	}, [
		max,
		min,
		range,
		valueUnwrapped
	]);
	const fieldValue = range ? values : values[0];
	useRegisterFieldControl(validation.inputRef, id, fieldValue, void 0, !disabled, nameProp);
	useValueChanged(fieldValue, () => {
		clearErrors(name);
		validation.change(fieldValue);
		const initialValue = validityData.initialValue;
		setDirty(!areValuesEqual(fieldValue, initialValue));
	});
	const setValue = useStableCallback((newValue, details) => {
		if (Number.isNaN(newValue) || areValuesEqual(newValue, valueUnwrapped)) return false;
		const nativeEvent = details.event;
		const EventConstructor = nativeEvent.constructor;
		const clonedEvent = new EventConstructor(nativeEvent.type, nativeEvent);
		Object.defineProperty(clonedEvent, "target", {
			writable: true,
			value: {
				value: newValue,
				name
			}
		});
		details.event = clonedEvent;
		onValueChange(newValue, details);
		if (details.isCanceled) return false;
		lastChangeReasonRef.current = details.reason;
		setValueUnwrapped(newValue);
		return true;
	});
	const handleInputChange = useStableCallback((valueInput, index, event) => {
		const newValue = getSliderValue(valueInput, index, min, max, range, values);
		if (validateMinimumDistance(newValue, step, minStepsBetweenValues)) {
			const reason = "key" in event ? keyboard : inputChange;
			const applied = setValue(newValue, createChangeEventDetails(reason, event.nativeEvent, void 0, { activeThumbIndex: index }));
			setTouched(true);
			if (applied) onValueCommitted(newValue, createGenericEventDetails(reason, event.nativeEvent));
		}
	});
	if (min >= max) warn("Slider `max` must be greater than `min`.");
	useIsoLayoutEffect(() => {
		if (!disabled) return;
		const activeEl = activeElement(ownerDocument(sliderRef.current));
		if (contains(sliderRef.current, activeEl)) activeEl.blur();
		if (active !== -1) setActive(-1);
	}, [
		active,
		disabled,
		setActive
	]);
	const state = React$1.useMemo(() => ({
		...fieldState,
		activeThumbIndex: active,
		disabled,
		dragging,
		orientation,
		max,
		min,
		minStepsBetweenValues,
		step,
		values
	}), [
		fieldState,
		active,
		disabled,
		dragging,
		max,
		min,
		minStepsBetweenValues,
		orientation,
		step,
		values
	]);
	const contextValue = React$1.useMemo(() => ({
		controlRef,
		validation,
		format,
		handleInputChange,
		indicatorPosition,
		inset: thumbAlignment !== "center",
		isArrayValue: range,
		labelId: ariaLabelledby,
		rootLabelId: defaultLabelId,
		largeStep,
		lastUsedThumbIndex,
		lastChangeReasonRef,
		form,
		locale,
		name,
		onValueCommitted,
		pressedThumbCenterOffsetRef,
		pressedThumbIndexRef,
		registerFieldControlRef,
		renderBeforeHydration: thumbAlignment === "edge",
		setActive,
		setDragging,
		setIndicatorPosition,
		setLabelId,
		setValue,
		state,
		thumbCollisionBehavior,
		thumbMap,
		thumbRefs
	}), [
		ariaLabelledby,
		defaultLabelId,
		validation,
		format,
		handleInputChange,
		indicatorPosition,
		largeStep,
		lastUsedThumbIndex,
		form,
		locale,
		name,
		onValueCommitted,
		range,
		registerFieldControlRef,
		setActive,
		setValue,
		state,
		thumbCollisionBehavior,
		thumbAlignment,
		thumbMap
	]);
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [forwardedRef, sliderRef],
		props: [
			{
				"aria-labelledby": ariaLabelledby,
				id,
				role: "group"
			},
			elementProps,
			(props) => validation.getValidationProps(disabled, props)
		],
		stateAttributesMapping: sliderStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(SliderRootContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ jsx(CompositeList, {
			elementsRef: thumbRefs,
			onMapChange: setThumbMap,
			children: element
		})
	});
});
SliderRoot.displayName = "SliderRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/label/SliderLabel.mjs
/**
* An accessible label that is automatically associated with the slider thumbs.
* Renders a `<div>` element.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderLabel = /*#__PURE__*/ React$1.forwardRef(function SliderLabel(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const elementPropsWithoutId = elementProps;
	delete elementPropsWithoutId.id;
	const { state, setLabelId, controlRef, rootLabelId } = useSliderRootContext();
	function focusControl(event, controlId) {
		if (controlId) {
			const controlElement = getControlById(event.currentTarget, controlId);
			if (isHTMLElement(controlElement)) {
				focusElementWithVisible(controlElement);
				return;
			}
		}
		const fallbackInputs = controlRef.current?.querySelectorAll("input[type=\"range\"]");
		const fallbackInput = fallbackInputs?.length === 1 ? fallbackInputs[0] : null;
		if (isHTMLElement(fallbackInput)) focusElementWithVisible(fallbackInput);
	}
	const labelProps = useLabel({
		id: rootLabelId,
		render,
		setLabelId,
		focusControl
	});
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		state,
		props: [labelProps, elementProps],
		stateAttributesMapping: sliderStateAttributesMapping
	});
});
SliderLabel.displayName = "SliderLabel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/value/SliderValue.mjs
/**
* Displays the current value of the slider as text.
* Renders an `<output>` element.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderValue = /*#__PURE__*/ React$1.forwardRef(function SliderValue(componentProps, forwardedRef) {
	const { "aria-live": ariaLive = "off", render, className, children, style, ...elementProps } = componentProps;
	const { thumbMap, state, format, locale } = useSliderRootContext();
	const { values } = state;
	const formatLocale = useFormatLocale(locale);
	const outputFor = Array.from(thumbMap.values(), ({ inputId }) => inputId).join(" ").trim() || void 0;
	const formattedValues = React$1.useMemo(() => values.map((v) => formatNumber(v, formatLocale, format)), [
		format,
		formatLocale,
		values
	]);
	const defaultDisplayValue = formattedValues.join(" – ");
	return useRenderElement("output", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			"aria-live": ariaLive,
			children: typeof children === "function" ? children(formattedValues, values) : defaultDisplayValue,
			htmlFor: outputFor
		}, elementProps],
		stateAttributesMapping: sliderStateAttributesMapping
	});
});
SliderValue.displayName = "SliderValue";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/getMidpoint.mjs
function getMidpoint(element, vertical) {
	const rect = element.getBoundingClientRect();
	return vertical ? (rect.top + rect.bottom) / 2 : (rect.left + rect.right) / 2;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/roundValueToStep.mjs
function roundValueToStep(value, step, min) {
	const nearest = Math.round((value - min) / step) * step + min;
	return Number(nearest.toFixed(Math.max(getDecimalPrecision(step), getDecimalPrecision(min))));
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/getPushedThumbValues.mjs
/**
* Returns a new array of slider values where attempting to move the thumb at `index`
* beyond its neighbours "pushes" them while respecting `minStepsBetweenValues`.
*
* Positional arguments are deliberate: property names of an options object don't
* minify, so passing them positionally keeps this internal helper smaller in the bundle.
*/
function getPushedThumbValues(values, index, nextValue, min, max, step, minStepsBetweenValues, initialValues) {
	const nextValues = values.slice();
	const minValueDifference = step * minStepsBetweenValues;
	const lastIndex = nextValues.length - 1;
	const baseInitialValues = initialValues ?? values;
	const indexMin = min + index * minValueDifference;
	const indexMax = max - (lastIndex - index) * minValueDifference;
	nextValues[index] = clamp(nextValue, indexMin, indexMax);
	for (let i = index + 1; i <= lastIndex; i += 1) {
		const minAllowed = nextValues[i - 1] + minValueDifference;
		const maxAllowed = max - (lastIndex - i) * minValueDifference;
		const initialValue = baseInitialValues[i];
		const candidate = initialValue < values[i] ? initialValue : values[i];
		nextValues[i] = clamp(candidate, minAllowed, maxAllowed);
	}
	for (let i = index - 1; i >= 0; i -= 1) {
		const maxAllowed = nextValues[i + 1] - minValueDifference;
		const minAllowed = min + i * minValueDifference;
		const initialValue = baseInitialValues[i];
		const candidate = initialValue > values[i] ? initialValue : values[i];
		nextValues[i] = clamp(candidate, minAllowed, maxAllowed);
	}
	for (let i = 0; i <= lastIndex; i += 1) nextValues[i] = Number(nextValues[i].toFixed(12));
	return nextValues;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/utils/resolveThumbCollision.mjs
/**
* Positional arguments are deliberate: property names of an options object don't
* minify, so passing them positionally keeps this internal helper smaller in the bundle.
*/
function resolveThumbCollision(behavior, values, currentValues, initialValues, pressedIndex, nextValue, min, max, step, minStepsBetweenValues) {
	const activeValues = currentValues ?? values;
	if (activeValues.length < 2) return {
		value: nextValue,
		thumbIndex: 0,
		didSwap: false
	};
	if (behavior === "push") return {
		value: getPushedThumbValues(activeValues, pressedIndex, nextValue, min, max, step, minStepsBetweenValues),
		thumbIndex: pressedIndex,
		didSwap: false
	};
	const minValueDifference = step * minStepsBetweenValues;
	const candidateValues = activeValues.slice();
	const previousNeighbor = candidateValues[pressedIndex - 1];
	const nextNeighbor = candidateValues[pressedIndex + 1];
	const lowerBound = previousNeighbor != null ? previousNeighbor + minValueDifference : min;
	const upperBound = nextNeighbor != null ? nextNeighbor - minValueDifference : max;
	const pressedValueAfterClamp = Number(clamp(nextValue, lowerBound, upperBound).toFixed(12));
	candidateValues[pressedIndex] = pressedValueAfterClamp;
	let targetIndex = pressedIndex;
	if (behavior === "swap") {
		const pressedValue = activeValues[pressedIndex];
		const epsilon = 1e-7;
		if (nextValue > pressedValue && nextNeighbor != null && nextValue >= nextNeighbor - epsilon) targetIndex += 1;
		else if (nextValue < pressedValue && previousNeighbor != null && nextValue <= previousNeighbor + epsilon) targetIndex -= 1;
	}
	if (targetIndex === pressedIndex) return {
		value: candidateValues,
		thumbIndex: pressedIndex,
		didSwap: false
	};
	const initialValuesForPush = (initialValues ?? values).slice(0, candidateValues.length);
	initialValuesForPush[pressedIndex] = pressedValueAfterClamp;
	const nextValueForTarget = targetIndex > pressedIndex ? Math.max(nextValue, candidateValues[targetIndex]) : Math.min(nextValue, candidateValues[targetIndex]);
	const adjustedValues = getPushedThumbValues(candidateValues, targetIndex, nextValueForTarget, min, max, step, minStepsBetweenValues, initialValuesForPush);
	const previousValue = adjustedValues[pressedIndex - 1];
	const nextValueAfter = adjustedValues[pressedIndex + 1];
	const neighborLowerBound = Math.max(previousValue != null ? previousValue + minValueDifference : min, min + pressedIndex * minValueDifference);
	const neighborUpperBound = Math.min(nextValueAfter != null ? nextValueAfter - minValueDifference : max, max - (adjustedValues.length - 1 - pressedIndex) * minValueDifference);
	const restoredValue = clamp(pressedValueAfterClamp, neighborLowerBound, neighborUpperBound);
	adjustedValues[pressedIndex] = Number(restoredValue.toFixed(12));
	return {
		value: adjustedValues,
		thumbIndex: targetIndex,
		didSwap: true
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/control/SliderControl.mjs
const INTENTIONAL_DRAG_COUNT_THRESHOLD = 2;
function getControlOffset(styles, side) {
	return styles ? (parseFloat(styles[`border${side}Width`]) || 0) + (parseFloat(styles[`padding${side}`]) || 0) : 0;
}
function getFingerCoords(event, touchIdRef) {
	if (touchIdRef.current != null && event.changedTouches) {
		const touchEvent = event;
		for (let i = 0; i < touchEvent.changedTouches.length; i += 1) {
			const touch = touchEvent.changedTouches[i];
			if (touch.identifier === touchIdRef.current) return {
				x: touch.clientX,
				y: touch.clientY
			};
		}
		return null;
	}
	return {
		x: event.clientX,
		y: event.clientY
	};
}
/**
* The clickable, interactive part of the slider.
* Renders a `<div>` element.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderControl = /*#__PURE__*/ React$1.forwardRef(function SliderControl(componentProps, forwardedRef) {
	const { render: renderProp, className, style, ...elementProps } = componentProps;
	const { inset, isArrayValue, lastChangeReasonRef, onValueCommitted, pressedThumbCenterOffsetRef, pressedThumbIndexRef, registerFieldControlRef, renderBeforeHydration, setActive, setDragging, setValue, state, thumbCollisionBehavior, thumbRefs } = useSliderRootContext();
	const { disabled, dragging, max, min, minStepsBetweenValues, orientation, step, values } = state;
	const direction = useDirection();
	const range = values.length > 1;
	const vertical = orientation === "vertical";
	const controlRef = React$1.useRef(null);
	const stylesRef = React$1.useRef(null);
	const setStylesRef = useStableCallback((element) => {
		if (element && stylesRef.current == null) stylesRef.current = getWindow(element).getComputedStyle(element);
	});
	const touchIdRef = React$1.useRef(null);
	const moveCountRef = React$1.useRef(0);
	const insetThumbOffsetRef = React$1.useRef(0);
	const currentInteractionValueRef = React$1.useRef(null);
	const pressedValuesRef = React$1.useRef(null);
	const pointerGestureRef = React$1.useRef(false);
	const latestValuesRef = useValueAsRef(values);
	function getThumbInput(el) {
		return el?.querySelector("input[type=\"range\"]");
	}
	function updatePressedThumb(nextIndex) {
		pressedThumbIndexRef.current = nextIndex;
		if (!thumbRefs.current[nextIndex]) pressedThumbCenterOffsetRef.current = null;
	}
	function resetPressedThumb() {
		pressedThumbIndexRef.current = -1;
		pressedThumbCenterOffsetRef.current = null;
	}
	function isTargetDisabledThumb(target) {
		return isElement(target) && thumbRefs.current.some((thumbEl) => contains(thumbEl, target) && getThumbInput(thumbEl)?.disabled === true);
	}
	function getFingerState(fingerCoords) {
		const control = controlRef.current;
		const thumbIndex = pressedThumbIndexRef.current;
		if (!control || thumbIndex < 0 || thumbIndex >= values.length) {
			if (thumbIndex >= values.length) currentInteractionValueRef.current = null;
			return null;
		}
		const { width, height, bottom, left, right } = control.getBoundingClientRect();
		const styles = stylesRef.current;
		const offsetStart = getControlOffset(styles, vertical ? "Top" : "InlineStart");
		const offsetEnd = getControlOffset(styles, vertical ? "Bottom" : "InlineEnd");
		const insetThumbOffset = insetThumbOffsetRef.current;
		const controlSize = (vertical ? height : width) - offsetStart - offsetEnd - insetThumbOffset * 2;
		const fingerPosition = fingerCoords[vertical ? "y" : "x"] - (pressedThumbCenterOffsetRef.current ?? 0);
		const valueSize = vertical ? bottom - fingerPosition - offsetEnd : (direction === "rtl" ? right - fingerPosition : fingerPosition - left) - offsetStart;
		const valueRescaled = clamp((valueSize - insetThumbOffset) / controlSize, 0, 1);
		const roundedValue = roundValueToStep((max - min) * valueRescaled + min, step, min);
		const newValue = clamp(roundedValue, min, max);
		if (!range) return {
			value: isArrayValue ? [newValue] : newValue,
			thumbIndex,
			didSwap: false
		};
		return resolveThumbCollision(thumbCollisionBehavior, values, latestValuesRef.current, pressedValuesRef.current, thumbIndex, newValue, min, max, step, minStepsBetweenValues);
	}
	function startPressing(fingerCoords) {
		pressedValuesRef.current = range ? values.slice() : null;
		currentInteractionValueRef.current = null;
		latestValuesRef.current = values;
		const pressedThumbIndex = pressedThumbIndexRef.current;
		let closestThumbIndex = pressedThumbIndex;
		if (pressedThumbIndex > -1 && pressedThumbIndex < values.length) while (closestThumbIndex > 0 && values[closestThumbIndex - 1] === max) closestThumbIndex -= 1;
		else {
			const axis = !vertical ? "x" : "y";
			let minDistance;
			closestThumbIndex = -1;
			for (let i = 0; i < thumbRefs.current.length; i += 1) {
				const thumbEl = thumbRefs.current[i];
				if (isElement(thumbEl) && !getThumbInput(thumbEl)?.disabled) {
					const distance = Math.abs(fingerCoords[axis] - getMidpoint(thumbEl, vertical));
					if (minDistance === void 0 || distance <= minDistance) {
						closestThumbIndex = i;
						minDistance = distance;
					}
				}
			}
		}
		if (closestThumbIndex > -1 && closestThumbIndex !== pressedThumbIndex) updatePressedThumb(closestThumbIndex);
		if (inset) {
			const thumbEl = thumbRefs.current[closestThumbIndex];
			if (isElement(thumbEl)) insetThumbOffsetRef.current = thumbEl.getBoundingClientRect()[vertical ? "height" : "width"] / 2;
		}
		return getFingerState(fingerCoords);
	}
	function focusThumb(thumbIndex) {
		getThumbInput(thumbRefs.current[thumbIndex])?.focus({
			preventScroll: true,
			focusVisible: false
		});
	}
	function setValueFromPointer(finger, reason, nativeEvent) {
		if (setValue(finger.value, createChangeEventDetails(reason, nativeEvent, void 0, { activeThumbIndex: finger.thumbIndex }))) {
			currentInteractionValueRef.current = finger.value;
			latestValuesRef.current = Array.isArray(finger.value) ? finger.value : [finger.value];
			if (finger.didSwap) {
				updatePressedThumb(finger.thumbIndex);
				focusThumb(finger.thumbIndex);
			}
		}
	}
	const handleTouchMove = useStableCallback((nativeEvent) => {
		const fingerCoords = getFingerCoords(nativeEvent, touchIdRef);
		if (fingerCoords == null) return;
		moveCountRef.current += 1;
		if (nativeEvent.type === "pointermove" && nativeEvent.buttons === 0) {
			handleTouchEnd(nativeEvent);
			return;
		}
		const finger = getFingerState(fingerCoords);
		if (finger == null) return;
		if (validateMinimumDistance(finger.value, step, minStepsBetweenValues)) {
			if (!dragging && moveCountRef.current > INTENTIONAL_DRAG_COUNT_THRESHOLD) setDragging(true);
			setValueFromPointer(finger, drag, nativeEvent);
		}
	});
	const handleTouchEnd = useStableCallback((nativeEvent) => {
		if (getFingerCoords(nativeEvent, touchIdRef) == null) return;
		setActive(-1);
		setDragging(false);
		pressedThumbCenterOffsetRef.current = null;
		const interactionValue = currentInteractionValueRef.current;
		if (interactionValue != null && (!Array.isArray(interactionValue) || interactionValue.length === values.length)) onValueCommitted(interactionValue, createGenericEventDetails(lastChangeReasonRef.current, nativeEvent));
		if ("pointerType" in nativeEvent && controlRef.current?.hasPointerCapture(nativeEvent.pointerId)) controlRef.current?.releasePointerCapture(nativeEvent.pointerId);
		pressedThumbIndexRef.current = -1;
		stopListening();
	});
	const handlePointerCancel = useStableCallback((nativeEvent) => {
		if (touchIdRef.current != null) return;
		handleTouchEnd(nativeEvent);
	});
	const handleTouchStart = useStableCallback((nativeEvent) => {
		const startedByPointer = pointerGestureRef.current;
		pointerGestureRef.current = false;
		if (disabled) return;
		if (isTargetDisabledThumb(getTarget(nativeEvent))) {
			resetPressedThumb();
			return;
		}
		const touch = nativeEvent.changedTouches[0];
		if (touch == null) return;
		touchIdRef.current = touch.identifier;
		if (!startedByPointer) {
			const finger = startPressing({
				x: touch.clientX,
				y: touch.clientY
			});
			if (finger == null) return;
			focusThumb(finger.thumbIndex);
			setValueFromPointer(finger, trackPress, nativeEvent);
			moveCountRef.current = 0;
		}
		const doc = ownerDocument(controlRef.current);
		doc.addEventListener("touchmove", handleTouchMove, { passive: true });
		doc.addEventListener("touchend", handleTouchEnd, { passive: true });
		doc.addEventListener("touchcancel", handleTouchEnd, { passive: true });
	});
	const stopListening = useStableCallback(() => {
		const doc = ownerDocument(controlRef.current);
		doc.removeEventListener("pointermove", handleTouchMove);
		doc.removeEventListener("pointerup", handleTouchEnd);
		doc.removeEventListener("pointercancel", handlePointerCancel);
		doc.removeEventListener("touchmove", handleTouchMove);
		doc.removeEventListener("touchend", handleTouchEnd);
		doc.removeEventListener("touchcancel", handleTouchEnd);
		touchIdRef.current = null;
		pressedValuesRef.current = null;
		currentInteractionValueRef.current = null;
		pointerGestureRef.current = false;
	});
	const focusFrame = useAnimationFrame();
	React$1.useEffect(() => {
		const control = controlRef.current;
		const unsubscribeTouchStart = control && addEventListener(control, "touchstart", handleTouchStart, { passive: true });
		return () => {
			unsubscribeTouchStart?.();
			stopListening();
		};
	}, [
		stopListening,
		handleTouchStart,
		controlRef
	]);
	React$1.useEffect(() => {
		if (disabled) stopListening();
	}, [disabled, stopListening]);
	return useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			registerFieldControlRef,
			controlRef,
			setStylesRef
		],
		props: [{
			["data-base-ui-slider-control"]: renderBeforeHydration ? "" : void 0,
			onPointerDown(event) {
				pointerGestureRef.current = false;
				const control = controlRef.current;
				const target = getTarget(event.nativeEvent);
				if (!control || disabled || event.defaultPrevented || !isElement(target) || event.button !== 0) return;
				if (isTargetDisabledThumb(target)) {
					resetPressedThumb();
					return;
				}
				const finger = startPressing({
					x: event.clientX,
					y: event.clientY
				});
				if (finger == null) return;
				if (contains(thumbRefs.current[finger.thumbIndex], activeElement(ownerDocument(control)))) event.preventDefault();
				else focusFrame.request(() => {
					focusThumb(finger.thumbIndex);
				});
				setDragging(true);
				if (pressedThumbCenterOffsetRef.current == null) setValueFromPointer(finger, trackPress, event.nativeEvent);
				if (event.nativeEvent.pointerId) control.setPointerCapture(event.nativeEvent.pointerId);
				moveCountRef.current = 0;
				pointerGestureRef.current = isTouchLikePointerType(event.pointerType);
				const doc = ownerDocument(control);
				doc.addEventListener("pointermove", handleTouchMove, { passive: true });
				doc.addEventListener("pointerup", handleTouchEnd, { once: true });
				doc.addEventListener("pointercancel", handlePointerCancel, { once: true });
			}
		}, elementProps],
		stateAttributesMapping: sliderStateAttributesMapping
	});
});
SliderControl.displayName = "SliderControl";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/track/SliderTrack.mjs
/**
* Contains the slider indicator and represents the entire range of the slider.
* Renders a `<div>` element.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderTrack = /*#__PURE__*/ React$1.forwardRef(function SliderTrack(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { state } = useSliderRootContext();
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [{ style: { position: "relative" } }, elementProps],
		stateAttributesMapping: sliderStateAttributesMapping
	});
});
SliderTrack.displayName = "SliderTrack";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/thumb/SliderThumbDataAttributes.mjs
var SliderThumbDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	dragging: () => dragging,
	focused: () => focused,
	index: () => index,
	invalid: () => invalid,
	orientation: () => orientation,
	touched: () => touched,
	valid: () => valid
});
/**
* Indicates the index of the thumb in range sliders.
*/
const index = "data-index";
/**
* Present while the user is dragging.
*/
const dragging = "data-dragging";
/**
* Indicates the orientation of the slider.
* @type {'horizontal' | 'vertical'}
*/
const orientation = "data-orientation";
/**
* Present when the thumb or the slider is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the slider is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the slider is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the slider has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the slider's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the slider is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/thumb/SliderThumb.mjs
var _PrehydrationScript;
const ALL_KEYS = /* @__PURE__ */ new Set([
	...COMPOSITE_KEYS,
	PAGE_UP,
	PAGE_DOWN
]);
function getDefaultAriaValueText(values, index, format, locale) {
	if (index < 0) return;
	if (values.length === 2) return `${formatNumber(values[index], locale, format)} ${index === 0 ? "start" : "end"} range`;
	return format ? formatNumber(values[index], locale, format) : void 0;
}
function getNewValue(thumbValue, increment, direction, min, max) {
	const value = thumbValue + increment * direction;
	const roundedValue = Number(value.toFixed(Math.max(getDecimalPrecision(thumbValue), getDecimalPrecision(increment), getDecimalPrecision(min))));
	return clamp(roundedValue, min, max);
}
/**
* The draggable part of the slider at the tip of the indicator.
* Renders a `<div>` element and a nested `<input type="range">`.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderThumb = /*#__PURE__*/ React$1.forwardRef(function SliderThumb(componentProps, forwardedRef) {
	const { render, children: childrenProp, className, "aria-describedby": ariaDescribedByProp, "aria-label": ariaLabelProp, "aria-labelledby": ariaLabelledByProp, "aria-valuetext": ariaValueTextProp, disabled: disabledProp = false, getAriaLabel: getAriaLabelProp, getAriaValueText: getAriaValueTextProp, id: idProp, index: indexProp, inputRef: inputRefProp, onBlur: onBlurProp, onFocus: onFocusProp, onKeyDown: onKeyDownProp, tabIndex: tabIndexProp, style, ...elementProps } = componentProps;
	const id = useBaseUiId(idProp);
	const { lastUsedThumbIndex, controlRef, validation, format, handleInputChange, inset, isArrayValue, labelId, largeStep, locale, form, name, pressedThumbCenterOffsetRef, pressedThumbIndexRef, renderBeforeHydration, setActive, setIndicatorPosition, state, thumbRefs } = useSliderRootContext();
	const { activeThumbIndex: activeIndex, disabled: contextDisabled, max, min, minStepsBetweenValues, orientation, step, values: sliderValues } = state;
	const formatLocale = useFormatLocale(locale);
	const direction = useDirection();
	const disabled = disabledProp || contextDisabled;
	const range = sliderValues.length > 1;
	const vertical = orientation === "vertical";
	const rtl = direction === "rtl";
	const { setTouched, validationMode } = useFieldRootContext();
	const thumbRef = React$1.useRef(null);
	const inputRef = React$1.useRef(null);
	const setFocused = useSetFieldFocused(disabled, inputRef);
	const restoringFocusVisibleRef = React$1.useRef(false);
	const defaultInputId = useBaseUiId();
	const labelableId = useLabelableId();
	const inputId = range ? defaultInputId : labelableId;
	const thumbMetadata = React$1.useMemo(() => ({ inputId }), [inputId]);
	const { ref: listItemRef, index: compositeIndex } = useCompositeListItem({ metadata: thumbMetadata });
	const index$1 = !range ? 0 : indexProp ?? compositeIndex;
	const last = index$1 === sliderValues.length - 1;
	const thumbValue = sliderValues[index$1];
	const thumbValuePercent = valueToPercent(thumbValue, min, max);
	const [positionPercent, setPositionPercent] = React$1.useState();
	const isHydrating = useIsHydrating();
	const safeLastUsedThumbIndex = lastUsedThumbIndex >= 0 && lastUsedThumbIndex < sliderValues.length ? lastUsedThumbIndex : -1;
	const appliedInsetRef = React$1.useRef([void 0, -1]);
	const getInsetPosition = useStableCallback((sync) => {
		const control = controlRef.current;
		const thumb = thumbRef.current;
		if (!control || !thumb) return;
		const thumbRect = thumb.getBoundingClientRect();
		const controlRect = control.getBoundingClientRect();
		const side = vertical ? "height" : "width";
		if (!controlRect[side]) return;
		const controlSize = controlRect[side] - thumbRect[side];
		const nextPositionPercent = (thumbRect[side] / 2 + controlSize * thumbValuePercent / 100) / controlRect[side] * 100;
		const nextInsetPosition = Number.isFinite(nextPositionPercent) ? nextPositionPercent : void 0;
		let indicatorEdge = -1;
		if (index$1 === 0) indicatorEdge = 0;
		else if (last) indicatorEdge = 1;
		const [appliedPosition, appliedEdge] = appliedInsetRef.current;
		if (nextInsetPosition === appliedPosition && indicatorEdge === appliedEdge) return;
		appliedInsetRef.current = [nextInsetPosition, indicatorEdge];
		const update = () => {
			setPositionPercent(nextInsetPosition);
			if (indicatorEdge === 0) setIndicatorPosition((prevPosition) => [nextInsetPosition, prevPosition[1]]);
			else if (indicatorEdge === 1) setIndicatorPosition((prevPosition) => [prevPosition[0], nextInsetPosition]);
		};
		if (sync) ReactDOM.flushSync(update);
		else update();
	});
	useIsoLayoutEffect(() => {
		if (inset) getInsetPosition();
	}, [
		getInsetPosition,
		inset,
		thumbValuePercent,
		index$1,
		last
	]);
	useIsoLayoutEffect(() => {
		if (!inset) return;
		let resizeObserver;
		let cancelled = false;
		queueMicrotask(() => {
			const control = controlRef.current;
			const thumb = thumbRef.current;
			if (cancelled || !control || !thumb) return;
			const ResizeObserverCtor = getWindow(control).ResizeObserver;
			if (typeof ResizeObserverCtor === "function") {
				resizeObserver = new ResizeObserverCtor(() => getInsetPosition(true));
				resizeObserver.observe(control);
				resizeObserver.observe(thumb);
			}
			getInsetPosition(true);
		});
		return () => {
			cancelled = true;
			resizeObserver?.disconnect();
		};
	}, [
		controlRef,
		getInsetPosition,
		inset
	]);
	const startEdge = vertical ? "bottom" : "insetInlineStart";
	const crossOffsetProperty = vertical ? "left" : "top";
	let zIndex;
	if (activeIndex === index$1) zIndex = range ? 2 : 1;
	else if (range && safeLastUsedThumbIndex === index$1) zIndex = 1;
	let thumbStyle;
	if (!inset && !Number.isFinite(thumbValuePercent)) thumbStyle = visuallyHidden;
	else thumbStyle = {
		position: "absolute",
		[startEdge]: inset ? "var(--position)" : `${thumbValuePercent}%`,
		[crossOffsetProperty]: "50%",
		translate: `${(vertical || !rtl ? -1 : 1) * 50}% ${(vertical ? 1 : -1) * 50}%`,
		zIndex,
		...inset && {
			["--position"]: `${positionPercent ?? 0}%`,
			visibility: renderBeforeHydration && isHydrating || positionPercent === void 0 ? "hidden" : void 0
		}
	};
	let cssWritingMode;
	if (vertical) cssWritingMode = rtl ? "vertical-rl" : "vertical-lr";
	const ariaLabel = typeof getAriaLabelProp === "function" ? getAriaLabelProp(index$1) : ariaLabelProp;
	const inputProps = mergeProps({
		"aria-label": ariaLabel,
		"aria-labelledby": ariaLabelledByProp ?? (ariaLabel == null ? labelId : void 0),
		"aria-describedby": ariaDescribedByProp,
		"aria-orientation": orientation,
		"aria-valuenow": thumbValue,
		"aria-valuetext": typeof getAriaValueTextProp === "function" ? getAriaValueTextProp(formatNumber(thumbValue, formatLocale, format), thumbValue, index$1) : ariaValueTextProp ?? getDefaultAriaValueText(sliderValues, index$1, format, formatLocale),
		disabled,
		form,
		id: inputId,
		max,
		min,
		name,
		onChange(event) {
			handleInputChange(event.currentTarget.valueAsNumber, index$1, event);
		},
		onFocus(event) {
			const isRestoringFocusVisible = restoringFocusVisibleRef.current;
			restoringFocusVisibleRef.current = false;
			setActive(index$1);
			setFocused(true);
			if (isRestoringFocusVisible) event.stopPropagation();
		},
		onBlur(event) {
			if (restoringFocusVisibleRef.current) {
				event.stopPropagation();
				return;
			}
			setActive(-1);
			if (thumbRefs.current.some((thumb) => contains(thumb, event.relatedTarget))) return;
			setTouched(true);
			setFocused(false);
			if (validationMode === "onBlur") validation.commit(getSliderValue(thumbValue, index$1, min, max, isArrayValue, sliderValues));
		},
		onKeyDown(event) {
			const { key } = event;
			if (event.defaultPrevented || !ALL_KEYS.has(key)) return;
			if (COMPOSITE_KEYS.has(key)) event.stopPropagation();
			let newValue;
			if (key === "End") newValue = range && Number.isFinite(sliderValues[index$1 + 1]) ? sliderValues[index$1 + 1] - step * minStepsBetweenValues : max;
			else if (key === "Home") newValue = range && Number.isFinite(sliderValues[index$1 - 1]) ? sliderValues[index$1 - 1] + step * minStepsBetweenValues : min;
			else {
				const forward = key === "ArrowUp" || key === "PageUp" || key === (rtl ? "ArrowLeft" : "ArrowRight");
				newValue = getNewValue(roundValueToStep(thumbValue, step, min), event.shiftKey || key === "PageUp" || key === "PageDown" ? largeStep : step, forward ? 1 : -1, min, max);
			}
			const input = event.currentTarget;
			if (!matchesFocusVisible(input)) {
				restoringFocusVisibleRef.current = true;
				input.blur();
				input.focus({
					preventScroll: true,
					focusVisible: true
				});
			}
			handleInputChange(newValue, index$1, event);
			event.preventDefault();
		},
		step,
		style: {
			...visuallyHidden,
			top: 0,
			width: "100%",
			height: "100%",
			writingMode: cssWritingMode
		},
		tabIndex: tabIndexProp,
		type: "range",
		value: thumbValue ?? ""
	}, (props) => validation.getValidationProps(disabled, props), {
		onFocus(event) {
			if (!restoringFocusVisibleRef.current) onFocusProp?.(event);
		},
		onBlur(event) {
			if (!restoringFocusVisibleRef.current) onBlurProp?.(event);
		},
		onKeyDown: onKeyDownProp
	});
	const mergedInputRef = useMergedRefs(inputRef, validation.inputRef, inputRefProp);
	return useRenderElement("div", componentProps, {
		state: {
			...state,
			disabled
		},
		ref: [
			forwardedRef,
			listItemRef,
			thumbRef
		],
		props: [{
			[index]: index$1,
			children: /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
				childrenProp,
				/*#__PURE__*/ jsx("input", {
					ref: mergedInputRef,
					...inputProps,
					suppressHydrationWarning: true
				}),
				inset && last && renderBeforeHydration && (_PrehydrationScript || (_PrehydrationScript = /*#__PURE__*/ jsx(PrehydrationScript, { script: "" })))
			] }),
			id,
			onPointerDown(event) {
				if (disabled) return;
				pressedThumbIndexRef.current = index$1;
				pressedThumbCenterOffsetRef.current = (vertical ? event.clientY : event.clientX) - getMidpoint(event.currentTarget, vertical);
			},
			style: thumbStyle,
			suppressHydrationWarning: renderBeforeHydration || void 0
		}, elementProps],
		stateAttributesMapping: sliderStateAttributesMapping
	});
});
SliderThumb.displayName = "SliderThumb";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/slider/indicator/SliderIndicator.mjs
function getIndicatorStyles(vertical, range, inset, start, end, forceHidden) {
	const styles = {
		visibility: forceHidden || inset && (start === void 0 || range && end === void 0) ? "hidden" : void 0,
		position: vertical ? "absolute" : "relative",
		[vertical ? "width" : "height"]: "inherit"
	};
	let startValue = `${start ?? 0}%`;
	let sizeValue = `${(end ?? 0) - (start ?? 0)}%`;
	if (inset) {
		styles["--start-position"] = startValue;
		startValue = "var(--start-position)";
		if (range) {
			styles["--relative-size"] = sizeValue;
			sizeValue = "var(--relative-size)";
		}
	}
	styles[vertical ? "bottom" : "insetInlineStart"] = range ? startValue : 0;
	styles[vertical ? "height" : "width"] = range ? sizeValue : startValue;
	return styles;
}
/**
* Visualizes the current value of the slider.
* Renders a `<div>` element.
*
* Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
*/
const SliderIndicator = /*#__PURE__*/ React$1.forwardRef(function SliderIndicator(componentProps, forwardedRef) {
	const { render, className, style: styleProp, ...elementProps } = componentProps;
	const { indicatorPosition, inset, renderBeforeHydration, state } = useSliderRootContext();
	const { max, min, orientation, values } = state;
	const isHydrating = useIsHydrating();
	const style = getIndicatorStyles(orientation === "vertical", values.length > 1, inset, inset ? indicatorPosition[0] : valueToPercent(values[0], min, max), inset ? indicatorPosition[1] : valueToPercent(values[values.length - 1], min, max), inset && renderBeforeHydration && isHydrating);
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			["data-base-ui-slider-indicator"]: renderBeforeHydration ? "" : void 0,
			style,
			suppressHydrationWarning: renderBeforeHydration || void 0
		}, elementProps],
		stateAttributesMapping: sliderStateAttributesMapping
	});
});
SliderIndicator.displayName = "SliderIndicator";
//#endregion
export { SliderControl as a, SliderRoot as c, SliderTrack as i, SliderThumb as n, SliderValue as o, SliderThumbDataAttributes_exports as r, SliderLabel as s, SliderIndicator as t };
