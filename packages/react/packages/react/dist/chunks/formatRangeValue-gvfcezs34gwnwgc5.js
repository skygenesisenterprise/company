"use client";
import { t as formatNumber } from "./formatNumber-ox5kzmi4zhumuxni.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/formatRangeValue.mjs
/**
* Formats the value with `format` when provided, otherwise as a percentage of the range.
* Returns an empty string while the value is unknown.
*/
function formatRangeValue(value, percentageValue, locale, format) {
	if (value == null || percentageValue == null) return "";
	return format ? formatNumber(value, locale, format) : formatNumber(percentageValue / 100, locale, { style: "percent" });
}
//#endregion
export { formatRangeValue as t };
