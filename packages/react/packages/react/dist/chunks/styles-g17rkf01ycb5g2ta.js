"use client";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/styles.mjs
const DISABLE_SCROLLBAR_CLASS_NAME = "base-ui-disable-scrollbar";
const SCROLL_AREA_CONTENT_CLASS_NAME = "base-ui-scroll-area-content";
const DISABLE_SCROLLBAR_CSS = `.${DISABLE_SCROLLBAR_CLASS_NAME}{scrollbar-width:none}@supports not (scrollbar-width:none){.${DISABLE_SCROLLBAR_CLASS_NAME}::-webkit-scrollbar{display:none}}`;
const SCROLL_AREA_CONTENT_CSS = `@supports (-webkit-backdrop-filter:none){@layer{.${SCROLL_AREA_CONTENT_CLASS_NAME}{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}`;
const styleDisableScrollbar = {
	className: DISABLE_SCROLLBAR_CLASS_NAME,
	getElement(nonce) {
		return /*#__PURE__*/ jsx("style", {
			nonce,
			href: DISABLE_SCROLLBAR_CLASS_NAME,
			precedence: "base-ui:low",
			children: DISABLE_SCROLLBAR_CSS + SCROLL_AREA_CONTENT_CSS
		});
	}
};
styleDisableScrollbar.getElement.displayName = "styleDisableScrollbar.getElement";
const HIDE_NATIVE_REVEAL_CLASS_NAME = "base-ui-hide-native-reveal";
/**
* Hides the reveal button that Edge adds to password inputs, for inputs whose visibility a
* component controls.
*/
const styleHideNativeReveal = {
	className: HIDE_NATIVE_REVEAL_CLASS_NAME,
	getElement(nonce) {
		return /*#__PURE__*/ jsx("style", {
			nonce,
			href: HIDE_NATIVE_REVEAL_CLASS_NAME,
			precedence: "base-ui:low",
			children: `.${HIDE_NATIVE_REVEAL_CLASS_NAME}::-ms-reveal{display:none}`
		});
	}
};
styleHideNativeReveal.getElement.displayName = "styleHideNativeReveal.getElement";
//#endregion
export { styleDisableScrollbar as n, SCROLL_AREA_CONTENT_CLASS_NAME as t };
