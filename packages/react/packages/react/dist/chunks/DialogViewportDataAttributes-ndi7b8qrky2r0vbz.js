"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { _ as endingStyle$1, b as startingStyle$1, g as closed$1, v as open$1 } from "./PopupTree-ent95ennb1dvdap5.js";
import { c as useDialogRootContext, i as dialogStateAttributesMapping, s as useDialogPortalContext } from "./useRenderDialogRoot-e8yzwsstfgvo183a.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/viewport/DialogViewport.mjs
/**
* A positioning container for the dialog popup that can be made scrollable.
* Renders a `<div>` element.
*
* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
*/
const DialogViewport = /*#__PURE__*/ React$1.forwardRef(function DialogViewport(componentProps, forwardedRef) {
	const { render, className, style, children, ...elementProps } = componentProps;
	const keepMounted = useDialogPortalContext();
	const store = useDialogRootContext();
	const open = store.useState("open");
	const nested = store.useState("nested");
	const transitionStatus = store.useState("transitionStatus");
	const nestedOpenDialogCount = store.useState("nestedOpenDialogCount");
	const mounted = store.useState("mounted");
	const setViewportElement = store.useStateSetter("viewportElement");
	return useRenderElement("div", componentProps, {
		enabled: keepMounted || mounted,
		state: {
			open,
			nested,
			transitionStatus,
			nestedDialogOpen: nestedOpenDialogCount > 0
		},
		ref: [forwardedRef, setViewportElement],
		stateAttributesMapping: dialogStateAttributesMapping,
		props: [{
			role: "presentation",
			hidden: !mounted,
			style: { pointerEvents: !open ? "none" : void 0 },
			children
		}, elementProps]
	});
});
DialogViewport.displayName = "DialogViewport";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/viewport/DialogViewportDataAttributes.mjs
var DialogViewportDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed,
	endingStyle: () => endingStyle,
	nested: () => nested,
	nestedDialogOpen: () => nestedDialogOpen,
	open: () => open,
	startingStyle: () => startingStyle
});
/**
* Present when the dialog is open.
*/
const open = open$1;
/**
* Present when the dialog is closed.
*/
const closed = closed$1;
/**
* Present when the dialog begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the dialog is animating out.
*/
const endingStyle = endingStyle$1;
/**
* Present when the dialog is nested within another dialog.
*/
const nested = "data-nested";
/**
* Present when the dialog has other open dialogs nested within it.
*/
const nestedDialogOpen = "data-nested-dialog-open";
//#endregion
export { nestedDialogOpen as n, DialogViewport as r, DialogViewportDataAttributes_exports as t };
