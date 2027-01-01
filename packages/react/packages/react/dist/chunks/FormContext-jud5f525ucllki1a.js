"use client";
import { c as NOOP } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/form-context/FormContext.mjs
const FormContext = /*#__PURE__*/ React$1.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: NOOP,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
FormContext.displayName = "FormContext";
function useFormContext() {
	return React$1.useContext(FormContext);
}
//#endregion
export { useFormContext as n, FormContext as t };
