"use client";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/handleHiddenInputInvalid.mjs
/**
* Chrome doesn't show the native validation message for a zero-size input, which a hidden input
* without a `name` is (`visuallyHiddenInputPinned`). The browser fires `invalid` right before it
* shows the message, so grow the input to 1px there. Only inputs that failed validation pay for
* the compositor layer a 1px fixed input gets. Inputs that are already 1px don't change.
*/
function handleHiddenInputInvalid(event) {
	const { style } = event.currentTarget;
	style.width = "1px";
	style.height = "1px";
}
//#endregion
export { handleHiddenInputInvalid as t };
