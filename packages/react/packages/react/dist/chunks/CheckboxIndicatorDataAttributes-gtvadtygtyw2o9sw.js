"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as endingStyle$1, r as startingStyle$1 } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { n as CheckboxRoot, t as CheckboxIndicator } from "./CheckboxIndicator-k33ncf2fj1ig0hqk.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/checkbox/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Indicator: () => CheckboxIndicator,
	Root: () => CheckboxRoot
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/checkbox/indicator/CheckboxIndicatorDataAttributes.mjs
var CheckboxIndicatorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	checked: () => checked,
	dirty: () => dirty,
	disabled: () => disabled,
	endingStyle: () => endingStyle,
	filled: () => filled,
	focused: () => focused,
	indeterminate: () => indeterminate,
	invalid: () => invalid,
	readonly: () => readonly,
	required: () => required,
	startingStyle: () => startingStyle,
	touched: () => touched,
	unchecked: () => unchecked,
	valid: () => valid
});
/**
* Present when the checkbox is checked.
*/
const checked = "data-checked";
/**
* Present when the checkbox is not checked.
*/
const unchecked = "data-unchecked";
/**
* Present when the checkbox is in an indeterminate state.
*/
const indeterminate = "data-indeterminate";
/**
* Present when the checkbox is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the checkbox is readonly.
*/
const readonly = "data-readonly";
/**
* Present when the checkbox is required.
*/
const required = "data-required";
/**
* Present when the checkbox indicator begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the checkbox indicator is animating out.
*/
const endingStyle = endingStyle$1;
/**
* Present when the checkbox is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the checkbox is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the checkbox has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the checkbox's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the checkbox is checked (when wrapped in Field.Root).
*/
const filled = "data-filled";
/**
* Present when the checkbox is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
//#endregion
export { index_parts_exports as n, CheckboxIndicatorDataAttributes_exports as t };
