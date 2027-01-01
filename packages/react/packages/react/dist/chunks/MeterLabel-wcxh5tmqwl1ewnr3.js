"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as visuallyHidden } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { t as formatRangeValue } from "./formatRangeValue-gvfcezs34gwnwgc5.js";
import { n as valueToPercent, t as useFormatLocale } from "./useFormatLocale-37nl4rb1yaul2vhi.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/meter/root/MeterRootContext.mjs
const MeterRootContext = /*#__PURE__*/ React$1.createContext(void 0);
MeterRootContext.displayName = "MeterRootContext";
function useMeterRootContext() {
	const context = React$1.useContext(MeterRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(38, "MeterRootContext is missing. Meter parts must be placed within <Meter.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/meter/root/MeterRoot.mjs
/**
* Groups all parts of the meter and provides the value for screen readers.
* Renders a `<div>` element.
*
* Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
*/
const MeterRoot = /*#__PURE__*/ React$1.forwardRef(function MeterRoot(componentProps, forwardedRef) {
	const { format, getAriaValueText, locale, max = 100, min = 0, value: valueProp, render, className, children, style, ...elementProps } = componentProps;
	const [labelId, setLabelId] = React$1.useState();
	const formatLocale = useFormatLocale(locale);
	const rawPercentage = valueToPercent(valueProp, min, max);
	const percentageValue = clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100);
	const clampedValue = clamp(Number.isNaN(valueProp) ? min : valueProp, min, max);
	const formattedValue = formatRangeValue(clampedValue, percentageValue, formatLocale, format);
	const defaultProps = {
		"aria-labelledby": labelId,
		"aria-valuemax": max,
		"aria-valuemin": min,
		"aria-valuenow": clampedValue,
		"aria-valuetext": getAriaValueText ? getAriaValueText(formattedValue, valueProp) : formattedValue,
		role: "meter",
		children: /*#__PURE__*/ jsxs(React$1.Fragment, { children: [children, /*#__PURE__*/ jsx("span", {
			role: "presentation",
			style: visuallyHidden,
			children: "x"
		})] })
	};
	const contextValue = React$1.useMemo(() => ({
		clampedValue,
		format,
		locale,
		percentageValue,
		setLabelId,
		value: valueProp
	}), [
		clampedValue,
		format,
		locale,
		percentageValue,
		setLabelId,
		valueProp
	]);
	const element = useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: [defaultProps, elementProps]
	});
	return /*#__PURE__*/ jsx(MeterRootContext.Provider, {
		value: contextValue,
		children: element
	});
});
MeterRoot.displayName = "MeterRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/meter/track/MeterTrack.mjs
/**
* Contains the meter indicator and represents the entire range of the meter.
* Renders a `<div>` element.
*
* Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
*/
const MeterTrack = /*#__PURE__*/ React$1.forwardRef(function MeterTrack(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: elementProps
	});
});
MeterTrack.displayName = "MeterTrack";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/meter/indicator/MeterIndicator.mjs
/**
* Visualizes the position of the value along the range.
* Renders a `<div>` element.
*
* Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
*/
const MeterIndicator = /*#__PURE__*/ React$1.forwardRef(function MeterIndicator(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { percentageValue } = useMeterRootContext();
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: [{ style: {
			insetInlineStart: 0,
			height: "inherit",
			width: `${percentageValue}%`
		} }, elementProps]
	});
});
MeterIndicator.displayName = "MeterIndicator";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/meter/value/MeterValue.mjs
/**
* A text element displaying the current value.
* Renders a `<span>` element.
*
* Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
*/
const MeterValue = /*#__PURE__*/ React$1.forwardRef(function MeterValue(componentProps, forwardedRef) {
	const { className, render, children, style, ...elementProps } = componentProps;
	const { clampedValue, format, locale, percentageValue, value } = useMeterRootContext();
	const formatLocale = useFormatLocale(locale);
	const formattedValue = formatRangeValue(clampedValue, percentageValue, formatLocale, format);
	return useRenderElement("span", componentProps, {
		ref: forwardedRef,
		props: [{
			"aria-hidden": true,
			children: typeof children === "function" ? children(formattedValue, value) : formattedValue
		}, elementProps]
	});
});
MeterValue.displayName = "MeterValue";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/meter/label/MeterLabel.mjs
/**
* An accessible label for the meter.
* Renders a `<span>` element.
*
* Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
*/
const MeterLabel = /*#__PURE__*/ React$1.forwardRef(function MeterLabel(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const { setLabelId } = useMeterRootContext();
	const id = useRegisteredLabelId(componentProps, setLabelId);
	return useRenderElement("span", componentProps, {
		ref: forwardedRef,
		props: [{
			id,
			role: "presentation"
		}, elementProps]
	});
});
MeterLabel.displayName = "MeterLabel";
//#endregion
export { MeterRoot as a, MeterTrack as i, MeterValue as n, MeterIndicator as r, MeterLabel as t };
