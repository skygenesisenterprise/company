"use client";
import { l as createEventEmitter } from "./PopupTree-ent95ennb1dvdap5.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/utils/menuTreeEvents.mjs
/**
* The events the menus of one popup tree share.
*/
const menuTreeEvents = /* @__PURE__ */ new WeakMap();
/**
* Returns the events the menus in the given popup tree share.
*/
function getMenuTreeEvents(tree) {
	let events = menuTreeEvents.get(tree);
	if (!events) {
		events = createEventEmitter();
		menuTreeEvents.set(tree, events);
	}
	return events;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menubar/MenubarContext.mjs
const MenubarContext = /*#__PURE__*/ React$1.createContext(null);
MenubarContext.displayName = "MenubarContext";
//#endregion
export { getMenuTreeEvents as n, MenubarContext as t };
