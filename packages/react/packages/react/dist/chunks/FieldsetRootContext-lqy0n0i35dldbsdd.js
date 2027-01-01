"use client";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/fieldset/root/FieldsetRootContext.mjs
const FieldsetRootContext = /*#__PURE__*/ React$1.createContext(void 0);
FieldsetRootContext.displayName = "FieldsetRootContext";
function useFieldsetRootContext(optional = false) {
	const context = React$1.useContext(FieldsetRootContext);
	if (!context && !optional) throw new Error(formatErrorMessage(86, "FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>."));
	return context;
}
//#endregion
export { useFieldsetRootContext as n, FieldsetRootContext as t };
