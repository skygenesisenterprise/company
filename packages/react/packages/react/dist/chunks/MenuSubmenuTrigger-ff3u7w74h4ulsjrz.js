"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, f as useMergedRefs, i as mergeProps, l as warn, n as useRenderElement, o as EMPTY_ARRAY, p as useRefWithInit, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { c as DROPDOWN_COLLISION_AVOIDANCE, t as FloatingPortal, u as POPUP_COLLISION_AVOIDANCE, v as voiceOver, y as fastComponent } from "./FloatingPortal-d8c52g07ivt3o0jk.js";
import { n as useIsoLayoutEffect, t as SafeReact } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { C as getParentNode, D as isLastTraversableNode, E as isHTMLElement } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { H as getTarget, P as webkit, R as mac, v as isElementDisabled } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useTimeout, t as Timeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { E as pointer, L as createChangeEventDetails, R as createGenericEventDetails, b as keyboard, k as siblingOpen, u as focusOut, w as none, y as itemPress } from "./reason-parts-obo7xu8zj57hocn5.js";
import { c as PopupTreeRegistry, d as popupTransitionStateMapping, n as PopupTreeContext, p as triggerOpenStateMapping, r as PopupTreeNode } from "./PopupTree-ent95ennb1dvdap5.js";
import { t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { n as useDismiss } from "./useUnmountAfterClose-irlr5i9we0sxhsc2.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { n as useAnimationsFinished, t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { a as getPressPopupInstantType, c as FOCUSABLE_POPUP_PROPS, f as useTriggerRegistration, g as usePopupRootWithPopupId, n as createInitialPopupStoreState, p as renderPopupRootChildren, r as createPopupStoreContext, s as popupStoreSelectors, t as BasePopupStore, u as usePopupInteractionProps } from "./store-kp2s9gx06xnhzdb9.js";
import { t as NullStore } from "./NullStore-jpzm0n52dc7aqeil.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { i as safePolygon, n as useHoverTriggerInteraction, t as useHoverPopupInteraction } from "./useHoverPopupInteraction-jjbr5zuino1aynt7.js";
import { n as getDisabledMountTransitionStyles } from "./usePositioner-en8f5abwv9w07ujw.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { t as usePopupPositioner } from "./popupPositioner-cusxdoodfdrw681w.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { n as useRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { r as dispatchClickWithModifiers, t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { i as useOpenInteractionType, r as InternalBackdrop, t as FloatingFocusManager } from "./FloatingFocusManager-girr3zz84qg8vyqa.js";
import { o as useListNavigation, t as getHighlightReason } from "./getHighlightReason-i10as0lqmi23wtel.js";
import { t as useClick } from "./useClick-fl9gnoto3gtcjfa1.js";
import { t as usePopupTypeahead } from "./usePopupTypeahead-hdbk7t2coq1rpqq6.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { t as useAnchoredPopupScrollLock } from "./useAnchoredPopupScrollLock-k3w5w4bxrflgrjio.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import { n as useToolbarRootContext } from "./ToolbarRootContext-nhrxil3uz8i24qet.js";
import { a as COMPOSITE_KEYS } from "./composite-ivi5uppuu8jt1m2q.js";
import { n as useMenuPositionerContext, t as MenuPositionerContext } from "./MenuPositionerContext-lrz235snj303xd13.js";
import { n as getMenuTreeEvents, t as MenubarContext } from "./MenubarContext-frmk44n8ur6e3vww.js";
import { t as resolvePopupLabel } from "./resolvePopupLabel-jl0rg9v34e505m6s.js";
import { t as useTriggerSwitchTransition } from "./useTriggerSwitchTransition-k9888xbh42uf95q0.js";
import { t as isKeyboardOpen } from "./isKeyboardOpen-kmxrfvbr20l7ofcx.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
const MenuRootContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuRootContext.displayName = "MenuRootContext";
const MenuDisabledContext = /*#__PURE__*/ React$1.createContext(false);
MenuDisabledContext.displayName = "MenuDisabledContext";
function useMenuRootContext(optional) {
	const context = React$1.useContext(MenuRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(36, "MenuRootContext is missing. Menu parts must be placed within <Menu.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
const ContextMenuRootContext = /*#__PURE__*/ React$1.createContext(void 0);
ContextMenuRootContext.displayName = "ContextMenuRootContext";
function useContextMenuRootContext(optional = true) {
	const context = React$1.useContext(ContextMenuRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(25, "ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterContext.mjs
/**
* The filter implementation that a filterable root hands to the parts below it. Only the roots
* `Menu.FilterProvider` renders import it, so a plain menu never bundles it. Parts whose whole
* structure differs are swapped as components; parts that only register with the filter call an
* injected hook, so a menu that never renders them doesn't bundle a second implementation.
*/
/** Static below a filter root: the implementation never changes, so subscribers never re-render. */
const MenuFilterImplContext = /*#__PURE__*/ React$1.createContext(null);
MenuFilterImplContext.displayName = "MenuFilterImplContext";
/**
* The filter implementation when the menu this part belongs to is filterable, otherwise `null`.
* `virtualFocus` marks a filter root; a plain `Menu.Root` never sets it. The result is fixed for
* a mounted part: a filter root can't appear above it without remounting it.
*/
function useMenuFilterImpl(scope = "root") {
	const impl = React$1.useContext(MenuFilterImplContext);
	const root = React$1.useContext(MenuRootContext);
	if (impl === null || root === void 0) return null;
	return (scope === "submenu-trigger" ? root.virtualFocus || root.parentVirtualFocus : root.virtualFocus) ? impl : null;
}
/**
* Throws unless the menu this part renders in is filterable, naming the part and the provider.
*/
function useMenuFilterPart(part) {
	if (useMenuFilterImpl() === null) throw new Error(formatErrorMessage(104, part, "<Menu.%s> must be placed in a menu wrapped in <Menu.FilterProvider>. It reads the filter query and the matching items from the provider, which a plain menu does not have. Wrap the <Menu.Root> or <Menu.SubmenuRoot> it belongs to in <Menu.FilterProvider>. See https://base-ui.com/react/components/menu#filtering"));
}
const UNFILTERED = {
	visible: true,
	ref: null
};
function useUnfilteredItem() {
	return UNFILTERED;
}
/**
* Registers an item part with the filter of the menu it belongs to. A plain menu's items are
* always visible.
*/
function useMenuFilterItem(props, forwardedRef, scope = "root") {
	const impl = useMenuFilterImpl(scope);
	const item = ((scope === "submenu-trigger" ? impl?.useSubmenuTrigger : impl?.useItem) ?? useUnfilteredItem)({
		label: props.label,
		children: props.children,
		render: props.render
	});
	const ref = useMergedRefs(forwardedRef, item.ref);
	return {
		visible: item.visible,
		ref,
		props: item.props
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemContext.mjs
const MenuCheckboxItemContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuCheckboxItemContext.displayName = "MenuCheckboxItemContext";
function useMenuCheckboxItemContext() {
	const context = React$1.useContext(MenuCheckboxItemContext);
	if (context === void 0) throw new Error(formatErrorMessage(30, "MenuCheckboxItemContext is missing. MenuCheckboxItem parts must be placed within <Menu.CheckboxItem>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function preventMouseDownDefault(event) {
	event.preventDefault();
}
/**
* Returns common props shared by all menu item types.
* This hook extracts the shared logic for id, role, tabIndex, and interaction handlers.
*/
function useMenuItemCommonProps(params) {
	const { closeOnClick, highlighted, id, itemRef, isSubmenuTrigger } = params;
	const rootContext = useMenuRootContext();
	const contextMenuContext = useContextMenuRootContext(true);
	const { store } = rootContext;
	const virtualFocus = isSubmenuTrigger ? rootContext.parentVirtualFocus : rootContext.virtualFocus;
	const listStore = isSubmenuTrigger && rootContext.parent.type === "menu" ? rootContext.parent.store : store;
	const ariaSelected = listStore.useState("webkitAriaSelected", highlighted);
	const nodeId = listStore.useState("popupNodeId");
	const typingRef = listStore.context.typingRef;
	const menuEvents = getMenuTreeEvents(store.useState("popupTree"));
	const highlightedWhileOpen = store.useState("highlightedWhileOpen", highlighted);
	return {
		id,
		role: "menuitem",
		tabIndex: !virtualFocus && highlightedWhileOpen ? 0 : -1,
		"aria-selected": ariaSelected,
		onMouseDown: virtualFocus ? preventMouseDownDefault : void 0,
		onKeyDown(event) {
			if (event.key === " " && typingRef.current) event.preventDefault();
		},
		onMouseMove(event) {
			if (!nodeId) return;
			menuEvents.emit("nodeItemHover", {
				nodeId,
				target: event.currentTarget
			});
		},
		onClick(event) {
			if (closeOnClick) menuEvents.emit("treeClose", {
				domEvent: event.nativeEvent,
				reason: itemPress
			});
		},
		onMouseUp(event) {
			if (contextMenuContext) {
				const initialCursorPoint = contextMenuContext.initialCursorPointRef.current;
				contextMenuContext.initialCursorPointRef.current = null;
				if (initialCursorPoint && Math.abs(event.clientX - initialCursorPoint.x) <= 1 && Math.abs(event.clientY - initialCursorPoint.y) <= 1) return;
				if (!mac && event.button === 2) return;
			}
			if (itemRef.current && !isSubmenuTrigger && store.context.allowMouseUpTriggerRef.current && (!contextMenuContext || event.button === 2)) {
				if (!virtualFocus) itemRef.current.focus({ preventScroll: true });
				dispatchClickWithModifiers(itemRef.current, event, {
					detail: 1,
					pointerType: "mouse"
				});
			}
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/item/useMenuItem.mjs
function useMenuItem(params) {
	const { closeOnClick, disabled, highlighted, id, nativeButton, isSubmenuTrigger } = params;
	const itemRef = React$1.useRef(null);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled: true,
		native: nativeButton,
		composite: true
	});
	const commonProps = useMenuItemCommonProps({
		closeOnClick,
		highlighted,
		id,
		itemRef,
		isSubmenuTrigger
	});
	function getItemProps(externalProps) {
		return mergeProps(commonProps, externalProps, getButtonProps);
	}
	return {
		getItemProps,
		itemRef: useMergedRefs(itemRef, buttonRef)
	};
}
/**
* `useMenuItem` for an item of the nearest menu, with the list registration and store state every
* such item needs.
*/
function useRegularMenuItem(params, forwardedRef) {
	const { store } = useMenuRootContext();
	const listItem = useCompositeListItem({
		guess: true,
		label: params.label
	});
	const id = useBaseUiId(params.id);
	const rootDisabled = store.useState("disabled");
	const highlighted = store.useState("isActive", listItem.index);
	const itemProps = store.useState("itemProps");
	const disabled = params.disabled || rootDisabled;
	const { getItemProps, itemRef } = useMenuItem({
		closeOnClick: params.closeOnClick,
		disabled,
		highlighted,
		id,
		nativeButton: params.nativeButton
	});
	return {
		disabled,
		highlighted,
		itemProps,
		getItemProps,
		ref: [
			itemRef,
			forwardedRef,
			listItem.ref
		]
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemDataAttributes.mjs
var MenuCheckboxItemDataAttributes_exports = /* @__PURE__ */ __exportAll({
	checked: () => checked,
	disabled: () => disabled,
	highlighted: () => highlighted,
	unchecked: () => unchecked
});
/**
* Present when the menu checkbox item is checked.
*/
const checked = "data-checked";
/**
* Present when the menu checkbox item is not checked.
*/
const unchecked = "data-unchecked";
/**
* Present when the menu checkbox item is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the menu checkbox item is highlighted.
*/
const highlighted = "data-highlighted";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/utils/stateAttributesMapping.mjs
const itemMapping = {
	checked(value) {
		if (value) return { [checked]: "" };
		return { [unchecked]: "" };
	},
	...transitionStatusMapping
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItem.mjs
const MenuCheckboxItemPlain = /*#__PURE__*/ React$1.forwardRef(function MenuCheckboxItemPlain(componentProps, forwardedRef) {
	const { render, className, id: idProp, label, nativeButton = false, disabled: disabledProp = false, closeOnClick = false, checked = false, onCheckedChange, style, ...elementProps } = componentProps;
	const { disabled, highlighted, itemProps, getItemProps, ref } = useRegularMenuItem({
		label,
		id: idProp,
		disabled: disabledProp,
		closeOnClick,
		nativeButton
	}, forwardedRef);
	const state = React$1.useMemo(() => ({
		disabled,
		highlighted,
		checked
	}), [
		disabled,
		highlighted,
		checked
	]);
	function handleClick(event) {
		const details = createChangeEventDetails(itemPress, event.nativeEvent, void 0, { preventUnmountOnClose: NOOP });
		onCheckedChange?.(!checked, details);
	}
	const element = useRenderElement("div", componentProps, {
		state,
		stateAttributesMapping: itemMapping,
		props: [
			itemProps,
			{
				role: "menuitemcheckbox",
				"aria-checked": checked,
				onClick: handleClick
			},
			elementProps,
			getItemProps
		],
		ref
	});
	return /*#__PURE__*/ jsx(MenuCheckboxItemContext.Provider, {
		value: state,
		children: element
	});
});
MenuCheckboxItemPlain.displayName = "MenuCheckboxItemPlain";
const MenuCheckboxItem = /*#__PURE__*/ React$1.forwardRef(function MenuCheckboxItem(props, forwardedRef) {
	const { checked: checkedProp, defaultChecked, onCheckedChange, ...plainProps } = props;
	const [checked, setChecked] = useControlled({
		controlled: checkedProp,
		default: defaultChecked ?? false,
		name: "MenuCheckboxItem",
		state: "checked"
	});
	const filterItem = useMenuFilterItem(props, forwardedRef);
	function handleCheckedChange(nextChecked, eventDetails) {
		onCheckedChange?.(nextChecked, eventDetails);
		if (!eventDetails.isCanceled) setChecked(nextChecked);
	}
	if (!filterItem.visible) return null;
	return /*#__PURE__*/ jsx(MenuCheckboxItemPlain, {
		...plainProps,
		checked,
		onCheckedChange: handleCheckedChange,
		ref: filterItem.ref
	});
});
MenuCheckboxItem.displayName = "MenuCheckboxItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/utils/useMenuItemIndicator.mjs
/**
* Renders the indicator of a checkbox or radio item, keeping it mounted until its exit
* transition finishes.
*/
function useMenuItemIndicator(componentProps, forwardedRef, item) {
	const { render, className, style, keepMounted = false, ...elementProps } = componentProps;
	const indicatorRef = React$1.useRef(null);
	const { transitionStatus, mounted, setMounted } = useTransitionStatus(item.checked);
	useOpenChangeComplete({
		batch: true,
		enabled: !item.checked,
		open: item.checked,
		ref: indicatorRef,
		onComplete() {
			if (!item.checked) setMounted(false);
		}
	});
	const state = {
		checked: item.checked,
		disabled: item.disabled,
		highlighted: item.highlighted,
		transitionStatus
	};
	return useRenderElement("span", componentProps, {
		state,
		ref: [forwardedRef, indicatorRef],
		stateAttributesMapping: itemMapping,
		props: {
			"aria-hidden": true,
			...elementProps
		},
		enabled: keepMounted || mounted
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicator.mjs
/**
* Indicates whether the checkbox item is ticked.
* Renders a `<span>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuCheckboxItemIndicator = /*#__PURE__*/ React$1.forwardRef(function MenuCheckboxItemIndicator(componentProps, forwardedRef) {
	return useMenuItemIndicator(componentProps, forwardedRef, useMenuCheckboxItemContext());
});
MenuCheckboxItemIndicator.displayName = "MenuCheckboxItemIndicator";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/group/MenuGroupContext.mjs
const MenuGroupContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuGroupContext.displayName = "MenuGroupContext";
function useMenuGroupRootContext() {
	const context = React$1.useContext(MenuGroupContext);
	if (context === void 0) throw new Error(formatErrorMessage(31, "MenuGroupContext is missing. Menu group parts must be used within <Menu.Group> or <Menu.RadioGroup>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/group/MenuGroup.mjs
/**
* @internal
*/
const MenuGroupPlain = /*#__PURE__*/ React$1.forwardRef(function MenuGroupPlain(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const [labelId, setLabelId] = React$1.useState(void 0);
	const element = useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: {
			role: "group",
			"aria-labelledby": labelId,
			...elementProps
		}
	});
	return /*#__PURE__*/ jsx(MenuGroupContext.Provider, {
		value: setLabelId,
		children: element
	});
});
MenuGroupPlain.displayName = "MenuGroupPlain";
const MenuGroup = /*#__PURE__*/ React$1.forwardRef(function MenuGroup(props, forwardedRef) {
	const Group = useMenuFilterImpl()?.Group ?? MenuGroupPlain;
	return /*#__PURE__*/ jsx(Group, {
		...props,
		ref: forwardedRef
	});
});
MenuGroup.displayName = "MenuGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/group-label/MenuGroupLabel.mjs
/**
* An accessible label that is automatically associated with its parent group.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuGroupLabel = /*#__PURE__*/ React$1.forwardRef(function MenuGroupLabel(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const setLabelId = useMenuGroupRootContext();
	const id = useRegisteredLabelId(componentProps, setLabelId);
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: {
			id,
			"aria-hidden": true,
			...elementProps
		}
	});
});
MenuGroupLabel.displayName = "MenuGroupLabel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/item/MenuItem.mjs
const MenuItemPlain = /*#__PURE__*/ React$1.forwardRef(function MenuItemPlain(componentProps, forwardedRef) {
	const { render, className, id: idProp, label, nativeButton = false, disabled: disabledProp = false, closeOnClick = true, style, ...elementProps } = componentProps;
	const { disabled, highlighted, itemProps, getItemProps, ref } = useRegularMenuItem({
		label,
		id: idProp,
		disabled: disabledProp,
		closeOnClick,
		nativeButton
	}, forwardedRef);
	return useRenderElement("div", componentProps, {
		state: {
			disabled,
			highlighted
		},
		props: [
			itemProps,
			elementProps,
			getItemProps
		],
		ref
	});
});
MenuItemPlain.displayName = "MenuItemPlain";
const MenuItem = /*#__PURE__*/ React$1.forwardRef(function MenuItem(props, forwardedRef) {
	const filterItem = useMenuFilterItem(props, forwardedRef);
	if (!filterItem.visible) return null;
	return /*#__PURE__*/ jsx(MenuItemPlain, {
		...props,
		ref: filterItem.ref
	});
});
MenuItem.displayName = "MenuItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/link-item/MenuLinkItem.mjs
const MenuLinkItemPlain = /*#__PURE__*/ React$1.forwardRef(function MenuLinkItemPlain(componentProps, forwardedRef) {
	const { render, className, id: idProp, label, closeOnClick = false, style, ...elementProps } = componentProps;
	const { store } = useMenuRootContext();
	const linkRef = React$1.useRef(null);
	const listItem = useCompositeListItem({
		guess: true,
		label
	});
	const id = useBaseUiId(idProp);
	const highlighted = store.useState("isActive", listItem.index);
	const itemProps = store.useState("itemProps");
	const { getButtonProps, buttonRef } = useButton({
		native: false,
		composite: true
	});
	const commonProps = useMenuItemCommonProps({
		closeOnClick,
		highlighted,
		id,
		itemRef: linkRef
	});
	function getItemProps(externalProps) {
		return mergeProps(commonProps, externalProps, getButtonProps);
	}
	return useRenderElement("a", componentProps, {
		state: { highlighted },
		props: [
			itemProps,
			elementProps,
			getItemProps
		],
		ref: [
			linkRef,
			buttonRef,
			forwardedRef,
			listItem.ref
		]
	});
});
MenuLinkItemPlain.displayName = "MenuLinkItemPlain";
const MenuLinkItem = /*#__PURE__*/ React$1.forwardRef(function MenuLinkItem(props, forwardedRef) {
	const filterItem = useMenuFilterItem(props, forwardedRef);
	if (!filterItem.visible) return null;
	return /*#__PURE__*/ jsx(MenuLinkItemPlain, {
		...props,
		ref: filterItem.ref
	});
});
MenuLinkItem.displayName = "MenuLinkItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
const MenuSubmenuRootContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuSubmenuRootContext.displayName = "MenuSubmenuRootContext";
function useMenuSubmenuRootContext() {
	return React$1.useContext(MenuSubmenuRootContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
/**
* @internal
*/
const MenuPopupPlain = /*#__PURE__*/ React$1.forwardRef(function MenuPopupPlain(componentProps, forwardedRef) {
	const { render, className, style, finalFocus, id: idProp, initialFocus: initialFocusProp, ...elementProps } = componentProps;
	const { store, generatedPopupId, setRenderedPopupId, virtualFocus, orientation } = useMenuRootContext();
	const inheritedSubmenuRootContext = useMenuSubmenuRootContext();
	const { side, align } = useMenuPositionerContext();
	const insideToolbar = useToolbarRootContext(true) != null;
	const open = store.useState("open");
	const transitionStatus = store.useState("transitionStatus");
	const popupProps = store.useState("popupProps");
	const mounted = store.useState("mounted");
	const instantType = store.useState("instantType");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const parent = store.useState("parent");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const rootId = store.useState("rootId");
	const floatingTreeRoot = store.useState("popupTree");
	const closeDelay = store.useState("closeDelay");
	const hoverEnabled = store.useState("hoverEnabled");
	const disabled = store.useState("disabled");
	const openMethod = store.useState("openMethod");
	const activeTriggerId = store.useState("activeTriggerId");
	const listElement = store.useState("listElement");
	const [id, registerIdRef] = useRenderedId(componentProps, generatedPopupId, setRenderedPopupId);
	const ariaLabelledBy = resolvePopupLabel(componentProps, activeTriggerElement, activeTriggerId);
	const submenuRootContext = parent.type === "menu" ? inheritedSubmenuRootContext : void 0;
	const isContextMenu = parent.type === "context-menu";
	let initialFocus = initialFocusProp ?? parent.type !== "menu";
	if (initialFocusProp === void 0 && listElement && parent.type !== "menu") initialFocus = () => {
		if (store.state.activeIndex !== null) return false;
		return listElement;
	};
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	React$1.useEffect(() => {
		function handleClose(event) {
			store.setOpen(false, createChangeEventDetails(event.reason, event.domEvent));
		}
		const menuEvents = getMenuTreeEvents(floatingTreeRoot);
		menuEvents.on("treeClose", handleClose);
		return () => {
			menuEvents.off("treeClose", handleClose);
		};
	}, [floatingTreeRoot, store]);
	useHoverPopupInteraction(store, {
		enabled: hoverEnabled && !disabled && !isContextMenu && parent.type !== "menubar",
		closeDelay
	});
	const setPopupElement = store.useStateSetter("popupElement");
	const { parentVirtualFocusRef, handleFocus } = (React$1.useContext(MenuFilterImplContext)?.useParentHandoff ?? useNoParentHandoff)(store, parent, open, virtualFocus);
	const state = {
		transitionStatus,
		side,
		align,
		open,
		nested: parent.type === "menu",
		instant: instantType
	};
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			store.context.popupRef,
			setPopupElement,
			registerIdRef
		],
		stateAttributesMapping: popupTransitionStateMapping,
		props: [
			popupProps,
			{
				id,
				...listElement ? { role: "presentation" } : {
					role: "menu",
					"aria-orientation": orientation === "horizontal" ? "horizontal" : void 0,
					"aria-labelledby": ariaLabelledBy
				},
				onKeyDown(event) {
					submenuRootContext?.onPopupKeyDown?.(event);
					if (insideToolbar && COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
				},
				onFocus: handleFocus
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps,
			{ "data-rootownerid": rootId }
		]
	});
	const returnFocus = parent.type === void 0 || isContextMenu || activeTriggerElement != null || parent.type === "menubar" && lastOpenChangeReason !== "outside-press";
	const dynamicReturnFocus = submenuRootContext?.getReturnElement ?? parentVirtualFocusRef;
	return /*#__PURE__*/ jsx(FloatingFocusManager, {
		store,
		openInteractionType: openMethod,
		modal: isContextMenu,
		disabled: !mounted,
		returnFocus: finalFocus ?? dynamicReturnFocus ?? returnFocus,
		explicitReturnFocus: finalFocus === void 0 && dynamicReturnFocus ? false : void 0,
		initialFocus,
		restoreFocus: true,
		getInsideElements: parent.type === void 0 ? () => [store.context.beforeTriggerFocusGuardRef.current] : void 0,
		previousFocusableElement: activeTriggerElement,
		nextFocusableElement: parent.type === void 0 ? store.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
		children: element
	});
});
MenuPopupPlain.displayName = "MenuPopupPlain";
const NO_PARENT_HANDOFF = {
	parentVirtualFocusRef: void 0,
	handleFocus: void 0
};
function useNoParentHandoff() {
	return NO_PARENT_HANDOFF;
}
/**
* A container for the menu items.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuPopup = /*#__PURE__*/ React$1.forwardRef(function MenuPopup(props, forwardedRef) {
	const Popup = useMenuFilterImpl()?.Popup ?? MenuPopupPlain;
	return /*#__PURE__*/ jsx(Popup, {
		...props,
		ref: forwardedRef
	});
});
MenuPopup.displayName = "MenuPopup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/portal/MenuPortalContext.mjs
const MenuPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuPortalContext.displayName = "MenuPortalContext";
function useMenuPortalContext() {
	const value = React$1.useContext(MenuPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(32, "<Menu.Portal> is missing."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuPortal = /*#__PURE__*/ React$1.forwardRef(function MenuPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	const { store, parent } = useMenuRootContext();
	if (!(store.useState("mounted") || keepMounted)) return null;
	const portalOwnerRole = parent.type === "menu" || parent.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ jsx(MenuPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsx(FloatingPortal, {
			ref: forwardedRef,
			...portalProps,
			portalOwnerRole
		})
	});
});
MenuPortal.displayName = "MenuPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
/**
* Positions the menu popup against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuPositioner = /*#__PURE__*/ React$1.forwardRef(function MenuPositioner(componentProps, forwardedRef) {
	const { store, virtualFocus, syncHighlightedItem } = useMenuRootContext();
	const keepMounted = useMenuPortalContext();
	const contextMenuContext = useContextMenuRootContext(true);
	const parent = store.useState("parent");
	const floatingTreeRoot = store.useState("popupTree");
	const menuEvents = getMenuTreeEvents(floatingTreeRoot);
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const triggerElement = store.useState("activeTriggerElement");
	const positionerElement = store.useState("positionerElement");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const floatingNodeId = store.useState("popupNodeId");
	const floatingParentNodeId = store.useState("popupParentNodeId");
	const domReference = store.useState("anchorElement");
	let { anchor, side, sideOffset, align, alignOffset } = componentProps;
	if (parent.type !== void 0) align ??= "start";
	if (parent.type === "context-menu") {
		anchor ??= parent.context?.anchor;
		if (!side && align !== "center") {
			alignOffset ??= 2;
			sideOffset ??= -5;
		}
	} else if (parent.type === "menu") side ??= "inline-end";
	else if (parent.type === "menubar") side ??= parent.context.orientation === "vertical" ? "inline-end" : "bottom";
	const defaultCollisionAvoidance = parent.type === "menu" ? POPUP_COLLISION_AVOIDANCE : DROPDOWN_COLLISION_AVOIDANCE;
	const collisionAvoidance = componentProps.collisionAvoidance ?? defaultCollisionAvoidance;
	const contextMenu = parent.type === "context-menu";
	const { element, positioning: positioner, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted,
		positioning: {
			anchor,
			collisionAvoidance,
			positionMethod: contextMenuContext ? "fixed" : componentProps.positionMethod,
			side,
			sideOffset,
			align,
			alignOffset,
			arrowPadding: contextMenu ? 0 : componentProps.arrowPadding,
			shift: contextMenu ? {
				crossAxis: !("side" in collisionAvoidance && collisionAvoidance.side === "flip"),
				rootBoundary: "layoutViewport"
			} : void 0,
			lazyFlip: virtualFocus ? "placement" : false
		},
		state: { nested: parent.type === "menu" }
	});
	React$1.useEffect(() => {
		function onMenuOpenChange(details) {
			if (details.open) {
				if (details.parentNodeId === floatingNodeId) store.set("hoverEnabled", false);
				if (details.nodeId !== floatingNodeId && details.parentNodeId === store.select("popupParentNodeId") && (store.state.open || store.state.openProp)) store.setOpen(false, createChangeEventDetails(siblingOpen));
			}
		}
		menuEvents.on("nodeOpenChange", onMenuOpenChange);
		return () => {
			menuEvents.off("nodeOpenChange", onMenuOpenChange);
		};
	}, [
		store,
		menuEvents,
		floatingNodeId
	]);
	React$1.useEffect(() => {
		if (store.select("popupParentNodeId") == null) return;
		function onParentClose(details) {
			if (details.open || details.nodeId !== store.select("popupParentNodeId")) return;
			const reason = details.reason ?? "sibling-open";
			store.setOpen(false, createChangeEventDetails(reason));
		}
		menuEvents.on("nodeOpenChange", onParentClose);
		return () => {
			menuEvents.off("nodeOpenChange", onParentClose);
		};
	}, [menuEvents, store]);
	const closeTimeout = useTimeout();
	React$1.useEffect(() => {
		if (!open) closeTimeout.clear();
	}, [open, closeTimeout]);
	React$1.useEffect(() => {
		function onItemHover(event) {
			if (!open || event.nodeId !== store.select("popupParentNodeId")) return;
			if (event.target && triggerElement && triggerElement !== event.target) {
				const delay = store.select("closeDelay");
				if (delay > 0) {
					if (!closeTimeout.isStarted()) closeTimeout.start(delay, () => {
						store.setOpen(false, createChangeEventDetails(siblingOpen));
					});
				} else store.setOpen(false, createChangeEventDetails(siblingOpen));
			} else closeTimeout.clear();
		}
		menuEvents.on("nodeItemHover", onItemHover);
		return () => {
			menuEvents.off("nodeItemHover", onItemHover);
		};
	}, [
		menuEvents,
		open,
		triggerElement,
		store,
		closeTimeout
	]);
	React$1.useEffect(() => {
		const eventDetails = {
			open,
			nodeId: floatingNodeId,
			parentNodeId: floatingParentNodeId,
			reason: store.select("lastOpenChangeReason")
		};
		menuEvents.emit("nodeOpenChange", eventDetails);
	}, [
		menuEvents,
		open,
		store,
		floatingNodeId,
		floatingParentNodeId
	]);
	useTriggerSwitchTransition({
		store,
		domReference,
		positionerElement,
		open
	});
	const isModal = parent.type === "menubar" && parent.context.modal || modal && lastOpenChangeReason !== "trigger-hover";
	useAnchoredPopupScrollLock(open && isModal, openMethod === "touch", positionerElement, triggerElement);
	let backdropCutout = null;
	if (parent.type === "menubar") backdropCutout = parent.context.contentElement;
	else if (parent.type === void 0) backdropCutout = triggerElement;
	return /*#__PURE__*/ jsxs(MenuPositionerContext.Provider, {
		value: positioner,
		children: [mounted && isModal && /*#__PURE__*/ jsx(InternalBackdrop, {
			ref: parent.type === "context-menu" ? parent.context.internalBackdropRef : null,
			inert: inertValue(!open),
			cutout: backdropCutout
		}), /*#__PURE__*/ jsx(PopupTreeNode, {
			id: floatingNodeId,
			children: /*#__PURE__*/ jsx(CompositeList, {
				elementsRef: store.context.itemDomElements,
				labelsRef: store.context.itemLabels,
				onMapChange: syncHighlightedItem,
				children: element
			})
		})]
	});
});
MenuPositioner.displayName = "MenuPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-group/MenuRadioGroupContext.mjs
const MenuRadioGroupContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuRadioGroupContext.displayName = "MenuRadioGroupContext";
function useMenuRadioGroupContext() {
	const context = React$1.useContext(MenuRadioGroupContext);
	if (context === void 0) throw new Error(formatErrorMessage(34, "MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-group/MenuRadioGroup.mjs
/**
* @internal
*/
const MenuRadioGroupPlain = /*#__PURE__*/ React$1.forwardRef(function MenuRadioGroupPlain(componentProps, forwardedRef) {
	const { render, className, value: valueProp, defaultValue, onValueChange: onValueChangeProp, disabled = false, style, "aria-labelledby": ariaLabelledByProp, ...elementProps } = componentProps;
	const [labelId, setLabelId] = React$1.useState(void 0);
	const [value, setValueUnwrapped] = useControlled({
		controlled: valueProp,
		default: defaultValue,
		name: "MenuRadioGroup"
	});
	const setValue = useStableCallback((newValue, eventDetails) => {
		onValueChangeProp?.(newValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setValueUnwrapped(newValue);
	});
	const element = useRenderElement("div", componentProps, {
		state: { disabled },
		ref: forwardedRef,
		props: {
			role: "group",
			"aria-labelledby": ariaLabelledByProp ?? labelId,
			"aria-disabled": disabled || void 0,
			...elementProps
		}
	});
	const context = React$1.useMemo(() => ({
		value,
		setValue,
		disabled
	}), [
		value,
		setValue,
		disabled
	]);
	return /*#__PURE__*/ jsx(MenuGroupContext.Provider, {
		value: setLabelId,
		children: /*#__PURE__*/ jsx(MenuRadioGroupContext.Provider, {
			value: context,
			children: element
		})
	});
});
MenuRadioGroupPlain.displayName = "MenuRadioGroupPlain";
const MenuRadioGroup = /*#__PURE__*/ React$1.memo(/*#__PURE__*/ React$1.forwardRef(function MenuRadioGroup(props, forwardedRef) {
	const RadioGroup = useMenuFilterImpl()?.RadioGroup ?? MenuRadioGroupPlain;
	return /*#__PURE__*/ jsx(RadioGroup, {
		...props,
		ref: forwardedRef
	});
}));
MenuRadioGroup.displayName = "MenuRadioGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-item/MenuRadioItemContext.mjs
const MenuRadioItemContext = /*#__PURE__*/ React$1.createContext(void 0);
MenuRadioItemContext.displayName = "MenuRadioItemContext";
function useMenuRadioItemContext() {
	const context = React$1.useContext(MenuRadioItemContext);
	if (context === void 0) throw new Error(formatErrorMessage(35, "MenuRadioItemContext is missing. MenuRadioItem parts must be placed within <Menu.RadioItem>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-item/MenuRadioItem.mjs
const MenuRadioItemPlain = /*#__PURE__*/ React$1.forwardRef(function MenuRadioItemPlain(componentProps, forwardedRef) {
	const { render, className, id: idProp, label, nativeButton = false, disabled: disabledProp = false, closeOnClick = false, value, style, ...elementProps } = componentProps;
	useMenuRootContext();
	const { value: selectedValue, setValue: setSelectedValue, disabled: groupDisabled } = useMenuRadioGroupContext();
	const { disabled, highlighted, itemProps, getItemProps, ref } = useRegularMenuItem({
		label,
		id: idProp,
		disabled: disabledProp || groupDisabled,
		closeOnClick,
		nativeButton
	}, forwardedRef);
	const checked = selectedValue === value;
	const state = React$1.useMemo(() => ({
		disabled,
		highlighted,
		checked
	}), [
		disabled,
		highlighted,
		checked
	]);
	function handleClick(event) {
		const details = createChangeEventDetails(itemPress, event.nativeEvent, void 0, { preventUnmountOnClose: NOOP });
		setSelectedValue(value, details);
	}
	const element = useRenderElement("div", componentProps, {
		state,
		stateAttributesMapping: itemMapping,
		props: [
			itemProps,
			{
				role: "menuitemradio",
				"aria-checked": checked,
				onClick: handleClick
			},
			elementProps,
			getItemProps
		],
		ref
	});
	return /*#__PURE__*/ jsx(MenuRadioItemContext.Provider, {
		value: state,
		children: element
	});
});
MenuRadioItemPlain.displayName = "MenuRadioItemPlain";
const MenuRadioItem = /*#__PURE__*/ React$1.forwardRef(function MenuRadioItem(props, forwardedRef) {
	const filterItem = useMenuFilterItem(props, forwardedRef);
	if (!filterItem.visible) return null;
	return /*#__PURE__*/ jsx(MenuRadioItemPlain, {
		...props,
		ref: filterItem.ref
	});
});
MenuRadioItem.displayName = "MenuRadioItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/radio-item-indicator/MenuRadioItemIndicator.mjs
/**
* Indicates whether the radio item is selected.
* Renders a `<span>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuRadioItemIndicator = /*#__PURE__*/ React$1.forwardRef(function MenuRadioItemIndicator(componentProps, forwardedRef) {
	return useMenuItemIndicator(componentProps, forwardedRef, useMenuRadioItemContext());
});
MenuRadioItemIndicator.displayName = "MenuRadioItemIndicator";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/store/MenuStore.mjs
/**
* The open state a `Menu.Root` last committed.
*/
const selectors = {
	...popupStoreSelectors,
	disabled: (state) => state.parent.type === "menubar" ? state.parent.context.disabled || state.disabled : state.disabled,
	modal: (state) => (state.parent.type === void 0 || state.parent.type === "context-menu") && (state.modal ?? true),
	openMethod: (state) => state.openMethod,
	keyboardOpen: (state) => state.keyboardOpen,
	allowMouseEnter: (state) => state.allowMouseEnter,
	highlightItemOnHover: (state) => state.highlightItemOnHover,
	parent: (state) => state.parent,
	rootId: (state) => {
		if (state.parent.type === "menu") return state.parent.store.select("rootId");
		return state.parent.type !== void 0 ? state.parent.context.rootId : state.rootId;
	},
	activeIndex: (state) => state.activeIndex,
	listElement: (state) => state.listElement,
	/** The trigger's `aria-controls`: the list when one holds the `menu` role, else the popup. */
	triggerControlsId: (state, triggerId) => {
		const popupId = popupStoreSelectors.triggerPopupId(state, triggerId);
		return popupId ? state.listElement?.id || popupId : void 0;
	},
	filterTriggerProps: (state) => state.filterTriggerProps,
	inputProps: (state) => state.inputProps,
	webkitAriaSelected: (state, highlighted) => webkit && state.inputFocused && highlighted ? true : void 0,
	highlightedItemId: (state) => state.highlightedItem?.id || void 0,
	isActive: (state, itemIndex) => state.activeIndex === itemIndex,
	highlightedWhileOpen: (state, highlighted) => highlighted && popupStoreSelectors.open(state),
	hoverEnabled: (state) => state.hoverEnabled,
	instantType: (state) => state.instantType === "trigger-change" && !popupStoreSelectors.open(state) ? void 0 : state.instantType,
	lastOpenChangeReason: (state) => state.openChangeReason,
	popupTree: (state) => {
		if (state.parent.type === "menu") return state.parent.store.select("popupTree");
		return state.activeTriggerElement && state.triggerTree || state.ownTree;
	},
	popupParentNodeId: (state) => state.activeTriggerElement && state.triggerParentNodeId !== void 0 ? state.triggerParentNodeId : state.popupParentNodeId,
	itemProps: (state) => state.itemProps,
	closeDelay: (state) => state.closeDelay,
	adaptiveOrigin: (state) => state.adaptiveOrigin,
	keyboardEventRelay: (state) => {
		if (state.keyboardEventRelay) return state.keyboardEventRelay;
		if (state.parent.type === "menu") return state.parent.store.select("keyboardEventRelay");
	}
};
/**
* The store view that detached handle-backed triggers read from. Both the real `MenuStore` and the
* inert fallback store satisfy it, so a trigger can read from whichever store the handle currently
* exposes. Narrowed to the members a trigger actually uses — the trigger-data members plus `setOpen`
* (called by the focus guards) — so the exposed surface can't bypass the open-change pipeline; on
* the detached fallback store every one of these mutations is a no-op.
*/
var MenuStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		const state = createInitialState(defaultPopupId, initialState);
		super(state, createInitialContext(), selectors);
		this.observe("parent", (parent) => {
			if (parent.type === "menu") this.context.allowMouseUpTriggerRef = parent.store.context.allowMouseUpTriggerRef;
			else if (parent.type !== void 0) this.context.allowMouseUpTriggerRef = parent.context.allowMouseUpTriggerRef;
		});
	}
	/**
	* Registers the menu's node in the popup tree its location names, and moves the same node
	* whenever the location changes, so its snapshot follows it.
	* @returns A function that removes the node and stops following the location.
	*/
	registerTreeNode(id) {
		const node = {
			id,
			parentId: null
		};
		let tree = null;
		const sync = () => {
			node.parentId = this.select("popupParentNodeId");
			const nextTree = this.select("popupTree");
			if (nextTree !== tree) {
				tree?.removeNode(node);
				nextTree.addNode(node);
				tree = nextTree;
			}
		};
		sync();
		const unsubscribe = this.subscribe(sync);
		return () => {
			unsubscribe();
			tree?.removeNode(node);
		};
	}
	/**
	* Propagates changes of the parent menu's shared tree state to this store's subscribers.
	* The owning `Menu.Root` calls it from an effect so the parent store subscription is released
	* when the submenu unmounts.
	* @returns A function that removes the parent store subscription.
	*/
	subscribeToParentMenu() {
		const parent = this.state.parent;
		if (parent.type !== "menu") return;
		let rootId = parent.store.select("rootId");
		let floatingTreeRoot = parent.store.select("popupTree");
		let keyboardEventRelay = parent.store.select("keyboardEventRelay");
		return parent.store.subscribe(() => {
			const nextRootId = parent.store.select("rootId");
			const nextFloatingTreeRoot = parent.store.select("popupTree");
			const nextKeyboardEventRelay = parent.store.select("keyboardEventRelay");
			if (rootId === nextRootId && floatingTreeRoot === nextFloatingTreeRoot && keyboardEventRelay === nextKeyboardEventRelay) return;
			rootId = nextRootId;
			floatingTreeRoot = nextFloatingTreeRoot;
			keyboardEventRelay = nextKeyboardEventRelay;
			this.notifyAll();
		});
	}
	isOpenChangeIgnored(nextOpen, eventDetails) {
		const getCommittedOpenState = this.context.getCommittedOpenState;
		if (!getCommittedOpenState) return true;
		const nativeEvent = eventDetails.event;
		if (!nextOpen && eventDetails.reason !== "item-press" && nativeEvent?.type === "click" && nativeEvent.pointerType === "touch" && !this.context.allowTouchToClose) return true;
		const committed = getCommittedOpenState();
		return committed.open === nextOpen && eventDetails.trigger === committed.activeTriggerElement && committed.openChangeReason === eventDetails.reason;
	}
	getCloseTrigger() {
		return this.context.getCommittedOpenState().activeTriggerElement;
	}
	isCommittedSynchronously() {
		return false;
	}
	prepareOpenChange(nextOpen, eventDetails) {
		const reason = eventDetails.reason;
		const nativeEvent = eventDetails.event;
		if (nextOpen && reason === "trigger-focus") {
			this.context.allowTouchToClose = false;
			this.context.allowTouchToCloseTimeout.start(300, () => {
				this.context.allowTouchToClose = true;
			});
		} else {
			this.context.allowTouchToClose = true;
			this.context.allowTouchToCloseTimeout.clear();
		}
		this.context.lastOpenChangeEvent = eventDetails.event;
		let instantType;
		if (this.state.parent.type === "menubar" && (reason === "trigger-focus" || reason === "focus-out" || reason === "trigger-hover" || reason === "list-navigation" || reason === "sibling-open")) instantType = "group";
		else instantType = getPressPopupInstantType(nextOpen, reason, nativeEvent);
		return {
			keyboardOpen: nextOpen && isKeyboardOpen(reason, nativeEvent),
			instantType
		};
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
	prepareUnmount() {
		return { allowMouseEnter: false };
	}
	setActiveIndex(activeIndex, reason, event) {
		if (this.state.activeIndex !== activeIndex) {
			const isWriteBack = (activeIndex === null ? void 0 : this.context.itemDomElements.current[activeIndex]) === this.context.reportedItem;
			this.context.highlightReason = isWriteBack ? "none" : reason;
			this.context.highlightEvent = isWriteBack ? void 0 : event;
		}
		this.set("activeIndex", activeIndex);
	}
	highlightItem(element, reason, event) {
		const index = this.context.itemDomElements.current.indexOf(element);
		if (index > -1) this.setActiveIndex(index, reason, event);
	}
};
/**
* Creates the inert fallback store used by detached handle-backed triggers while no `Menu.Root` is
* attached. It preserves a menu-specific trigger registry in context so detached triggers can
* register before migrating to the live root store. `NullStore` supplies the no-op `setOpen`
* alongside inert reads/writes, so a trigger can hand the store to focus-guard helpers that expect
* `setOpen` without it ever taking effect while detached.
*/
function createNullMenuStore() {
	return new NullStore(createInitialState(), createInitialContext(), selectors);
}
function createInitialContext() {
	return {
		...createPopupStoreContext(),
		positionerRef: /*#__PURE__*/ React$1.createRef(),
		typingRef: { current: false },
		itemDomElements: { current: [] },
		itemLabels: { current: [] },
		highlightReason: "none",
		highlightEvent: void 0,
		reportedItem: void 0,
		allowMouseUpTriggerRef: { current: false },
		virtualFocusRef: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ React$1.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ React$1.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ React$1.createRef(),
		lastOpenChangeEvent: void 0,
		allowTouchToClose: true,
		allowTouchToCloseTimeout: new Timeout(),
		getCommittedOpenState: void 0
	};
}
function createInitialState(defaultPopupId, initialState) {
	return {
		...createInitialPopupStoreState(defaultPopupId),
		disabled: false,
		modal: true,
		openMethod: null,
		keyboardOpen: false,
		allowMouseEnter: false,
		highlightItemOnHover: true,
		parent: { type: void 0 },
		rootId: void 0,
		activeIndex: null,
		listElement: null,
		filterTriggerProps: EMPTY_OBJECT,
		inputProps: EMPTY_OBJECT,
		inputFocused: false,
		highlightedItem: void 0,
		hoverEnabled: true,
		instantType: void 0,
		openChangeReason: null,
		ownTree: new PopupTreeRegistry(),
		triggerTree: void 0,
		triggerParentNodeId: void 0,
		itemProps: EMPTY_OBJECT,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...initialState
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-provider/MenuFilterProviderContext.mjs
/**
* What `Menu.FilterProvider` hands to the root directly inside it: the filterable root
* implementations (the provider is their only importer) and the filter props.
*/
/**
* Non-null only directly below a provider. The root that consumes it resets it, so a plain
* `Menu.SubmenuRoot` inside a filterable menu stays plain.
*/
const MenuFilterProviderContext = /*#__PURE__*/ React$1.createContext(null);
MenuFilterProviderContext.displayName = "MenuFilterProviderContext";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/root/MenuRoot.mjs
/**
* @internal
*/
const MenuRootInternal = fastComponent(function MenuRootInternal(props) {
	const { children, open: openProp, onItemHighlighted: onItemHighlightedProp, defaultOpen = false, disabled: disabledProp = false, modal: modalProp, loopFocus = true, orientation = "vertical", closeParentOnEsc = false, handle, highlightItemOnHover = true, isSubmenu = false, virtualFocus = false, virtualFocusRef, allowEscape = true, resetOnPointerLeave = true } = props;
	const contextMenuContext = useContextMenuRootContext(true);
	const parentMenuRootContext = useMenuRootContext(true);
	const menubarContext = React$1.useContext(MenubarContext);
	const enclosingMenuStore = parentMenuRootContext?.store;
	const parentVirtualFocus = parentMenuRootContext?.virtualFocus ?? false;
	const parentFromContext = React$1.useMemo(() => {
		if (isSubmenu && enclosingMenuStore) return {
			type: "menu",
			store: enclosingMenuStore
		};
		if (menubarContext) return menubarContext.parent;
		if (contextMenuContext && !enclosingMenuStore) return {
			type: "context-menu",
			context: contextMenuContext
		};
		return { type: void 0 };
	}, [
		contextMenuContext,
		enclosingMenuStore,
		menubarContext,
		isSubmenu
	]);
	const rootId = useBaseUiId();
	const generatedPopupId = useBaseUiId();
	const [renderedPopupId, setRenderedPopupId] = React$1.useState(void 0);
	const defaultPopupId = (renderedPopupId ?? generatedPopupId) || void 0;
	const parentMenuStore = parentFromContext.type === "menu" ? parentFromContext.store : void 0;
	const animateInitialOpen = (openProp ?? defaultOpen) && parentMenuStore?.state.transitionStatus === "starting";
	const seededInstantType = useRefWithInit(() => animateInitialOpen ? parentMenuStore?.state.instantType : void 0).current;
	const { store, open, payload, transitionStatus } = usePopupRootWithPopupId(props, (initialState, initialPopupId) => {
		const menuStore = new MenuStore({
			...initialState,
			parent: parentFromContext,
			disabled: disabledProp,
			highlightItemOnHover,
			modal: parentFromContext.type === void 0 ? modalProp : void 0,
			rootId,
			instantType: seededInstantType
		}, initialPopupId);
		menuStore.context.virtualFocusRef = virtualFocusRef;
		return menuStore;
	}, defaultPopupId, {
		animateInitialOpen,
		ownsTreeNode: true
	});
	const floatingTreeRoot = store.useState("popupTree");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const positionerElement = store.useState("positionerElement");
	const hoverEnabled = store.useState("hoverEnabled");
	const disabled = store.useState("disabled");
	const parent = store.useState("parent");
	const activeIndex = store.useState("activeIndex");
	const keyboardOpen = store.useState("keyboardOpen");
	const allowOutsidePressDismissalRef = React$1.useRef(parent.type !== "context-menu");
	const allowOutsidePressDismissalTimeout = useTimeout();
	if (parent.type !== void 0 && modalProp !== void 0) console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
	const { openMethod, triggerProps: interactionTypeProps } = useOpenInteractionType(open);
	store.useSyncedValues({
		disabled: disabledProp,
		highlightItemOnHover,
		modal: parent.type === void 0 ? modalProp : void 0,
		openMethod,
		rootId
	});
	const popupNodeId = store.useState("popupNodeId");
	useIsoLayoutEffect(() => {
		if (!popupNodeId) return;
		return store.registerTreeNode(popupNodeId);
	}, [store, popupNodeId]);
	const runOnceAnimationsFinish = useAnimationsFinished(store.context.popupRef);
	React$1.useEffect(() => {
		if (seededInstantType === void 0) return;
		const clearSeededInstantType = () => {
			if (store.state.instantType === seededInstantType) store.set("instantType", void 0);
		};
		if (!open) {
			clearSeededInstantType();
			return;
		}
		if (transitionStatus !== void 0) return;
		if (store.context.popupRef.current == null) {
			clearSeededInstantType();
			return;
		}
		const abortController = new AbortController();
		runOnceAnimationsFinish(clearSeededInstantType, abortController.signal);
		return () => {
			abortController.abort();
		};
	}, [
		seededInstantType,
		open,
		transitionStatus,
		runOnceAnimationsFinish,
		store
	]);
	useIsoLayoutEffect(() => {
		if (contextMenuContext && !parentMenuRootContext) store.set("parent", {
			type: "context-menu",
			context: contextMenuContext
		});
	}, [
		contextMenuContext,
		parentMenuRootContext,
		store
	]);
	React$1.useEffect(() => {
		if (!open) store.context.lastOpenChangeEvent = void 0;
		if (parent.type !== "context-menu") return;
		if (!open) {
			allowOutsidePressDismissalTimeout.clear();
			allowOutsidePressDismissalRef.current = false;
			return;
		}
		allowOutsidePressDismissalTimeout.start(500, () => {
			allowOutsidePressDismissalRef.current = true;
		});
	}, [
		allowOutsidePressDismissalTimeout,
		open,
		parent.type,
		store
	]);
	React$1.useEffect(() => store.context.allowTouchToCloseTimeout.disposeEffect(), [store]);
	useIsoLayoutEffect(() => {
		if (!open && !hoverEnabled) store.set("hoverEnabled", true);
	}, [
		open,
		hoverEnabled,
		store
	]);
	useIsoLayoutEffect(() => store.subscribeToParentMenu(), [store]);
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const getCommittedOpenState = useStableCallback(() => ({
		open,
		activeTriggerElement,
		openChangeReason: lastOpenChangeReason
	}));
	useIsoLayoutEffect(() => {
		store.context.getCommittedOpenState = getCommittedOpenState;
		return () => {
			store.context.getCommittedOpenState = void 0;
		};
	}, [store, getCommittedOpenState]);
	const ctx = parent.type === "context-menu" ? parent.context : void 0;
	React$1.useImperativeHandle(ctx?.positionerRef, () => positionerElement, [positionerElement]);
	React$1.useImperativeHandle(ctx?.actionsRef, () => ({ setOpen: store.setOpen }), [store]);
	const dismiss = useDismiss(store, {
		enabled: !disabled,
		bubbles: { escapeKey: closeParentOnEsc && parent.type === "menu" },
		outsidePress() {
			if (parent.type !== "context-menu" || store.context.lastOpenChangeEvent?.type === "contextmenu") return true;
			return allowOutsidePressDismissalRef.current;
		}
	});
	const direction = useDirection();
	const hasParentList = parent.type === "menubar" || !virtualFocus && parent.type === "menu";
	const listNavigation = useListNavigation(store, {
		enabled: !disabled,
		listRef: store.context.itemDomElements,
		activeIndex,
		virtual: virtualFocus,
		nested: hasParentList,
		parentOrientation: parent.type === "menubar" ? parent.context.orientation : void 0,
		loopFocus,
		focusItemOnOpen: virtualFocus ? keyboardOpen : void 0,
		allowEscape: virtualFocus && loopFocus && allowEscape,
		orientation,
		triggerOrientation: virtualFocus ? "vertical" : orientation,
		rtl: direction === "rtl",
		disabledIndices: EMPTY_ARRAY,
		onNavigate(nextActiveIndex, event) {
			store.setActiveIndex(nextActiveIndex, getHighlightReason(event), event?.nativeEvent);
		},
		openOnArrowKeyDown: parent.type !== "context-menu" && !(virtualFocus && isSubmenu),
		closeOnTab: parent.type === "context-menu",
		nestedReturnFocusRef: parentMenuStore?.context.virtualFocusRef,
		focusItemOnHover: highlightItemOnHover,
		resetOnPointerLeave
	});
	const onTyping = React$1.useCallback((nextTyping) => {
		store.context.typingRef.current = nextTyping;
	}, [store]);
	const typeahead = usePopupTypeahead(store, {
		enabled: !disabled && !virtualFocus,
		listRef: store.context.itemLabels,
		elementsRef: store.context.itemDomElements,
		activeIndex,
		resetMs: 500,
		onMatch: (index, event) => {
			if (open && index !== activeIndex) store.setActiveIndex(index, keyboard, event.nativeEvent);
		},
		onTyping
	});
	const onItemHighlighted = useStableCallback(onItemHighlightedProp);
	const lastHighlightIndexRef = React$1.useRef(-1);
	const syncHighlightedItem = useStableCallback(() => {
		const index = store.state.activeIndex;
		const item = index === null ? void 0 : store.context.itemDomElements.current[index] ?? void 0;
		if (item?.isConnected === false) return;
		const itemIndex = item === void 0 ? -1 : index;
		if (lastHighlightIndexRef.current === itemIndex && store.context.reportedItem === item) return;
		lastHighlightIndexRef.current = itemIndex;
		store.context.reportedItem = item;
		if (virtualFocus) store.set("highlightedItem", item);
		const { highlightReason, highlightEvent } = store.context;
		store.context.highlightReason = none;
		store.context.highlightEvent = void 0;
		if (!onItemHighlightedProp) return;
		onItemHighlighted(item, createGenericEventDetails(highlightReason, highlightEvent, { label: item === void 0 ? void 0 : store.context.itemLabels.current[itemIndex] ?? void 0 }));
	});
	useIsoLayoutEffect(() => {
		syncHighlightedItem();
	}, [activeIndex, syncHighlightedItem]);
	const openTriggerProps = React$1.useMemo(() => {
		if (!virtualFocus) return listNavigation.reference;
		if (!listNavigation.trigger) return EMPTY_OBJECT;
		const { onFocus, ...rest } = listNavigation.trigger;
		return rest;
	}, [
		virtualFocus,
		listNavigation.reference,
		listNavigation.trigger
	]);
	store.useSyncedValue("inputProps", virtualFocus ? listNavigation.reference ?? EMPTY_OBJECT : EMPTY_OBJECT);
	const activeTriggerProps = React$1.useMemo(() => {
		const mergedProps = mergeProps(typeahead.reference, openTriggerProps, dismiss.reference, { onMouseMove() {
			store.set("allowMouseEnter", true);
		} }, interactionTypeProps);
		mergedProps["aria-haspopup"] = "menu";
		mergedProps["aria-expanded"] = open;
		return mergedProps;
	}, [
		store,
		typeahead.reference,
		openTriggerProps,
		dismiss.reference,
		interactionTypeProps,
		open
	]);
	const inactiveTriggerProps = React$1.useMemo(() => {
		const mergedProps = mergeProps(listNavigation.trigger, dismiss.trigger, interactionTypeProps);
		mergedProps["aria-haspopup"] = "menu";
		mergedProps["aria-expanded"] = false;
		return mergedProps;
	}, [
		listNavigation.trigger,
		dismiss.trigger,
		interactionTypeProps
	]);
	useRefWithInit(() => {
		store.update({ inactiveTriggerProps });
		return null;
	});
	const popupProps = React$1.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, {
		onMouseMove() {
			store.set("allowMouseEnter", true);
			if (parent.type === "menu") store.set("hoverEnabled", false);
		},
		onClick() {
			if (store.select("hoverEnabled")) store.set("hoverEnabled", false);
		},
		onKeyDown(event) {
			const relay = store.select("keyboardEventRelay");
			if (relay && !event.isPropagationStopped()) relay(event);
		}
	}, typeahead.floating, listNavigation.floating, dismiss.floating), [
		parent.type,
		store,
		typeahead.floating,
		listNavigation.floating,
		dismiss.floating
	]);
	const itemProps = listNavigation.item ?? EMPTY_OBJECT;
	usePopupInteractionProps(store, {
		activeTriggerProps,
		inactiveTriggerProps,
		popupProps,
		itemProps
	});
	const context = React$1.useMemo(() => ({
		store,
		parent: parentFromContext,
		orientation,
		loopFocus,
		allowEscape,
		generatedPopupId,
		setRenderedPopupId,
		virtualFocus,
		parentVirtualFocus,
		syncHighlightedItem
	}), [
		store,
		parentFromContext,
		orientation,
		loopFocus,
		allowEscape,
		generatedPopupId,
		virtualFocus,
		parentVirtualFocus,
		syncHighlightedItem
	]);
	let content = /*#__PURE__*/ jsx(MenuRootContext.Provider, {
		value: context,
		children: /*#__PURE__*/ jsx(MenuDisabledContext.Provider, {
			value: disabledProp,
			children: renderPopupRootChildren({
				store,
				handle,
				children,
				payload
			})
		})
	});
	if (parent.type === void 0 || parent.type === "context-menu") content = /*#__PURE__*/ jsx(PopupTreeContext.Provider, {
		value: floatingTreeRoot,
		children: content
	});
	return content;
});
MenuRootInternal.displayName = "MenuRootInternal";
function MenuRoot(props) {
	const filterProvider = React$1.useContext(MenuFilterProviderContext);
	if (filterProvider === null) return /*#__PURE__*/ jsx(MenuRootInternal, { ...props });
	const FilterRoot = filterProvider.Root;
	return /*#__PURE__*/ jsx(MenuFilterProviderContext.Provider, {
		value: null,
		children: /*#__PURE__*/ jsx(FilterRoot, {
			...filterProvider.options,
			...props
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRoot.mjs
const EMPTY_SUBMENU_ROOT_CONTEXT = {};
/**
* Groups all parts of a submenu.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
function MenuSubmenuRoot(props) {
	useMenuRootContext();
	const filterProvider = React$1.useContext(MenuFilterProviderContext);
	if (filterProvider !== null) {
		const FilterSubmenuRoot = filterProvider.SubmenuRoot;
		return /*#__PURE__*/ jsx(MenuFilterProviderContext.Provider, {
			value: null,
			children: /*#__PURE__*/ jsx(FilterSubmenuRoot, {
				...filterProvider.options,
				...props
			})
		});
	}
	return /*#__PURE__*/ jsx(MenuSubmenuRootContext.Provider, {
		value: EMPTY_SUBMENU_ROOT_CONTEXT,
		children: /*#__PURE__*/ jsx(MenuRootInternal, {
			...props,
			isSubmenu: true
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/utils/findRootOwnerId.mjs
function findRootOwnerId(node) {
	if (isHTMLElement(node) && node.hasAttribute("data-rootownerid")) return node.getAttribute("data-rootownerid");
	if (isLastTraversableNode(node)) return;
	return findRootOwnerId(getParentNode(node));
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/submenu-trigger/MenuSubmenuTrigger.mjs
const VOICE_OVER_EXPANDED_PROPS = { "aria-expanded": void 0 };
const MenuSubmenuTriggerPlain = /*#__PURE__*/ React$1.forwardRef(function MenuSubmenuTriggerPlain(componentProps, forwardedRef) {
	const { render, className, style, label, id: idProp, nativeButton = false, openOnHover = true, delay = 100, closeDelay = 0, disabled: disabledProp = false, ...elementProps } = componentProps;
	const context = useMenuRootContext(true);
	if (context?.parent.type !== "menu") throw new Error(formatErrorMessage(37, "<Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>."));
	useMenuPositionerContext();
	const submenuRootContext = useMenuSubmenuRootContext();
	const { store, parentVirtualFocus } = context;
	const parentMenuStore = context.parent.store;
	const listItem = useCompositeListItem({
		guess: true,
		label
	});
	const thisTriggerId = useBaseUiId(idProp);
	const open = store.useState("open");
	const focusReturnedThroughGuardRef = React$1.useRef(false);
	const positionerElement = store.useState("positionerElement");
	const popupId = store.useState("triggerPopupId", thisTriggerId);
	const baseRegisterTrigger = useTriggerRegistration(thisTriggerId, store);
	const registerTrigger = useStableCallback((element) => {
		baseRegisterTrigger(element);
		const activeTriggerElement = store.select("activeTriggerElement");
		if (element !== null && store.select("open") && (activeTriggerElement === element || store.select("activeTriggerId") == null)) store.update({
			activeTriggerId: thisTriggerId ?? null,
			activeTriggerElement: element,
			closeDelay
		});
	});
	const triggerElementRef = React$1.useRef(null);
	const handleTriggerElementRef = React$1.useCallback((el) => {
		triggerElementRef.current = el;
		store.set("activeTriggerElement", el);
	}, [store]);
	useIsoLayoutEffect(() => {
		registerTrigger(triggerElementRef.current);
		return () => registerTrigger(null);
	}, [
		registerTrigger,
		thisTriggerId,
		store
	]);
	useIsoLayoutEffect(() => {
		if (!open || !positionerElement) return;
		function handleGuardFocusOut(event) {
			if (getTarget(event) === store.context.beforeContentFocusGuardRef.current) focusReturnedThroughGuardRef.current = event.relatedTarget === triggerElementRef.current;
		}
		positionerElement.addEventListener("focusout", handleGuardFocusOut, true);
		return () => {
			focusReturnedThroughGuardRef.current = false;
			positionerElement.removeEventListener("focusout", handleGuardFocusOut, true);
		};
	}, [
		open,
		positionerElement,
		store
	]);
	store.useSyncedValue("closeDelay", closeDelay);
	const rootDisabled = store.useState("disabled");
	const parentDisabled = parentMenuStore.useState("disabled");
	const disabled = disabledProp || rootDisabled || parentDisabled;
	React$1.useEffect(() => {
		const element = triggerElementRef.current;
		if (element && isElementDisabled(element) && !disabled) {
			const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
			warn(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${ownerStackMessage}`);
		}
	});
	const itemProps = parentMenuStore.useState("itemProps");
	const highlighted = parentMenuStore.useState("isActive", listItem.index);
	const { getItemProps, itemRef } = useMenuItem({
		closeOnClick: false,
		disabled,
		highlighted,
		id: thisTriggerId,
		nativeButton,
		isSubmenuTrigger: true
	});
	const hoverEnabled = store.useState("hoverEnabled");
	const hoverProps = useHoverTriggerInteraction(store, {
		enabled: hoverEnabled && openOnHover && !disabled,
		handleClose: safePolygon({ blockPointerEvents: true }),
		mouseOnly: true,
		move: true,
		restMs: delay,
		delay: {
			open: delay,
			close: closeDelay
		},
		shouldOpen: delay > 0 ? () => parentMenuStore.select("allowMouseEnter") : void 0,
		triggerElementRef,
		guardStaleOpen: true
	});
	const localInteractionProps = useClick(store, {
		enabled: !disabled,
		event: "mousedown",
		toggle: true,
		ignoreMouse: openOnHover,
		stickIfOpen: openOnHover
	}).reference ?? EMPTY_OBJECT;
	const rootTriggerProps = store.useState("triggerProps", true);
	delete rootTriggerProps.id;
	const state = {
		disabled,
		highlighted,
		open
	};
	const openMethod = store.useState("openMethod");
	const openedByKeyboard = store.useState("lastOpenChangeReason") === "list-navigation" || openMethod === "keyboard";
	const shouldOmitExpanded = open && openedByKeyboard && voiceOver;
	const submenuKeyDownProps = submenuRootContext?.onTriggerKeyDown ? { onKeyDown: submenuRootContext.onTriggerKeyDown } : void 0;
	return useRenderElement("div", componentProps, {
		state,
		stateAttributesMapping: triggerOpenStateMapping,
		props: [
			{ onMouseEnter(event) {
				if (parentMenuStore.select("highlightItemOnHover")) parentMenuStore.setActiveIndex(listItem.index, pointer, event.nativeEvent);
			} },
			localInteractionProps,
			hoverProps,
			rootTriggerProps,
			submenuKeyDownProps,
			itemProps,
			shouldOmitExpanded ? VOICE_OVER_EXPANDED_PROPS : void 0,
			{
				"aria-controls": popupId,
				tabIndex: parentVirtualFocus || !(open || highlighted) ? -1 : 0,
				onFocus(event) {
					if (store.select("open") && focusReturnedThroughGuardRef.current) {
						focusReturnedThroughGuardRef.current = false;
						store.setOpen(false, createChangeEventDetails(focusOut, event.nativeEvent));
					}
				},
				onBlur() {
					if (highlighted) parentMenuStore.setActiveIndex(null, none);
				}
			},
			elementProps,
			getItemProps
		],
		ref: [
			forwardedRef,
			listItem.ref,
			itemRef,
			registerTrigger,
			handleTriggerElementRef
		]
	});
});
MenuSubmenuTriggerPlain.displayName = "MenuSubmenuTriggerPlain";
const MenuSubmenuTrigger = /*#__PURE__*/ React$1.forwardRef(function MenuSubmenuTrigger(props, forwardedRef) {
	const filterItem = useMenuFilterItem(props, forwardedRef, "submenu-trigger");
	if (!filterItem.visible) return null;
	const mergedProps = filterItem.props ? mergeProps(filterItem.props, props) : props;
	return /*#__PURE__*/ jsx(MenuSubmenuTriggerPlain, {
		...mergedProps,
		ref: filterItem.ref
	});
});
MenuSubmenuTrigger.displayName = "MenuSubmenuTrigger";
//#endregion
export { useContextMenuRootContext as A, MenuCheckboxItemIndicator as C, useMenuFilterImpl as D, MenuFilterImplContext as E, MenuRootContext as M, useMenuRootContext as N, useMenuFilterPart as O, MenuGroupPlain as S, MenuCheckboxItemDataAttributes_exports as T, useMenuSubmenuRootContext as _, MenuRootInternal as a, MenuGroupLabel as b, MenuRadioItemIndicator as c, MenuRadioGroupPlain as d, MenuPositioner as f, MenuSubmenuRootContext as g, MenuPopupPlain as h, MenuRoot as i, MenuDisabledContext as j, ContextMenuRootContext as k, MenuRadioItem as l, MenuPopup as m, findRootOwnerId as n, MenuFilterProviderContext as o, MenuPortal as p, MenuSubmenuRoot as r, createNullMenuStore as s, MenuSubmenuTrigger as t, MenuRadioGroup as u, MenuLinkItem as v, MenuCheckboxItem as w, MenuGroup as x, MenuItem as y };
