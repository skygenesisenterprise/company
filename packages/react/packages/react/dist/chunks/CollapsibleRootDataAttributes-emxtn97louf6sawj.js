"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as endingStyle$1, r as startingStyle$1 } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { i as CollapsibleRoot, r as CollapsibleTrigger, t as CollapsiblePanel } from "./CollapsiblePanel-dkgo7ajy0ko2zn2i.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Panel: () => CollapsiblePanel,
	Root: () => CollapsibleRoot,
	Trigger: () => CollapsibleTrigger
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/collapsible/root/CollapsibleRootDataAttributes.mjs
var CollapsibleRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed,
	endingStyle: () => endingStyle,
	open: () => open,
	startingStyle: () => startingStyle
});
/**
* Present when the collapsible is open.
*/
const open = "data-open";
/**
* Present when the collapsible is closed.
*/
const closed = "data-closed";
/**
* Present when the collapsible begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the collapsible is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
export { index_parts_exports as n, CollapsibleRootDataAttributes_exports as t };
