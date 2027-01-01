"use client";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
const ToolbarRootContext = /*#__PURE__*/ React$1.createContext(void 0);
ToolbarRootContext.displayName = "ToolbarRootContext";
function useToolbarRootContext(optional) {
	const context = React$1.useContext(ToolbarRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(69, "ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>."));
	return context;
}
//#endregion
export { useToolbarRootContext as n, ToolbarRootContext as t };
