"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as resolveRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { r as getFormError } from "./FieldLabel-fmdcwk90bonkjl51.js";
import { n as useFieldItemContext } from "./FieldItemContext-btkdk5j7r0lfevml.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/utils/useFieldMessageId.mjs
/**
* Registers `id` as a message that describes the field control while it is defined.
*/
function useFieldMessageId(id) {
	const { setMessageIds } = useLabelableContext();
	useIsoLayoutEffect(() => {
		if (!id) return;
		setMessageIds((v) => v.concat(id));
		return () => {
			setMessageIds((v) => v.filter((item) => item !== id));
		};
	}, [id, setMessageIds]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/error/FieldError.mjs
const stateAttributesMapping = {
	...fieldValidityMapping,
	...transitionStatusMapping
};
/**
* An error message displayed if the field control fails validation.
* Renders a `<div>` element.
*
* Documentation: [Base UI Field](https://base-ui.com/react/components/field)
*/
const FieldError = /*#__PURE__*/ React$1.forwardRef(function FieldError(componentProps, forwardedRef) {
	const { render, id: idProp, className, match, style, ...elementProps } = componentProps;
	const defaultId = useBaseUiId(idProp);
	const { validityData, state: fieldState, name } = useFieldRootContext(false);
	const { errors } = useFormContext();
	const formError = getFormError(errors, name);
	const hasSpecificMatch = typeof match === "string";
	const rendered = match === true || !fieldState.disabled && (hasSpecificMatch ? Boolean(validityData.state[match]) : !!formError || validityData.state.valid === false);
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(rendered);
	const id = mounted ? resolveRenderedId(componentProps, defaultId) || void 0 : void 0;
	useFieldMessageId(rendered ? id : void 0);
	const errorRef = React$1.useRef(null);
	const [lastRendered, setLastRendered] = React$1.useState([null, null]);
	let error = validityData.error;
	if (!hasSpecificMatch && formError) error = formError;
	else if (validityData.errors.length > 1) error = validityData.errors;
	let errorMessage = error;
	if (Array.isArray(error)) errorMessage = error.length > 1 ? /*#__PURE__*/ jsx("ul", { children: error.map((message) => /*#__PURE__*/ jsx("li", { children: message }, message)) }) : error[0];
	const errorKey = Array.isArray(error) ? JSON.stringify(error) : error;
	if (rendered && errorKey !== lastRendered[0]) setLastRendered([errorKey, errorMessage]);
	useOpenChangeComplete({
		open: rendered,
		ref: errorRef,
		onComplete() {
			if (!rendered) setMounted(false);
		}
	});
	const state = {
		...fieldState,
		transitionStatus
	};
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, errorRef],
		state,
		props: [{
			id,
			children: rendered ? errorMessage : lastRendered[1]
		}, elementProps],
		stateAttributesMapping,
		enabled: mounted
	});
	if (!mounted) return null;
	return element;
});
FieldError.displayName = "FieldError";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/field/description/FieldDescription.mjs
/**
* A paragraph with additional information about the field.
* Renders a `<p>` element.
*
* Documentation: [Base UI Field](https://base-ui.com/react/components/field)
*/
const FieldDescription = /*#__PURE__*/ React$1.forwardRef(function FieldDescription(componentProps, forwardedRef) {
	const { render, id: idProp, className, style, ...elementProps } = componentProps;
	const defaultId = useBaseUiId(idProp);
	const id = resolveRenderedId(componentProps, defaultId) || void 0;
	const fieldRootContext = useFieldRootContext(false);
	const fieldItemContext = useFieldItemContext();
	const state = {
		...fieldRootContext.state,
		disabled: fieldRootContext.disabled || fieldItemContext.disabled
	};
	useFieldMessageId(id);
	return useRenderElement("p", componentProps, {
		ref: forwardedRef,
		state,
		props: [{ id }, elementProps],
		stateAttributesMapping: fieldValidityMapping
	});
});
FieldDescription.displayName = "FieldDescription";
//#endregion
export { FieldError as n, FieldDescription as t };
