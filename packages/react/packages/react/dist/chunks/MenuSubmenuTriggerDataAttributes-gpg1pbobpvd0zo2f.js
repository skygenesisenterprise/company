"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import "./reason-parts-obo7xu8zj57hocn5.js";
import { _ as endingStyle$4, b as startingStyle$4, d as popupTransitionStateMapping, g as closed$4, h as anchorHidden$1, m as align$3, u as popupStateMapping, v as open$4, y as side$3 } from "./PopupTree-ent95ennb1dvdap5.js";
import { n as endingStyle$5, r as startingStyle$5 } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { f as popupOpen$1 } from "./element-frweub583y6y33kh.js";
import { n as useMenuPositionerContext } from "./MenuPositionerContext-lrz235snj303xd13.js";
import { A as useContextMenuRootContext, N as useMenuRootContext } from "./MenuSubmenuTrigger-ff3u7w74h4ulsjrz.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/arrow/MenuArrow.mjs
/**
* Displays an element positioned against the menu anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuArrow = /*#__PURE__*/ React$1.forwardRef(function MenuArrow(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { store } = useMenuRootContext();
	const { arrowRef, side, align, arrowUncentered, arrowStyles } = useMenuPositionerContext();
	const state = {
		open: store.useState("open"),
		side,
		align,
		uncentered: arrowUncentered
	};
	return useRenderElement("div", componentProps, {
		ref: [arrowRef, forwardedRef],
		stateAttributesMapping: popupStateMapping,
		state,
		props: {
			style: arrowStyles,
			"aria-hidden": true,
			...elementProps
		}
	});
});
MenuArrow.displayName = "MenuArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/backdrop/MenuBackdrop.mjs
/**
* An overlay displayed beneath the menu popup.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuBackdrop = /*#__PURE__*/ React$1.forwardRef(function MenuBackdrop(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { store } = useMenuRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const transitionStatus = store.useState("transitionStatus");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const contextMenuContext = useContextMenuRootContext();
	const state = {
		open,
		transitionStatus
	};
	return useRenderElement("div", componentProps, {
		ref: contextMenuContext?.backdropRef ? [forwardedRef, contextMenuContext.backdropRef] : forwardedRef,
		state,
		stateAttributesMapping: popupTransitionStateMapping,
		props: [{
			role: "presentation",
			hidden: !mounted,
			style: {
				pointerEvents: lastOpenChangeReason === "trigger-hover" ? "none" : void 0,
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, elementProps]
	});
});
MenuBackdrop.displayName = "MenuBackdrop";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/arrow/MenuArrowDataAttributes.mjs
var MenuArrowDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$2,
	closed: () => closed$3,
	open: () => open$3,
	side: () => side$2,
	uncentered: () => uncentered
});
/**
* Present when the menu popup is open.
*/
const open$3 = open$4;
/**
* Present when the menu popup is closed.
*/
const closed$3 = closed$4;
/**
* Indicates which side the popup is positioned relative to the anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$2 = side$3;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$2 = align$3;
/**
* Present when the menu arrow is uncentered.
*/
const uncentered = "data-uncentered";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/backdrop/MenuBackdropDataAttributes.mjs
var MenuBackdropDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed$2,
	endingStyle: () => endingStyle$3,
	open: () => open$2,
	startingStyle: () => startingStyle$3
});
/**
* Present when the menu is open.
*/
const open$2 = open$4;
/**
* Present when the menu is closed.
*/
const closed$2 = closed$4;
/**
* Present when the menu begins animating in.
*/
const startingStyle$3 = startingStyle$4;
/**
* Present when the menu is animating out.
*/
const endingStyle$3 = endingStyle$4;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicatorDataAttributes.mjs
var MenuCheckboxItemIndicatorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	checked: () => checked$2,
	disabled: () => disabled$5,
	endingStyle: () => endingStyle$2,
	highlighted: () => highlighted$5,
	startingStyle: () => startingStyle$2,
	unchecked: () => unchecked$2
});
/**
* Present when the menu checkbox item is checked.
*/
const checked$2 = "data-checked";
/**
* Present when the menu checkbox item is not checked.
*/
const unchecked$2 = "data-unchecked";
/**
* Present when the menu checkbox item is highlighted.
*/
const highlighted$5 = "data-highlighted";
/**
* Present when the menu checkbox item is disabled.
*/
const disabled$5 = "data-disabled";
/**
* Present when the indicator begins animating in.
*/
const startingStyle$2 = startingStyle$5;
/**
* Present when the indicator is animating out.
*/
const endingStyle$2 = endingStyle$5;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/item/MenuItemDataAttributes.mjs
var MenuItemDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$4,
	highlighted: () => highlighted$4
});
/**
* Present when the menu item is highlighted.
*/
const highlighted$4 = "data-highlighted";
/**
* Present when the menu item is disabled.
*/
const disabled$4 = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/link-item/MenuLinkItemDataAttributes.mjs
var MenuLinkItemDataAttributes_exports = /* @__PURE__ */ __exportAll({ highlighted: () => highlighted$3 });
/**
* Present when the link is highlighted.
*/
const highlighted$3 = "data-highlighted";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/popup/MenuPopupDataAttributes.mjs
var MenuPopupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$1,
	closed: () => closed$1,
	endingStyle: () => endingStyle$1,
	instant: () => instant,
	nested: () => nested$1,
	open: () => open$1,
	side: () => side$1,
	startingStyle: () => startingStyle$1
});
/**
* Present when the menu is open.
*/
const open$1 = open$4;
/**
* Present when the menu is closed.
*/
const closed$1 = closed$4;
/**
* Present when the menu is a submenu.
*/
const nested$1 = "data-nested";
/**
* Present when the menu begins animating in.
*/
const startingStyle$1 = startingStyle$4;
/**
* Present when the menu is animating out.
*/
const endingStyle$1 = endingStyle$4;
/**
* Indicates which side the popup is positioned relative to the anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$1 = side$3;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$1 = align$3;
/**
* Present if animations should be instant.
* @type {'click' | 'dismiss' | 'group' | 'trigger-change'}
*/
const instant = "data-instant";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/positioner/MenuPositionerCssVars.mjs
var MenuPositionerCssVars_exports = /* @__PURE__ */ __exportAll({
	anchorHeight: () => anchorHeight,
	anchorWidth: () => anchorWidth,
	availableHeight: () => availableHeight,
	availableWidth: () => availableWidth,
	positionerHeight: () => positionerHeight,
	positionerWidth: () => positionerWidth,
	transformOrigin: () => transformOrigin
});
/**
* The available width between the anchor and the edge of the viewport.
* @type {number}
*/
const availableWidth = "--available-width";
/**
* The available height between the anchor and the edge of the viewport.
* @type {number}
*/
const availableHeight = "--available-height";
/**
* The anchor's width.
* @type {number}
*/
const anchorWidth = "--anchor-width";
/**
* The anchor's height.
* @type {number}
*/
const anchorHeight = "--anchor-height";
/**
* The coordinates that this element is anchored to. Used for animations and transitions.
* @type {string}
*/
const transformOrigin = "--transform-origin";
/**
* The width of the menu's positioner.
* It is important to set `width` to this value when using CSS to animate size changes.
* @type {number}
*/
const positionerWidth = "--positioner-width";
/**
* The height of the menu's positioner.
* It is important to set `height` to this value when using CSS to animate size changes.
* @type {number}
*/
const positionerHeight = "--positioner-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/positioner/MenuPositionerDataAttributes.mjs
var MenuPositionerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align,
	anchorHidden: () => anchorHidden,
	closed: () => closed,
	nested: () => nested,
	open: () => open,
	side: () => side
});
/**
* Present when the menu popup is open.
*/
const open = open$4;
/**
* Present when the menu popup is closed.
*/
const closed = closed$4;
/**
* Present when the menu is a submenu.
*/
const nested = "data-nested";
/**
* Present when the anchor is hidden.
*/
const anchorHidden = anchorHidden$1;
/**
* Indicates which side the popup is positioned relative to the anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side = side$3;
/**
* Indicates how the popup is aligned relative to the specified side.
* @type {'start' | 'center' | 'end'}
*/
const align = align$3;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-group/MenuRadioGroupDataAttributes.mjs
var MenuRadioGroupDataAttributes_exports = /* @__PURE__ */ __exportAll({ disabled: () => disabled$3 });
/**
* Present when the menu radio group is disabled.
*/
const disabled$3 = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-item/MenuRadioItemDataAttributes.mjs
var MenuRadioItemDataAttributes_exports = /* @__PURE__ */ __exportAll({
	checked: () => checked$1,
	disabled: () => disabled$2,
	highlighted: () => highlighted$2,
	unchecked: () => unchecked$1
});
/**
* Present when the menu radio item is selected.
*/
const checked$1 = "data-checked";
/**
* Present when the menu radio item is not selected.
*/
const unchecked$1 = "data-unchecked";
/**
* Present when the menu radio item is disabled.
*/
const disabled$2 = "data-disabled";
/**
* Present when the menu radio item is highlighted.
*/
const highlighted$2 = "data-highlighted";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-item-indicator/MenuRadioItemIndicatorDataAttributes.mjs
var MenuRadioItemIndicatorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	checked: () => checked,
	disabled: () => disabled$1,
	endingStyle: () => endingStyle,
	highlighted: () => highlighted$1,
	startingStyle: () => startingStyle,
	unchecked: () => unchecked
});
/**
* Present when the menu radio item is selected.
*/
const checked = "data-checked";
/**
* Present when the menu radio item is not selected.
*/
const unchecked = "data-unchecked";
/**
* Present when the menu radio item is highlighted.
*/
const highlighted$1 = "data-highlighted";
/**
* Present when the menu radio item is disabled.
*/
const disabled$1 = "data-disabled";
/**
* Present when the radio indicator begins animating in.
*/
const startingStyle = startingStyle$5;
/**
* Present when the radio indicator is animating out.
*/
const endingStyle = endingStyle$5;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/submenu-trigger/MenuSubmenuTriggerDataAttributes.mjs
var MenuSubmenuTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled,
	highlighted: () => highlighted,
	popupOpen: () => popupOpen
});
/**
* Present when the corresponding submenu is open.
*/
const popupOpen = popupOpen$1;
/**
* Present when the submenu trigger is highlighted.
*/
const highlighted = "data-highlighted";
/**
* Present when the submenu trigger is disabled.
*/
const disabled = "data-disabled";
//#endregion
export { MenuPositionerDataAttributes_exports as a, MenuLinkItemDataAttributes_exports as c, MenuBackdropDataAttributes_exports as d, MenuArrowDataAttributes_exports as f, MenuRadioGroupDataAttributes_exports as i, MenuItemDataAttributes_exports as l, MenuArrow as m, MenuRadioItemIndicatorDataAttributes_exports as n, MenuPositionerCssVars_exports as o, MenuBackdrop as p, MenuRadioItemDataAttributes_exports as r, MenuPopupDataAttributes_exports as s, MenuSubmenuTriggerDataAttributes_exports as t, MenuCheckboxItemIndicatorDataAttributes_exports as u };
