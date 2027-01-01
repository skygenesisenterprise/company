"use client";
import "./reason-parts-obo7xu8zj57hocn5.js";
import { o as isKeyboardClick } from "./store-kp2s9gx06xnhzdb9.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/isKeyboardOpen.mjs
/**
* Whether a popup opens from the keyboard, which lands focus in the popup. Arrow keys report
* `list-navigation`; Enter and Space dispatch a click carrying no pointer detail.
*/
function isKeyboardOpen(reason, event) {
	return reason === "list-navigation" || isKeyboardClick(reason, event);
}
//#endregion
export { isKeyboardOpen as t };
