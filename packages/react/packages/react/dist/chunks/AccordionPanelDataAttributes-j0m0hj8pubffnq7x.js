"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { a as resolveStyle, l as warn, n as useRenderElement, o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { n as endingStyle$1, r as startingStyle$1, t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as resolveRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import { c as useCollapsibleRoot, n as collapsibleOpenStateMapping, o as CollapsibleRootContext, r as triggerOpenStateMapping, s as useCollapsibleRootContext, t as useCollapsiblePanel } from "./useCollapsiblePanel-dwc6cp6o70sp4ruu.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/root/AccordionRootContext.mjs
const AccordionRootContext = /*#__PURE__*/ React$1.createContext(void 0);
AccordionRootContext.displayName = "AccordionRootContext";
function useAccordionRootContext() {
	const context = React$1.useContext(AccordionRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(10, "AccordionRootContext is missing. Accordion parts must be placed within <Accordion.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/root/AccordionRoot.mjs
const rootStateAttributesMapping = { value: () => null };
/**
* Groups all parts of the accordion.
* Renders a `<div>` element.
*
* Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
*/
const AccordionRoot = /*#__PURE__*/ React$1.forwardRef(function AccordionRoot(componentProps, forwardedRef) {
	const { render, className, disabled = false, hiddenUntilFound: hiddenUntilFoundProp, keepMounted: keepMountedProp, loopFocus, onValueChange, multiple = false, orientation = "vertical", value: valueProp, defaultValue: defaultValueProp, style, ...elementProps } = componentProps;
	const defaultValue = defaultValueProp ?? EMPTY_ARRAY;
	React$1.useEffect(() => {
		if (hiddenUntilFoundProp && keepMountedProp === false) warn("The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed.");
	}, [hiddenUntilFoundProp, keepMountedProp]);
	const accordionItemRefs = React$1.useRef([]);
	const [value, setValue] = useControlled({
		controlled: valueProp,
		default: defaultValue,
		name: "Accordion",
		state: "value"
	});
	const handleValueChange = useStableCallback((newValue, nextOpen, details) => {
		let nextValue;
		if (!multiple) nextValue = value[0] === newValue ? [] : [newValue];
		else if (nextOpen) nextValue = [...value, newValue];
		else nextValue = value.filter((v) => v !== newValue);
		onValueChange?.(nextValue, details);
		if (details.isCanceled) return;
		setValue(nextValue);
	});
	const state = React$1.useMemo(() => ({
		value,
		disabled,
		orientation
	}), [
		value,
		disabled,
		orientation
	]);
	const contextValue = React$1.useMemo(() => ({
		disabled,
		handleValueChange,
		hiddenUntilFound: hiddenUntilFoundProp ?? false,
		keepMounted: keepMountedProp ?? false,
		state,
		value
	}), [
		disabled,
		handleValueChange,
		hiddenUntilFoundProp,
		keepMountedProp,
		state,
		value
	]);
	const element = useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: rootStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(AccordionRootContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ jsx(CompositeList, {
			elementsRef: accordionItemRefs,
			children: element
		})
	});
});
AccordionRoot.displayName = "AccordionRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/item/AccordionItemContext.mjs
const AccordionItemContext = /*#__PURE__*/ React$1.createContext(void 0);
AccordionItemContext.displayName = "AccordionItemContext";
function useAccordionItemContext() {
	const context = React$1.useContext(AccordionItemContext);
	if (context === void 0) throw new Error(formatErrorMessage(9, "AccordionItemContext is missing. Accordion parts must be placed within <Accordion.Item>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/item/AccordionItemDataAttributes.mjs
var AccordionItemDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$4,
	index: () => index$3,
	open: () => open$2
});
/**
* Indicates the index of the accordion item.
* @type {number}
*/
const index$3 = "data-index";
/**
* Present when the accordion item is disabled.
*/
const disabled$4 = "data-disabled";
/**
* Present when the accordion item is open.
*/
const open$2 = "data-open";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/item/stateAttributesMapping.mjs
const accordionStateAttributesMapping = {
	...collapsibleOpenStateMapping,
	index: (value) => ({ [index$3]: String(value) }),
	...transitionStatusMapping,
	value: () => null
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/item/AccordionItem.mjs
/**
* Groups an accordion header with the corresponding panel.
* Renders a `<div>` element.
*
* Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
*/
const AccordionItem = /*#__PURE__*/ React$1.forwardRef(function AccordionItem(componentProps, forwardedRef) {
	const { className, disabled: disabledProp = false, onOpenChange: onOpenChangeProp, render, value: valueProp, style, ...elementProps } = componentProps;
	const { ref: listItemRef, index } = useCompositeListItem();
	const { disabled: contextDisabled, handleValueChange, state: rootState, value: openValues } = useAccordionRootContext();
	const fallbackValue = useBaseUiId();
	const value = valueProp ?? fallbackValue;
	const disabled = disabledProp || contextDisabled;
	const isOpen = openValues.includes(value);
	const onOpenChange = useStableCallback((nextOpen, eventDetails) => {
		onOpenChangeProp?.(nextOpen, eventDetails);
		if (eventDetails.isCanceled) return;
		handleValueChange(value, nextOpen, eventDetails);
	});
	const collapsible = useCollapsibleRoot({
		open: isOpen,
		onOpenChange,
		disabled
	});
	const state = React$1.useMemo(() => ({
		...rootState,
		hidden: !isOpen && !collapsible.mounted,
		index,
		disabled,
		open: isOpen
	}), [
		collapsible.mounted,
		disabled,
		index,
		isOpen,
		rootState
	]);
	const defaultTriggerId = useBaseUiId();
	const [registeredTriggerId, setTriggerId] = React$1.useState();
	const triggerId = registeredTriggerId === null ? void 0 : registeredTriggerId ?? defaultTriggerId;
	const accordionItemContext = React$1.useMemo(() => ({
		defaultTriggerId,
		open: isOpen,
		state,
		setTriggerId,
		triggerId
	}), [
		defaultTriggerId,
		isOpen,
		state,
		setTriggerId,
		triggerId
	]);
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [forwardedRef, listItemRef],
		props: elementProps,
		stateAttributesMapping: accordionStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(CollapsibleRootContext.Provider, {
		value: collapsible,
		children: /*#__PURE__*/ jsx(AccordionItemContext.Provider, {
			value: accordionItemContext,
			children: element
		})
	});
});
AccordionItem.displayName = "AccordionItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/header/AccordionHeader.mjs
/**
* A heading that labels the corresponding panel.
* Renders an `<h3>` element.
*
* Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
*/
const AccordionHeader = /*#__PURE__*/ React$1.forwardRef(function AccordionHeader(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { state } = useAccordionItemContext();
	return useRenderElement("h3", componentProps, {
		state,
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: accordionStateAttributesMapping
	});
});
AccordionHeader.displayName = "AccordionHeader";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/trigger/AccordionTrigger.mjs
const stateAttributesMapping = {
	...accordionStateAttributesMapping,
	...triggerOpenStateMapping
};
/**
* A button that opens and closes the corresponding panel.
* Renders a `<button>` element.
*
* Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
*/
const AccordionTrigger = /*#__PURE__*/ React$1.forwardRef(function AccordionTrigger(componentProps, forwardedRef) {
	const { disabled: disabledProp, className, id: idProp, render, nativeButton = true, style, ...elementProps } = componentProps;
	const { panelId, open, handleTrigger, disabled: contextDisabled } = useCollapsibleRootContext();
	const disabled = disabledProp || contextDisabled;
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const { defaultTriggerId, state, setTriggerId } = useAccordionItemContext();
	const id = resolveRenderedId({
		id: idProp || void 0,
		render
	}, defaultTriggerId) || void 0;
	const registeredId = id === defaultTriggerId ? void 0 : id ?? null;
	useIsoLayoutEffect(() => {
		setTriggerId((currentId) => {
			if (registeredId !== void 0) return registeredId;
			return currentId === null ? void 0 : currentId;
		});
		return () => {
			setTriggerId((currentId) => currentId === registeredId ? null : currentId);
		};
	}, [registeredId, setTriggerId]);
	const props = {
		"aria-controls": open ? panelId : void 0,
		"aria-expanded": open,
		id,
		onClick: handleTrigger
	};
	return useRenderElement("button", componentProps, {
		state: {
			...state,
			disabled
		},
		ref: [forwardedRef, buttonRef],
		props: [
			props,
			elementProps,
			getButtonProps
		],
		stateAttributesMapping
	});
});
AccordionTrigger.displayName = "AccordionTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/panel/AccordionPanelCssVars.mjs
var AccordionPanelCssVars_exports = /* @__PURE__ */ __exportAll({
	accordionPanelHeight: () => accordionPanelHeight,
	accordionPanelWidth: () => accordionPanelWidth
});
/**
* The accordion panel's height.
* @type {number}
*/
const accordionPanelHeight = "--accordion-panel-height";
/**
* The accordion panel's width.
* @type {number}
*/
const accordionPanelWidth = "--accordion-panel-width";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/panel/AccordionPanel.mjs
/**
* A collapsible panel with the accordion item contents.
* Renders a `<div>` element.
*
* Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
*/
const AccordionPanel = /*#__PURE__*/ React$1.forwardRef(function AccordionPanel(componentProps, forwardedRef) {
	const { className, hiddenUntilFound: hiddenUntilFoundProp, keepMounted: keepMountedProp, id: idProp, render, style, ...elementProps } = componentProps;
	const { hiddenUntilFound: contextHiddenUntilFound, keepMounted: contextKeepMounted } = useAccordionRootContext();
	const hiddenUntilFound = hiddenUntilFoundProp ?? contextHiddenUntilFound;
	React$1.useEffect(() => {
		if (keepMountedProp === false && hiddenUntilFound) warn("The `keepMounted={false}` prop on an `Accordion.Panel` is ignored when `hiddenUntilFound` is enabled on the panel or root, since the panel must remain mounted while closed.");
	}, [hiddenUntilFound, keepMountedProp]);
	const { height, props, ref, shouldPreventOpenAnimation, shouldRender, transitionStatus: panelTransitionStatus, width } = useCollapsiblePanel({
		externalRef: forwardedRef,
		hiddenUntilFound,
		id: idProp,
		keepMounted: keepMountedProp ?? contextKeepMounted
	});
	const { state, triggerId } = useAccordionItemContext();
	const panelState = {
		...state,
		transitionStatus: panelTransitionStatus
	};
	const resolvedStyle = resolveStyle(style, panelState);
	const element = useRenderElement("div", {
		...componentProps,
		style: void 0
	}, {
		state: panelState,
		ref,
		props: [
			props,
			{
				"aria-labelledby": triggerId,
				role: "region",
				style: {
					[accordionPanelHeight]: height === void 0 ? "auto" : `${height}px`,
					[accordionPanelWidth]: width === void 0 ? "auto" : `${width}px`
				}
			},
			elementProps,
			resolvedStyle ? { style: resolvedStyle } : void 0,
			shouldPreventOpenAnimation ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: accordionStateAttributesMapping
	});
	return shouldRender ? element : null;
});
AccordionPanel.displayName = "AccordionPanel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Header: () => AccordionHeader,
	Item: () => AccordionItem,
	Panel: () => AccordionPanel,
	Root: () => AccordionRoot,
	Trigger: () => AccordionTrigger
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/root/AccordionRootDataAttributes.mjs
var AccordionRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$3,
	orientation: () => orientation$1
});
/**
* Present when the accordion is disabled.
*/
const disabled$3 = "data-disabled";
/**
* Indicates the orientation of the accordion.
*/
const orientation$1 = "data-orientation";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/header/AccordionHeaderDataAttributes.mjs
var AccordionHeaderDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$2,
	index: () => index$2,
	open: () => open$1
});
/**
* Indicates the index of the accordion item.
* @type {number}
*/
const index$2 = "data-index";
/**
* Present when the accordion item is disabled.
*/
const disabled$2 = "data-disabled";
/**
* Present when the accordion item is open.
*/
const open$1 = "data-open";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/trigger/AccordionTriggerDataAttributes.mjs
var AccordionTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$1,
	index: () => index$1,
	panelOpen: () => panelOpen
});
/**
* Indicates the index of the accordion item.
* @type {number}
*/
const index$1 = "data-index";
/**
* Present when the accordion panel is open.
*/
const panelOpen = "data-panel-open";
/**
* Present when the trigger or its accordion item is disabled.
*/
const disabled$1 = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/accordion/panel/AccordionPanelDataAttributes.mjs
var AccordionPanelDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	endingStyle: () => endingStyle,
	index: () => index,
	open: () => open,
	orientation: () => orientation,
	startingStyle: () => startingStyle
});
/**
* Indicates the index of the accordion item.
* @type {number}
*/
const index = "data-index";
/**
* Present when the accordion panel is open.
*/
const open = "data-open";
/**
* Indicates the orientation of the accordion.
*/
const orientation = "data-orientation";
/**
* Present when the accordion item is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the panel begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the panel is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
export { index_parts_exports as a, AccordionRootDataAttributes_exports as i, AccordionTriggerDataAttributes_exports as n, AccordionPanelCssVars_exports as o, AccordionHeaderDataAttributes_exports as r, AccordionItemDataAttributes_exports as s, AccordionPanelDataAttributes_exports as t };
