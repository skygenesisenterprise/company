"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement, o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { n as useToolbarRootContext } from "./ToolbarRootContext-nhrxil3uz8i24qet.js";
import { t as CompositeRoot } from "./CompositeRoot-hxpuxg2qbj4dcayy.js";
import { n as useToolbarGroupContext } from "./ToolbarGroupContext-cieoxm02t1mhin3v.js";
import { t as ToggleGroupContext } from "./ToggleGroupContext-gtgqk1a1r3jubhtu.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
/**
* Provides a shared state to a series of toggle buttons.
*
* Documentation: [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group)
*/
const ToggleGroup = /*#__PURE__*/ React$1.forwardRef(function ToggleGroup(componentProps, forwardedRef) {
	const { defaultValue: defaultValueProp, disabled: disabledProp = false, loopFocus = true, onValueChange, orientation = "horizontal", multiple = false, value: valueProp, className, render, style, ...elementProps } = componentProps;
	const toolbarContext = useToolbarRootContext(true);
	const toolbarGroupContext = useToolbarGroupContext();
	const isValueInitialized = valueProp !== void 0 || defaultValueProp !== void 0;
	const disabled = toolbarContext?.disabled || toolbarGroupContext?.disabled || disabledProp;
	const [groupValue, setValueState] = useControlled({
		controlled: valueProp,
		default: defaultValueProp ?? EMPTY_ARRAY,
		name: "ToggleGroup",
		state: "value"
	});
	const setGroupValue = useStableCallback((newValue, nextPressed, eventDetails) => {
		let newGroupValue;
		if (multiple) {
			newGroupValue = groupValue.slice();
			if (nextPressed) newGroupValue.push(newValue);
			else newGroupValue.splice(groupValue.indexOf(newValue), 1);
		} else newGroupValue = nextPressed ? [newValue] : [];
		onValueChange?.(newGroupValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setValueState(newGroupValue);
	});
	const state = {
		disabled,
		multiple,
		orientation
	};
	const contextValue = React$1.useMemo(() => ({
		disabled,
		setGroupValue,
		value: groupValue,
		isValueInitialized
	}), [
		disabled,
		setGroupValue,
		groupValue,
		isValueInitialized
	]);
	const defaultProps = { role: "group" };
	const element = useRenderElement("div", componentProps, {
		enabled: Boolean(toolbarContext),
		state,
		ref: forwardedRef,
		props: [defaultProps, elementProps]
	});
	return /*#__PURE__*/ jsx(ToggleGroupContext.Provider, {
		value: contextValue,
		children: toolbarContext ? element : /*#__PURE__*/ jsx(CompositeRoot, {
			render,
			className,
			style,
			state,
			refs: [forwardedRef],
			props: [defaultProps, elementProps],
			loopFocus,
			enableHomeAndEndKeys: true,
			orientation
		})
	});
});
ToggleGroup.displayName = "ToggleGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toggle-group/ToggleGroupDataAttributes.mjs
var ToggleGroupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	multiple: () => multiple,
	orientation: () => orientation
});
/**
* Present when the toggle group is disabled.
*/
const disabled = "data-disabled";
/**
* Indicates the orientation of the toggle group.
* @type {'horizontal' | 'vertical'}
*/
const orientation = "data-orientation";
/**
* Present when the toggle group allows multiple buttons to be in the pressed state at the same time.
*/
const multiple = "data-multiple";
//#endregion
export { ToggleGroup as n, ToggleGroupDataAttributes_exports as t };
