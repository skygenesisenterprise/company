"use client";
import { d as isReactVersionAtLeast } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as useIsHydrating } from "./hydration-fb381epw62kv5tgi.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/valueToPercent.mjs
function valueToPercent(value, min, max) {
	return (value - min) * 100 / (max - min);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/useFormatLocale.mjs
function useFormatLocaleModern(locale) {
	const isHydrating = useIsHydrating();
	return locale ?? (isHydrating ? "en-US" : void 0);
}
function useFormatLocaleLegacy(locale) {
	return locale;
}
/**
* The server can't know the visitor's locale, so format with a fixed one until hydration finishes.
* The server markup then matches the hydration render, and the visitor's locale is applied after.
* React 17 can't tell hydration from a client-only mount, so it keeps the runtime locale.
*/
const useFormatLocale = isReactVersionAtLeast(18) ? useFormatLocaleModern : useFormatLocaleLegacy;
//#endregion
export { valueToPercent as n, useFormatLocale as t };
