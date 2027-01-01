"use client";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
const MenuPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuPositionerContext.displayName = "MenuPositionerContext";
function useMenuPositionerContext() {
	const context = React$1.useContext(MenuPositionerContext);
	if (context === void 0) throw new Error(formatErrorMessage(33, "MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>."));
	return context;
}
//#endregion
export { useMenuPositionerContext as n, MenuPositionerContext as t };
