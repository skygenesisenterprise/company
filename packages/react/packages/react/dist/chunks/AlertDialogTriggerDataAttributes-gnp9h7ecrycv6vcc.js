"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as popupOpen$1 } from "./element-frweub583y6y33kh.js";
import { r as DialogPortal } from "./useRenderDialogRoot-e8yzwsstfgvo183a.js";
import { r as DialogBackdrop, t as DialogPopup } from "./DialogPopup-nv2p3m05b5clp5pn.js";
import { i as DialogClose, n as DialogTitle, r as DialogDescription } from "./DialogTrigger-fnknh04y1czqpusm.js";
import { r as DialogViewport } from "./DialogViewportDataAttributes-ndi7b8qrky2r0vbz.js";
import { n as DialogHandle } from "./DialogCloseDataAttributes-k6jme4r9apxacykd.js";
import { n as AlertDialogRoot, t as AlertDialogTrigger } from "./AlertDialogTrigger-k4xm2qm8vz2i5l2t.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/alert-dialog/handle.mjs
/**
* Controls an Alert Dialog imperatively and associates detached `AlertDialog.Trigger` components with
* an `AlertDialog.Root`. Create one with `AlertDialog.createHandle()` and pass it to the `handle`
* prop of the root and of any triggers rendered outside of it.
*
* The imperative methods take effect only while a root using this handle is mounted; calls made
* before a root attaches (or after it unmounts) are ignored.
*/
var AlertDialogHandle = class extends DialogHandle {};
/**
* Creates a new handle to connect an AlertDialog.Root with detached AlertDialog.Trigger components.
*/
function createAlertDialogHandle() {
	return new AlertDialogHandle();
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/alert-dialog/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Backdrop: () => DialogBackdrop,
	Close: () => DialogClose,
	Description: () => DialogDescription,
	Handle: () => AlertDialogHandle,
	Popup: () => DialogPopup,
	Portal: () => DialogPortal,
	Root: () => AlertDialogRoot,
	Title: () => DialogTitle,
	Trigger: () => AlertDialogTrigger,
	Viewport: () => DialogViewport,
	createHandle: () => createAlertDialogHandle
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/alert-dialog/trigger/AlertDialogTriggerDataAttributes.mjs
var AlertDialogTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	popupOpen: () => popupOpen
});
/**
* Present when the trigger is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the corresponding alert dialog is open.
*/
const popupOpen = popupOpen$1;
//#endregion
export { index_parts_exports as n, AlertDialogTriggerDataAttributes_exports as t };
