"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { L as createChangeEventDetails, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as error } from "./error-kptba9dtod9fg50e.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { t as CompositeItem } from "./CompositeItem-oywu5swiy2axrop3.js";
import { n as useToggleGroupContext } from "./ToggleGroupContext-gtgqk1a1r3jubhtu.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toggle/Toggle.mjs
/**
* A two-state button that can be on or off.
* Renders a `<button>` element.
*
* Documentation: [Base UI Toggle](https://base-ui.com/react/components/toggle)
*/
const Toggle = /*#__PURE__*/ React$1.forwardRef(function Toggle(componentProps, forwardedRef) {
	const { className, defaultPressed = false, disabled: disabledProp = false, form, onPressedChange, pressed: pressedProp, render, type, value: valueProp, nativeButton = true, style, ...elementProps } = componentProps;
	const value = useBaseUiId(valueProp || void 0);
	const groupContext = useToggleGroupContext();
	const disabled = (disabledProp || groupContext?.disabled) ?? false;
	React$1.useEffect(() => {
		if (groupContext && valueProp === void 0 && groupContext.isValueInitialized) error("A `<Toggle>` component rendered in a `<ToggleGroup>` has no explicit `value` prop.", "This will cause issues between the Toggle Group and Toggle values.", "Provide the `<Toggle>` with a `value` prop matching the `<ToggleGroup>` values prop type.");
	}, [
		groupContext,
		valueProp,
		groupContext?.isValueInitialized
	]);
	const [pressed, setPressedState] = useControlled({
		controlled: groupContext ? value !== void 0 && groupContext.value?.includes(value) === true : pressedProp,
		default: defaultPressed,
		name: "Toggle",
		state: "pressed"
	});
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const state = {
		disabled,
		pressed
	};
	const refs = [buttonRef, forwardedRef];
	const props = [
		{
			"aria-pressed": pressed,
			onClick(event) {
				const nextPressed = !pressed;
				const details = createChangeEventDetails(none, event.nativeEvent);
				onPressedChange?.(nextPressed, details);
				if (details.isCanceled) return;
				if (value) groupContext?.setGroupValue?.(value, nextPressed, details);
				if (details.isCanceled) return;
				setPressedState(nextPressed);
			}
		},
		elementProps,
		getButtonProps
	];
	const element = useRenderElement("button", componentProps, {
		enabled: !groupContext,
		state,
		ref: refs,
		props
	});
	const itemMetadata = React$1.useMemo(() => ({
		disabled,
		focusableWhenDisabled: false
	}), [disabled]);
	if (groupContext) return /*#__PURE__*/ jsx(CompositeItem, {
		tag: "button",
		render,
		className,
		style,
		metadata: itemMetadata,
		state,
		refs,
		props
	});
	return element;
});
Toggle.displayName = "Toggle";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/toggle/ToggleDataAttributes.mjs
var ToggleDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	pressed: () => pressed
});
/**
* Present when the toggle button is pressed.
*/
const pressed = "data-pressed";
/**
* Present when the toggle button is disabled.
*/
const disabled = "data-disabled";
//#endregion
export { Toggle as n, ToggleDataAttributes_exports as t };
