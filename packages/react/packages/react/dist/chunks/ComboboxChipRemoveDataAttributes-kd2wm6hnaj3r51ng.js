"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as SafeReact } from "./safeReact-4jejpc7s0trdhdzo.js";
import { n as endingStyle$1, r as startingStyle$1 } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { f as popupOpen$2, p as pressed$2 } from "./element-frweub583y6y33kh.js";
import { a as useFieldRootContext, c as fieldValidityMapping } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { r as useLabel } from "./useLabel-ep4w2r8h8n7xvjoc.js";
import { t as error } from "./error-kptba9dtod9fg50e.js";
import { C as useComboboxFilter, a as ComboboxGroupLabel, c as ComboboxCollection, k as useComboboxRootContext, l as ComboboxInput, n as ComboboxItem, o as ComboboxGroup, s as ComboboxList, t as ComboboxEmpty } from "./ComboboxEmpty-j2givnlbosjgapb6.js";
import { a as ComboboxItemIndicator, i as ComboboxChips, n as ComboboxChipRemove, o as ComboboxValue, r as ComboboxChip, s as ComboboxRoot, t as createComboboxItems } from "./createItems-jujh7vus160phmvw.js";
import { t as useStoreIdSetter } from "./useStoreIdSetter-lacah6otmwlt52jr.js";
import { t as getDefaultLabelId } from "./resolveAriaLabelledBy-da4a5sa69bxdjsl4.js";
import { n as ComboboxIcon, r as ComboboxTrigger, t as ComboboxClear } from "./ComboboxClear-e8be22tut8nufy16.js";
import { _ as ComboboxArrow, b as ComboboxInputGroup, g as ComboboxRow, h as useFilteredItems, v as ComboboxBackdrop, y as ComboboxStatus } from "./ComboboxClearDataAttributes-lbvjgvp2stf9am2z.js";
import { n as ComboboxPositioner, r as ComboboxPortal, t as ComboboxPopup } from "./ComboboxPopup-o5s7m2p86vt4m6md.js";
import { t as ListboxSeparator } from "./ListboxSeparator-j7po9u05cac8145j.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/label/ComboboxLabel.mjs
/**
* An accessible label that is automatically associated with the combobox trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxLabel = /*#__PURE__*/ React$1.forwardRef(function ComboboxLabel(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const elementPropsWithoutId = elementProps;
	delete elementPropsWithoutId.id;
	const fieldRootContext = useFieldRootContext();
	const store = useComboboxRootContext();
	const inputInsidePopup = store.useState("inputInsidePopup");
	const triggerElement = store.useState("triggerElement");
	const inputElement = store.useState("inputElement");
	const rootId = store.useState("id");
	const defaultLabelId = getDefaultLabelId(rootId);
	const localControlId = triggerElement?.id ?? (inputInsidePopup ? rootId : void 0);
	React$1.useEffect(() => {
		if (!inputElement || inputInsidePopup) return;
		const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
		error(`<Combobox.Label> labels <Combobox.Trigger> only. When <Combobox.Input> is the form control, use a native <label> or <Field.Label> instead.${ownerStackMessage}`);
	}, [inputElement, inputInsidePopup]);
	const setLabelId = useStoreIdSetter(store, "labelId");
	const labelProps = useLabel({
		id: defaultLabelId,
		render,
		fallbackControlId: localControlId,
		setLabelId
	});
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		state: fieldRootContext.state,
		props: [labelProps, elementProps],
		stateAttributesMapping: fieldValidityMapping
	});
});
ComboboxLabel.displayName = "ComboboxLabel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/separator/ComboboxSeparator.mjs
/**
* A visual separator between items or groups.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxSeparator = ListboxSeparator;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Arrow: () => ComboboxArrow,
	Backdrop: () => ComboboxBackdrop,
	Chip: () => ComboboxChip,
	ChipRemove: () => ComboboxChipRemove,
	Chips: () => ComboboxChips,
	Clear: () => ComboboxClear,
	Collection: () => ComboboxCollection,
	Empty: () => ComboboxEmpty,
	Group: () => ComboboxGroup,
	GroupLabel: () => ComboboxGroupLabel,
	Icon: () => ComboboxIcon,
	Input: () => ComboboxInput,
	InputGroup: () => ComboboxInputGroup,
	Item: () => ComboboxItem,
	ItemIndicator: () => ComboboxItemIndicator,
	Label: () => ComboboxLabel,
	List: () => ComboboxList,
	Popup: () => ComboboxPopup,
	Portal: () => ComboboxPortal,
	Positioner: () => ComboboxPositioner,
	Root: () => ComboboxRoot,
	Row: () => ComboboxRow,
	Separator: () => ComboboxSeparator,
	Status: () => ComboboxStatus,
	Trigger: () => ComboboxTrigger,
	Value: () => ComboboxValue,
	createItems: () => createComboboxItems,
	useFilter: () => useComboboxFilter,
	useFilteredItems: () => useFilteredItems
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/input-group/ComboboxInputGroupDataAttributes.mjs
var ComboboxInputGroupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty$1,
	disabled: () => disabled$3,
	filled: () => filled$1,
	focused: () => focused$1,
	invalid: () => invalid$1,
	listEmpty: () => listEmpty$1,
	placeholder: () => placeholder$1,
	popupOpen: () => popupOpen$1,
	popupSide: () => popupSide$1,
	pressed: () => pressed$1,
	readonly: () => readonly$2,
	touched: () => touched$1,
	valid: () => valid$1
});
/**
* Present when the corresponding popup is open.
*/
const popupOpen$1 = "data-popup-open";
/**
* Present when the input group is pressed.
*/
const pressed$1 = "data-pressed";
/**
* Present when the component is disabled.
*/
const disabled$3 = "data-disabled";
/**
* Present when the component is readonly.
*/
const readonly$2 = "data-readonly";
/**
* Indicates which side the corresponding popup is positioned relative to its anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null}
*/
const popupSide$1 = "data-popup-side";
/**
* Present when the component is in a valid state (when wrapped in Field.Root).
*/
const valid$1 = "data-valid";
/**
* Present when the component is in an invalid state (when wrapped in Field.Root).
*/
const invalid$1 = "data-invalid";
/**
* Present when the component has been touched (when wrapped in Field.Root).
*/
const touched$1 = "data-touched";
/**
* Present when the component's value has changed (when wrapped in Field.Root).
*/
const dirty$1 = "data-dirty";
/**
* Present when the component has a value (when wrapped in Field.Root).
*/
const filled$1 = "data-filled";
/**
* Present when the component is focused (when wrapped in Field.Root).
*/
const focused$1 = "data-focused";
/**
* Present when the corresponding items list is empty.
*/
const listEmpty$1 = "data-list-empty";
/**
* Present when the combobox doesn't have a value.
*/
const placeholder$1 = "data-placeholder";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/trigger/ComboboxTriggerDataAttributes.mjs
var ComboboxTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled$2,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	listEmpty: () => listEmpty,
	placeholder: () => placeholder,
	popupOpen: () => popupOpen,
	popupSide: () => popupSide,
	pressed: () => pressed,
	readonly: () => readonly$1,
	required: () => required,
	touched: () => touched,
	valid: () => valid
});
/**
* Present when the corresponding popup is open.
*/
const popupOpen = popupOpen$2;
/**
* Present when the trigger is pressed.
*/
const pressed = pressed$2;
/**
* Present when the component is disabled.
*/
const disabled$2 = "data-disabled";
/**
* Present when the component is readonly.
*/
const readonly$1 = "data-readonly";
/**
* Indicates which side the corresponding popup is positioned relative to its anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null}
*/
const popupSide = "data-popup-side";
/**
* Present when the component is required.
*/
const required = "data-required";
/**
* Present when the component is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the component is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the component has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the component's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the component has a value (when wrapped in Field.Root).
*/
const filled = "data-filled";
/**
* Present when the trigger is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
/**
* Present when the corresponding items list is empty.
*/
const listEmpty = "data-list-empty";
/**
* Present when the combobox doesn't have a value.
*/
const placeholder = "data-placeholder";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/list/ComboboxListDataAttributes.mjs
var ComboboxListDataAttributes_exports = /* @__PURE__ */ __exportAll({ empty: () => empty });
/**
* Present when the list is empty.
*/
const empty = "data-empty";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicatorDataAttributes.mjs
var ComboboxItemIndicatorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	endingStyle: () => endingStyle,
	selected: () => selected,
	startingStyle: () => startingStyle
});
/**
* Present when the item is selected.
*/
const selected = "data-selected";
/**
* Present when the indicator begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the indicator is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/chip/ComboboxChipDataAttributes.mjs
var ComboboxChipDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$1,
	readonly: () => readonly
});
/**
* Present when the chip is disabled.
*/
const disabled$1 = "data-disabled";
/**
* Present when the component is readonly.
*/
const readonly = "data-readonly";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/chip-remove/ComboboxChipRemoveDataAttributes.mjs
var ComboboxChipRemoveDataAttributes_exports = /* @__PURE__ */ __exportAll({ disabled: () => disabled });
/**
* Present when the button is disabled.
*/
const disabled = "data-disabled";
//#endregion
export { ComboboxTriggerDataAttributes_exports as a, ComboboxListDataAttributes_exports as i, ComboboxChipDataAttributes_exports as n, ComboboxInputGroupDataAttributes_exports as o, ComboboxItemIndicatorDataAttributes_exports as r, index_parts_exports as s, ComboboxChipRemoveDataAttributes_exports as t };
