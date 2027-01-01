"use client";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
const CompositeRootContext = /*#__PURE__*/ React$1.createContext(void 0);
CompositeRootContext.displayName = "CompositeRootContext";
function useCompositeRootContext(optional) {
	const context = React$1.useContext(CompositeRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(16, "CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>."));
	return context;
}
//#endregion
export { useCompositeRootContext as n, CompositeRootContext as t };
