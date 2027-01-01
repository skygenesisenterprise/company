"use client";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/item/FieldItemContext.mjs
const FieldItemContext = /*#__PURE__*/ React$1.createContext({ disabled: false });
FieldItemContext.displayName = "FieldItemContext";
function useFieldItemContext() {
	return React$1.useContext(FieldItemContext);
}
//#endregion
export { useFieldItemContext as n, FieldItemContext as t };
