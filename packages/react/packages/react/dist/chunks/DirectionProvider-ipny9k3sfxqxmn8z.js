"use client";
import { t as DirectionContext } from "./DirectionContext-ebufc3h9ifptizhq.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
/**
* Enables RTL behavior for Base UI components.
*
* Documentation: [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider)
*/
const DirectionProvider = function DirectionProvider(props) {
	const { direction = "ltr" } = props;
	const contextValue = React$1.useMemo(() => ({ direction }), [direction]);
	return /*#__PURE__*/ jsx(DirectionContext.Provider, {
		value: contextValue,
		children: props.children
	});
};
DirectionProvider.displayName = "DirectionProvider";
//#endregion
export { DirectionProvider as t };
