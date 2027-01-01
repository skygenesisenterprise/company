"use client";
//#region ../../../../node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@18.3.5_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/utils/stringifyLocale.mjs
function stringifyLocale(locale) {
	if (Array.isArray(locale)) return locale.map((value) => stringifyLocale(value)).join(",");
	if (locale == null) return "";
	return String(locale);
}
//#endregion
export { stringifyLocale as t };
