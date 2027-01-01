"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/listbox-separator/ListboxSeparator.mjs
/**
* A visual separator between items.
* Renders a `<div>` element.
*
* @internal
*/
const ListboxSeparator = /*#__PURE__*/ React$1.forwardRef(function ListboxSeparator(componentProps, forwardedRef) {
	const { className, render, orientation = "horizontal", style, ...elementProps } = componentProps;
	return useRenderElement("div", componentProps, {
		state: { orientation },
		ref: forwardedRef,
		props: [{ role: "presentation" }, elementProps]
	});
});
ListboxSeparator.displayName = "ListboxSeparator";
//#endregion
export { ListboxSeparator as t };
