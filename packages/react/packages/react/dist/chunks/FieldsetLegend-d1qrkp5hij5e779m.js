"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useFieldsetRootContext, t as FieldsetRootContext } from "./FieldsetRootContext-lqy0n0i35dldbsdd.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/fieldset/root/FieldsetRoot.mjs
/**
* Groups a shared legend with related controls.
* Renders a `<fieldset>` element.
*
* Documentation: [Base UI Fieldset](https://base-ui.com/react/components/fieldset)
*/
const FieldsetRoot = /*#__PURE__*/ React$1.forwardRef(function FieldsetRoot(componentProps, forwardedRef) {
	const { render, className, style, disabled: disabledProp = false, ...elementProps } = componentProps;
	const [legendId, setLegendId] = React$1.useState(void 0);
	const disabled = useFieldsetRootContext(true)?.disabled || disabledProp;
	const element = useRenderElement("fieldset", componentProps, {
		ref: forwardedRef,
		state: { disabled },
		props: [{
			"aria-labelledby": legendId,
			disabled
		}, elementProps]
	});
	const contextValue = React$1.useMemo(() => ({
		legendId,
		setLegendId,
		disabled
	}), [
		legendId,
		setLegendId,
		disabled
	]);
	return /*#__PURE__*/ jsx(FieldsetRootContext.Provider, {
		value: contextValue,
		children: element
	});
});
FieldsetRoot.displayName = "FieldsetRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/fieldset/legend/FieldsetLegend.mjs
/**
* An accessible label that is automatically associated with the fieldset.
* Renders a `<div>` element.
*
* Documentation: [Base UI Fieldset](https://base-ui.com/react/components/fieldset)
*/
const FieldsetLegend = /*#__PURE__*/ React$1.forwardRef(function FieldsetLegend(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const { disabled, setLegendId } = useFieldsetRootContext();
	const id = useRegisteredLabelId(componentProps, setLegendId);
	return useRenderElement("div", componentProps, {
		state: { disabled },
		ref: forwardedRef,
		props: [{ id }, elementProps]
	});
});
FieldsetLegend.displayName = "FieldsetLegend";
//#endregion
export { FieldsetRoot as n, FieldsetLegend as t };
