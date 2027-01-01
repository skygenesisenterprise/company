"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as useMergedRefs, i as mergeProps, n as useRenderElement, o as EMPTY_ARRAY, p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { E as isHTMLElement, w as getWindow } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { A as isVirtualPointerEvent, H as getTarget, U as ownerDocument, V as contains, f as getMaxListIndex, j as stopEvent, m as getNextListIndex, p as getMinListIndex, z as activeElement } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { L as createChangeEventDetails, S as listNavigation, b as keyboard, u as focusOut, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { f as popupOpen$1, p as pressed$1 } from "./element-frweub583y6y33kh.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { n as usePopupViewport, t as popupViewportStateMapping } from "./usePopupViewport-mfwc1rsu14jejjd3.js";
import { t as BasePopupHandle } from "./popupHandle-bqn29hyw5je18rmy.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { r as dispatchClickWithModifiers } from "./useButton-l76zc5r3z07xlda0.js";
import { o as useEnhancedClickHandler } from "./FloatingFocusManager-girr3zz84qg8vyqa.js";
import { a as isMainOrientationToEndKey, i as isMainOrientationKey, n as isCrossOrientationCloseKey, r as isCrossOrientationOpenKey } from "./getHighlightReason-i10as0lqmi23wtel.js";
import { n as getFilter } from "./useInitialLiveRegionTextMutation-pacov2zyfbfeh2ao.js";
import { n as useCompositeListContext } from "./CompositeListContext-bnsqlr7q2j2rf74e.js";
import { t as Separator } from "./Separator-ezpz9k808jx2bic4.js";
import { n as useMenuPositionerContext } from "./MenuPositionerContext-lrz235snj303xd13.js";
import { C as MenuCheckboxItemIndicator, D as useMenuFilterImpl, E as MenuFilterImplContext, N as useMenuRootContext, O as useMenuFilterPart, S as MenuGroupPlain, _ as useMenuSubmenuRootContext, a as MenuRootInternal, b as MenuGroupLabel, c as MenuRadioItemIndicator, d as MenuRadioGroupPlain, f as MenuPositioner, g as MenuSubmenuRootContext, h as MenuPopupPlain, i as MenuRoot, l as MenuRadioItem, m as MenuPopup, o as MenuFilterProviderContext, p as MenuPortal, r as MenuSubmenuRoot, s as createNullMenuStore, t as MenuSubmenuTrigger, u as MenuRadioGroup, v as MenuLinkItem, w as MenuCheckboxItem, x as MenuGroup, y as MenuItem } from "./MenuSubmenuTrigger-ff3u7w74h4ulsjrz.js";
import { m as MenuArrow, p as MenuBackdrop } from "./MenuSubmenuTriggerDataAttributes-gpg1pbobpvd0zo2f.js";
import { t as MenubarContext } from "./MenubarContext-frmk44n8ur6e3vww.js";
import { t as resolvePopupLabel } from "./resolvePopupLabel-jl0rg9v34e505m6s.js";
import { t as isKeyboardOpen } from "./isKeyboardOpen-kmxrfvbr20l7ofcx.js";
import { t as MenuTrigger } from "./MenuTrigger-i5gk4dpnpocy3qoe.js";
import { _ as useFilterDropdownRootContext, a as useFilterDropdownItem, c as FilterDropdownList, d as refocusOwner, f as useFilterDropdownCloseQuery, g as useFilterDropdownItemContext, h as useFilterContextForList, i as isTypingKey, l as FilterDropdownGroupContext, m as FilterDropdownRoot, n as FilterDropdownClear, o as useFilterDropdownGroup, p as useKeyboardOpenReset, r as FilterDropdownInput, s as getFilterKeyAction, t as FilterDropdownEmpty, u as useFilterDropdownPopup, v as useFilterDropdownValueContext } from "./FilterDropdownEmpty-kn5fsbqiz96fkpn3.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/viewport/MenuViewport.mjs
/**
* A viewport for displaying content transitions.
* This component is only required if one popup can be opened by multiple triggers, its content
* changes based on the trigger, and switching between them is animated.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuViewport = /*#__PURE__*/ React$1.forwardRef(function MenuViewport(componentProps, forwardedRef) {
	const { render, className, style, children, ...elementProps } = componentProps;
	const { store } = useMenuRootContext();
	const { side } = useMenuPositionerContext();
	const instantType = store.useState("instantType");
	const { children: childrenToRender, state: viewportState } = usePopupViewport({
		store,
		side,
		children
	});
	const state = {
		...viewportState,
		instant: instantType
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [elementProps, { children: childrenToRender }],
		stateAttributesMapping: popupViewportStateMapping
	});
});
MenuViewport.displayName = "MenuViewport";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/store/MenuHandle.mjs
/**
* Controls a Menu imperatively and associates detached `Menu.Trigger` components with a `Menu.Root`.
* Create one with `Menu.createHandle()` and pass it to the `handle` prop of the root and of any
* triggers rendered outside of it.
*
* The imperative methods take effect only while a root using this handle is mounted; calls made
* before a root attaches (or after it unmounts) are ignored.
*/
var MenuHandle = class extends BasePopupHandle {
	constructor() {
		super(createNullMenuStore(), "Menu");
	}
};
/**
* Creates a new handle to connect a Menu.Root with detached Menu.Trigger components.
*/
function createMenuHandle() {
	return new MenuHandle();
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterPopup.mjs
/**
* A container for the filter input and item list.
* Renders a `<div>` element with a `dialog` role.
*/
const MenuFilterPopup = /*#__PURE__*/ React$1.forwardRef(function MenuFilterPopup(props, forwardedRef) {
	const { store, orientation } = useMenuRootContext();
	const open = store.useState("open");
	const parent = store.useState("parent");
	const openMethod = store.useState("openMethod");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const interactionProps = useFilterDropdownPopup(orientation, "Menu");
	const openedByHover = open && lastOpenChangeReason === "trigger-hover";
	const mayFocusInput = parent.type !== "menu" || open && (openMethod === "keyboard" || lastOpenChangeReason === "list-navigation" || lastOpenChangeReason === "trigger-hover" || lastOpenChangeReason === "trigger-press");
	let initialFocus = false;
	if (mayFocusInput) initialFocus = () => {
		const touchOpen = (openMethod === "touch" || openMethod === "pen") && !store.context.virtualPress;
		if (openedByHover || touchOpen) return false;
		return store.context.virtualFocusRef?.current ?? false;
	};
	const popupProps = mergeProps(interactionProps, props);
	return /*#__PURE__*/ jsx(MenuPopupPlain, {
		...popupProps,
		role: "dialog",
		initialFocus,
		ref: forwardedRef
	});
});
MenuFilterPopup.displayName = "MenuFilterPopup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/useMenuFilterKeyDown.mjs
/**
* Routes keys for a filterable menu's input, which holds real focus while the list is navigated
* with `aria-activedescendant`. Keys reaching the input, and those an item that received real
* focus from assistive technology hands back, go through here; the trigger relays only the
* vertical arrows while the popup is open. Navigation runs the menu's own `useListNavigation`
* handler directly.
*/
function useMenuFilterKeyDown(hasValue) {
	const { orientation, store } = useMenuRootContext();
	const submenuContext = useMenuSubmenuRootContext();
	const direction = useDirection();
	return useStableCallback((event) => {
		if (!store.select("open")) return;
		const activeItem = store.state.highlightedItem;
		const input = store.context.virtualFocusRef?.current;
		const caretCollapsed = input != null && input.selectionStart === input.selectionEnd;
		switch (getFilterKeyAction(event, {
			orientation,
			rtl: direction === "rtl",
			hasActiveItem: activeItem != null,
			activeItemOpensSubmenu: activeItem?.hasAttribute("aria-haspopup") ?? false,
			hasValue,
			caretAtStart: caretCollapsed && input.selectionStart === 0,
			caretAtEnd: caretCollapsed && input.selectionEnd === input.value.length
		})) {
			case "edit":
				event.stopPropagation();
				if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) store.state.inputProps.onKeyDown?.(event);
				break;
			case "navigate":
				if (isMainOrientationKey(event.key, orientation)) event.stopPropagation();
				store.state.inputProps.onKeyDown?.(event);
				break;
			case "enter-list": {
				event.stopPropagation();
				const listRef = store.context.itemDomElements;
				const index = event.key === "ArrowDown" ? getMinListIndex(listRef, EMPTY_ARRAY) : getMaxListIndex(listRef, EMPTY_ARRAY);
				if (listRef.current[index]) {
					event.preventDefault();
					store.setActiveIndex(index, keyboard, event.nativeEvent);
				}
				break;
			}
			case "submenu": {
				stopEvent(event);
				const KeyboardEventConstructor = getWindow(activeItem).KeyboardEvent;
				activeItem.dispatchEvent(new KeyboardEventConstructor(event.type, event.nativeEvent));
				break;
			}
			case "activate":
				event.preventDefault();
				dispatchClickWithModifiers(activeItem, event);
				break;
			case "block":
				stopEvent(event);
				break;
			case "close": {
				stopEvent(event);
				const returnElement = store.state.parent.type === "menu" && submenuContext?.getReturnElement?.() || store.state.activeTriggerElement;
				const details = createChangeEventDetails(focusOut, event.nativeEvent);
				store.setOpen(false, details);
				if (!details.isCanceled && isHTMLElement(returnElement)) returnElement.focus();
				break;
			}
		}
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/moveHighlightFrom.mjs
/**
* Moves a menu's highlight from `item` one step in the direction of a main-orientation arrow key,
* with the same step as the menu's own list navigation, and returns the newly highlighted item.
* A step that would leave a menu whose navigation escapes to its input keeps the highlight.
*/
function moveHighlightFrom(store, item, event, options) {
	const { orientation, rtl, loopFocus, allowEscape } = options;
	const listRef = store.context.itemDomElements;
	const items = listRef.current;
	const { index } = getNextListIndex(items, items.indexOf(item), {
		decrement: !isMainOrientationToEndKey(event.key, orientation, rtl),
		loopFocus,
		allowEscape,
		disabledIndices: EMPTY_ARRAY,
		minIndex: getMinListIndex(listRef, EMPTY_ARRAY),
		maxIndex: getMaxListIndex(listRef, EMPTY_ARRAY)
	});
	const next = items[index];
	if (next) {
		store.setActiveIndex(index, keyboard, event.nativeEvent);
		next.scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		});
	}
	return next ?? void 0;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterList.mjs
/**
* The list of a filterable menu: it takes the `menu` role while the popup is a dialog holding
* the input, and it forwards keys that land on it to the input.
*/
const MenuFilterList = /*#__PURE__*/ React$1.forwardRef(function MenuFilterList(componentProps, forwardedRef) {
	const { store, orientation, loopFocus, allowEscape } = useMenuRootContext();
	const direction = useDirection();
	const { onItemsChange, focusOwnerRef, triggerId } = useFilterDropdownRootContext();
	const { listRef } = useFilterDropdownItemContext();
	const { subscribeMapChange } = useCompositeListContext();
	const handleInputKeyDown = useMenuFilterKeyDown(useFilterDropdownValueContext() !== "");
	const handleKeyDown = useStableCallback((event) => {
		const owner = focusOwnerRef.current;
		const target = getTarget(event.nativeEvent);
		const ownerFocused = owner != null && activeElement(ownerDocument(owner)) === owner;
		const fromNestedPopup = !contains(event.currentTarget, target);
		if (owner == null || ownerFocused || fromNestedPopup) {
			if (event.which !== 229 && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey && isMainOrientationKey(event.key, orientation)) {
				event.stopPropagation();
				const trigger = fromNestedPopup && ownerFocused ? getNestedPopupTrigger(target) : void 0;
				if (trigger) moveHighlightFrom(store, trigger, event, {
					orientation,
					rtl: direction === "rtl",
					loopFocus,
					allowEscape
				});
			}
			return;
		}
		if (event.defaultPrevented) return;
		refocusOwner(owner);
		handleInputKeyDown(event);
	});
	function getNestedPopupTrigger(target) {
		const root = target.getRootNode();
		return listRef.current.find((item) => {
			const popupId = item?.getAttribute("aria-controls");
			return popupId != null && isHTMLElement(item) && contains(root.getElementById(popupId), target);
		});
	}
	const previousItemsRef = React$1.useRef(null);
	const handleItemMapChange = useStableCallback(() => {
		const items = [...listRef.current];
		const previousItems = previousItemsRef.current;
		if ((previousItems === null || previousItems.length !== items.length || items.some((item, index) => item !== previousItems[index])) && previousItems !== null) onItemsChange(previousItems);
		previousItemsRef.current = items;
	});
	useIsoLayoutEffect(() => {
		return subscribeMapChange(handleItemMapChange);
	}, [subscribeMapChange, handleItemMapChange]);
	const ariaLabelledBy = resolvePopupLabel(componentProps, null, triggerId ?? null);
	const listProps = mergeProps({
		role: "menu",
		"aria-labelledby": ariaLabelledBy,
		"aria-orientation": orientation === "horizontal" ? "horizontal" : void 0,
		onKeyDown: handleKeyDown
	}, componentProps);
	return /*#__PURE__*/ jsx(FilterDropdownList, {
		...listProps,
		ref: forwardedRef
	});
});
MenuFilterList.displayName = "MenuFilterList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterGroup.mjs
/**
* `Menu.Group` in a filterable menu: hidden, label included, once the query filters out all of
* its items.
*
* @internal
*/
const MenuFilterGroup = /*#__PURE__*/ React$1.forwardRef(function MenuFilterGroup(props, forwardedRef) {
	const { hidden, context } = useFilterDropdownGroup();
	return /*#__PURE__*/ jsx(FilterDropdownGroupContext.Provider, {
		value: context,
		children: /*#__PURE__*/ jsx(MenuGroupPlain, {
			...props,
			hidden: hidden || props.hidden || void 0,
			ref: forwardedRef
		})
	});
});
MenuFilterGroup.displayName = "MenuFilterGroup";
const MenuFilterRadioGroup = /*#__PURE__*/ React$1.forwardRef(function MenuFilterRadioGroup(props, forwardedRef) {
	const { hidden, context } = useFilterDropdownGroup();
	return /*#__PURE__*/ jsx(FilterDropdownGroupContext.Provider, {
		value: context,
		children: /*#__PURE__*/ jsx(MenuRadioGroupPlain, {
			...props,
			hidden: hidden || props.hidden || void 0,
			ref: forwardedRef
		})
	});
});
MenuFilterRadioGroup.displayName = "MenuFilterRadioGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/useMenuFilterSubmenuTrigger.mjs
/**
* Registers a submenu trigger with the parent menu's filter and adapts it to a filterable
* submenu: the trigger lives inside its own submenu root, but it is an item of the parent list.
*/
function useMenuFilterSubmenuTrigger(params) {
	const { store, virtualFocus } = useMenuRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const parent = store.useState("parent");
	const parentListRef = parent.type === "menu" ? parent.store.context.itemDomElements : null;
	const parentContext = useFilterContextForList(parentListRef);
	const { visible, ref } = useFilterDropdownItem({
		...params,
		context: parentContext,
		retainGroup: mounted
	});
	useIsoLayoutEffect(() => {
		if (visible || !open) return;
		store.setOpen(false, createChangeEventDetails(none));
	}, [
		visible,
		open,
		store
	]);
	const clickProps = useEnhancedClickHandler((event, interactionType) => {
		if (event.type === "click" && store.select("open") && (interactionType === "keyboard" || interactionType === "mouse" && store.select("lastOpenChangeReason") === "trigger-press")) store.context.virtualFocusRef?.current?.focus({ preventScroll: true });
	});
	const props = {
		...virtualFocus ? { "aria-haspopup": "dialog" } : void 0,
		...clickProps,
		onPointerDown(event) {
			clickProps.onPointerDown(event);
			store.context.virtualPress = isVirtualPointerEvent(event.nativeEvent);
		},
		onFocus(event) {
			const focusOwner = store.context.virtualFocusRef?.current;
			if (focusOwner && store.select("open") && event.relatedTarget === focusOwner) {
				event.preventBaseUIHandler();
				focusOwner.focus({ preventScroll: true });
			}
		}
	};
	if (parentContext === null) return {
		visible: true,
		ref: null,
		props
	};
	return {
		visible: visible || mounted,
		ref,
		props
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/useVirtualFocusParentHandoff.mjs
/**
* A plain submenu whose parent is filterable. The parent keeps real focus on its input, so its
* trigger never blurs and its return focus waits for this popup's exit animation. The submenu
* hands focus and the parent's highlight back itself.
*/
function useVirtualFocusParentHandoff(store, parent, open, virtualFocus) {
	const parentStore = parent.type === "menu" ? parent.store : null;
	const parentVirtualFocusRef = parentStore?.context.virtualFocusRef;
	const returnToParent = useStableCallback((trigger, reason) => {
		const focusOwner = parentVirtualFocusRef?.current;
		if (virtualFocus || store.select("open") || !parentStore?.select("open") || !focusOwner) return;
		if (contains(store.context.popupRef.current, activeElement(ownerDocument(focusOwner)))) focusOwner.focus({ preventScroll: true });
		if ((reason === "list-navigation" || reason === "escape-key") && parentStore.state.activeIndex == null) parentStore.highlightItem(trigger, none);
	});
	useIsoLayoutEffect(() => {
		if (!open) {
			const trigger = store.state.activeTriggerElement;
			const reason = store.select("lastOpenChangeReason");
			queueMicrotask(() => returnToParent(trigger, reason));
		}
	}, [
		open,
		store,
		returnToParent
	]);
	function handleFocus() {
		if (!virtualFocus && parentVirtualFocusRef && parentStore?.state.activeIndex != null) parentStore.setActiveIndex(null, none);
	}
	return {
		parentVirtualFocusRef,
		handleFocus
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterImpl.mjs
const MENU_FILTER_IMPL = {
	Popup: MenuFilterPopup,
	List: MenuFilterList,
	Group: MenuFilterGroup,
	RadioGroup: MenuFilterRadioGroup,
	useItem: useFilterDropdownItem,
	useSubmenuTrigger: useMenuFilterSubmenuTrigger,
	useParentHandoff: useVirtualFocusParentHandoff
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterDropdown.mjs
/**
* Reads the menu store, which is only available below the menu root, and hands the filter
* engine the list the menu navigates and the command that moves its highlight. The query is
* owned here; the menu root keeps sole ownership of the open state.
*/
function MenuFilterDropdown(props) {
	const { value: valueProp, defaultValue = "", onValueChange, ...dropdownProps } = props;
	const { store } = useMenuRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const keyboardOpen = store.useState("keyboardOpen");
	const activeTriggerId = store.useState("activeTriggerId");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const disabled = store.useState("disabled");
	const [value, setValue] = useControlled({
		controlled: valueProp,
		default: defaultValue,
		name: "MenuFilterProvider",
		state: "value"
	});
	const handleValueChange = useStableCallback((nextValue, eventDetails) => {
		onValueChange?.(nextValue, eventDetails);
		if (!eventDetails.isCanceled) setValue(nextValue);
	});
	const getActiveIndex = useStableCallback(() => store.state.activeIndex);
	const setActiveIndex = useStableCallback((index) => {
		store.setActiveIndex(index, none);
	});
	const query = useFilterDropdownCloseQuery({
		open,
		mounted,
		value,
		onValueChange: handleValueChange
	});
	const filterTriggerProps = useFilterTriggerProps(value !== "");
	useRefWithInit(() => {
		store.set("filterTriggerProps", filterTriggerProps);
		return null;
	});
	store.useSyncedValue("filterTriggerProps", filterTriggerProps);
	useKeyboardOpenReset(store, open, keyboardOpen);
	const triggerId = activeTriggerElement ? activeTriggerElement.id || null : activeTriggerId;
	return /*#__PURE__*/ jsx(MenuFilterImplContext.Provider, {
		value: MENU_FILTER_IMPL,
		children: /*#__PURE__*/ jsx(FilterDropdownRoot, {
			...dropdownProps,
			open,
			openedByKeyboard: keyboardOpen,
			disabled,
			value,
			query,
			onValueChange: handleValueChange,
			triggerId,
			listRef: store.context.itemDomElements,
			getActiveIndex,
			setActiveIndex,
			focusOwnerRef: store.context.virtualFocusRef
		})
	});
}
/**
* The props a filterable menu adds to its triggers: dialog semantics, screen reader press
* tracking, and a relay of list navigation typed on the trigger to the input, since the input
* holds real focus while the popup is open.
*/
function useFilterTriggerProps(hasValue) {
	const { store } = useMenuRootContext();
	const isInMenubar = React$1.useContext(MenubarContext) != null;
	const handleInputKeyDown = useMenuFilterKeyDown(hasValue);
	return React$1.useMemo(() => ({
		"aria-haspopup": "dialog",
		onPointerDown(event) {
			store.context.virtualPress = isVirtualPointerEvent(event.nativeEvent);
		},
		onKeyDown(event) {
			const focusOwner = store.context.virtualFocusRef?.current;
			if (!store.select("open") || !focusOwner || isInMenubar) return;
			if (event.key === "ArrowUp" || event.key === "ArrowDown") {
				focusOwner.focus({ preventScroll: true });
				handleInputKeyDown(event);
				event.preventDefault();
				event.preventBaseUIHandler();
			} else if (event.key === "ArrowLeft" || event.key === "ArrowRight") event.preventBaseUIHandler();
			else if (isTypingKey(event)) focusOwner.focus({ preventScroll: true });
		}
	}), [
		store,
		isInMenubar,
		handleInputKeyDown
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/useMenuFilterRoot.mjs
/** Splits a filterable root's props between the menu root and the filter below it. */
function useMenuFilterRoot(props) {
	const { children, value, defaultValue, onValueChange, filter, autoHighlight = false, locale, ...otherProps } = props;
	const virtualFocusRef = React$1.useRef(null);
	return {
		children,
		rootProps: {
			...otherProps,
			virtualFocus: true,
			virtualFocusRef,
			allowEscape: !autoHighlight,
			resetOnPointerLeave: autoHighlight !== "always"
		},
		dropdownProps: {
			value,
			defaultValue,
			onValueChange,
			filter,
			autoHighlight,
			locale
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-root/MenuFilterRoot.mjs
/**
* The filterable implementation of `Menu.Root`, rendered in its place when the root sits inside
* `Menu.FilterProvider`. Reached through the provider only, so a plain menu never bundles it.
*
* @internal
*/
function MenuFilterRoot(props) {
	const { children, rootProps, dropdownProps } = useMenuFilterRoot(props);
	return /*#__PURE__*/ jsx(MenuRootInternal, {
		...rootProps,
		children: (payload) => /*#__PURE__*/ jsx(MenuFilterDropdown, {
			...dropdownProps,
			children: typeof children === "function" ? children(payload) : children
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-submenu-root/MenuFilterSubmenuRoot.mjs
/**
* The filterable implementation of `Menu.SubmenuRoot`, rendered in its place when the submenu
* root sits inside `Menu.FilterProvider`.
*
* @internal
*/
function MenuFilterSubmenuRoot(props) {
	const parent = useMenuRootContext();
	const parentStore = parent.store;
	const parentDisabled = parentStore.useState("disabled");
	const { rootProps, dropdownProps } = useMenuFilterRoot(props);
	const parentReferenceRef = React$1.useRef(null);
	function handleSubmenuEnter(trigger, event) {
		const focusedElement = parent.virtualFocus ? parentStore.context.virtualFocusRef?.current : activeElement(ownerDocument(trigger));
		if (isHTMLElement(focusedElement)) {
			parentReferenceRef.current = {
				reference: focusedElement,
				trigger
			};
			parentStore.setActiveIndex(null, event ? keyboard : none, event);
		}
	}
	function highlightTrigger(trigger, event) {
		parentStore.highlightItem(trigger, keyboard, event);
	}
	function handleSubmenuExit(event) {
		const parentReference = parentReferenceRef.current;
		if (!parentReference) return;
		parentReference.reference.focus({ preventScroll: true });
		highlightTrigger(parentReference.trigger, event);
	}
	function handleOpenChange(nextOpen, details) {
		rootProps.onOpenChange?.(nextOpen, details);
		if (details.isCanceled) return;
		if (!nextOpen) {
			if (details.reason === "escape-key" && isHTMLElement(details.trigger)) {
				highlightTrigger(details.trigger, details.event);
				parentReferenceRef.current = {
					reference: parent.virtualFocus ? parentStore.context.virtualFocusRef?.current ?? details.trigger : details.trigger,
					trigger: details.trigger
				};
			}
			return;
		}
		parentReferenceRef.current = null;
		if (isHTMLElement(details.trigger) && isKeyboardOpen(details.reason, details.event)) handleSubmenuEnter(details.trigger, details.reason === "list-navigation" ? details.event : void 0);
	}
	return /*#__PURE__*/ jsx(MenuRootInternal, {
		...rootProps,
		isSubmenu: true,
		disabled: parentDisabled || props.disabled,
		onOpenChange: handleOpenChange,
		children: /*#__PURE__*/ jsx(MenuFilterSubmenuNavigation, {
			parentStore,
			parentVirtualFocus: parent.virtualFocus,
			parentAllowEscape: parent.virtualFocus && parent.allowEscape,
			parentOrientation: parent.orientation,
			parentLoopFocus: parent.loopFocus,
			getReturnElement: () => parentReferenceRef.current?.reference ?? (parent.virtualFocus ? parentStore.context.virtualFocusRef?.current : null) ?? null,
			onSubmenuEnter: handleSubmenuEnter,
			onSubmenuExit: handleSubmenuExit,
			children: /*#__PURE__*/ jsx(MenuFilterDropdown, {
				...dropdownProps,
				children: props.children
			})
		})
	});
}
function MenuFilterSubmenuNavigation(props) {
	const { children, parentStore, parentVirtualFocus, parentAllowEscape, parentOrientation, parentLoopFocus, onSubmenuEnter, onSubmenuExit, getReturnElement } = props;
	const { store, orientation } = useMenuRootContext();
	const direction = useDirection();
	const mounted = store.useState("mounted");
	const wasMountedRef = React$1.useRef(false);
	const handleReturnFocus = useStableCallback(() => {
		const [ownTrigger] = store.context.triggerElements.elements();
		return getReturnElement() ?? (isHTMLElement(ownTrigger) ? ownTrigger : null);
	});
	useIsoLayoutEffect(() => {
		const wasMounted = wasMountedRef.current;
		wasMountedRef.current = mounted;
		if (mounted || !wasMounted) return;
		const returnElement = handleReturnFocus();
		if (!returnElement || !parentStore.select("open")) return;
		const doc = ownerDocument(returnElement);
		const activeEl = activeElement(doc);
		if (activeEl === doc.body || contains(store.select("popupElement"), activeEl)) returnElement.focus({ preventScroll: true });
	}, [
		mounted,
		store,
		parentStore,
		handleReturnFocus
	]);
	function moveInParent(from, event) {
		const item = moveHighlightFrom(parentStore, from, event, {
			orientation: parentOrientation,
			rtl: direction === "rtl",
			loopFocus: parentLoopFocus,
			allowEscape: parentAllowEscape
		});
		if (!parentVirtualFocus) item?.focus({ preventScroll: true });
	}
	function close(event) {
		if (!store.select("open")) return;
		stopEvent(event);
		const trigger = store.select("activeTriggerElement");
		const eventDetails = createChangeEventDetails(listNavigation, event.nativeEvent);
		store.setOpen(false, eventDetails);
		if (!eventDetails.isCanceled) onSubmenuExit(event.nativeEvent);
		const returnElement = getReturnElement() ?? store.select("activeTriggerElement");
		if (!store.select("open") && isHTMLElement(returnElement) && activeElement(ownerDocument(returnElement)) !== returnElement) returnElement.focus();
		if (!store.select("open") && isHTMLElement(trigger) && isMainOrientationKey(event.key, parentOrientation)) moveInParent(trigger, event);
	}
	const handleTriggerKeyDown = useStableCallback((event) => {
		if (isMainOrientationKey(event.key, parentOrientation)) {
			moveInParent(event.currentTarget, event);
			event.preventBaseUIHandler();
			stopEvent(event);
			return;
		}
		const open = store.select("open");
		const isRtl = direction === "rtl";
		const isCloseKey = isCrossOrientationCloseKey(event.key, orientation, isRtl, false);
		if (open && isCloseKey) {
			close(event);
			return;
		}
		if (!isCrossOrientationOpenKey(event.key, parentOrientation, isRtl)) return;
		stopEvent(event);
		if (open) {
			onSubmenuEnter(event.currentTarget, event.nativeEvent);
			store.context.virtualFocusRef?.current?.focus({ preventScroll: true });
			return;
		}
		store.setOpen(true, createChangeEventDetails(listNavigation, event.nativeEvent, event.currentTarget));
	});
	const handlePopupKeyDown = useStableCallback((event) => {
		if (event.which === 229) return;
		if (isCrossOrientationCloseKey(event.key, orientation, direction === "rtl", false)) close(event);
	});
	const contextValue = React$1.useMemo(() => ({
		getReturnElement: handleReturnFocus,
		onTriggerKeyDown: handleTriggerKeyDown,
		onPopupKeyDown: handlePopupKeyDown
	}), [
		handleReturnFocus,
		handleTriggerKeyDown,
		handlePopupKeyDown
	]);
	return /*#__PURE__*/ jsx(MenuSubmenuRootContext.Provider, {
		value: contextValue,
		children
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/filter-provider/MenuFilterProvider.mjs
/**
* Enables filtering for the menu or submenu it wraps. Add `Menu.Input` to the popup and place
* its items in `Menu.List`.
* Wrap each searchable submenu in its own provider.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
function MenuFilterProvider(props) {
	const { children, filter, value, defaultValue, onValueChange, autoHighlight, locale } = props;
	const contextValue = React$1.useMemo(() => ({
		Root: MenuFilterRoot,
		SubmenuRoot: MenuFilterSubmenuRoot,
		options: {
			filter,
			value,
			defaultValue,
			onValueChange,
			autoHighlight,
			locale
		}
	}), [
		filter,
		value,
		defaultValue,
		onValueChange,
		autoHighlight,
		locale
	]);
	return /*#__PURE__*/ jsx(MenuFilterProviderContext.Provider, {
		value: contextValue,
		children
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/input/MenuInput.mjs
/**
* A search field that filters the menu items.
* Requires the menu to be wrapped in `Menu.FilterProvider`.
* Renders an `<input>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuInput = /*#__PURE__*/ React$1.forwardRef(function MenuInput(componentProps, forwardedRef) {
	useMenuFilterPart("Input");
	const { store } = useMenuRootContext();
	const value = useFilterDropdownValueContext();
	const { onKeyDown, ...navigationProps } = store.useState("inputProps");
	const activeItemId = store.useState("highlightedItemId");
	const handleKeyDown = useMenuFilterKeyDown(value !== "");
	const handleInputRef = React$1.useCallback((input) => {
		store.set("inputFocused", input !== null && activeElement(ownerDocument(input)) === input);
	}, [store]);
	const mergedRefs = useMergedRefs(forwardedRef, handleInputRef);
	const inputProps = mergeProps({
		onKeyDown: handleKeyDown,
		onFocus() {
			store.set("inputFocused", true);
		},
		onBlur() {
			store.set("inputFocused", false);
		}
	}, componentProps);
	return /*#__PURE__*/ jsx(FilterDropdownInput, {
		...inputProps,
		activeItemId,
		navigationProps,
		ref: mergedRefs
	});
});
MenuInput.displayName = "MenuInput";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/list/MenuList.mjs
const MenuListPlain = /*#__PURE__*/ React$1.forwardRef(function MenuListPlain(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const { store, orientation } = useMenuRootContext();
	const activeTriggerId = store.useState("activeTriggerId");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const setListElement = store.useStateSetter("listElement");
	const id = useBaseUiId(idProp);
	const renderedIdRef = React$1.useRef(id);
	useIsoLayoutEffect(() => {
		if (renderedIdRef.current !== id) {
			renderedIdRef.current = id;
			store.notifyAll();
		}
	}, [id, store]);
	const ariaLabelledBy = resolvePopupLabel(componentProps, activeTriggerElement, activeTriggerId);
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, setListElement],
		props: [{
			id,
			role: "menu",
			tabIndex: -1,
			"aria-orientation": orientation === "horizontal" ? "horizontal" : void 0,
			"aria-labelledby": ariaLabelledBy
		}, elementProps]
	});
});
MenuListPlain.displayName = "MenuListPlain";
const MenuList = /*#__PURE__*/ React$1.forwardRef(function MenuList(props, forwardedRef) {
	const List = useMenuFilterImpl()?.List ?? MenuListPlain;
	return /*#__PURE__*/ jsx(List, {
		...props,
		ref: forwardedRef
	});
});
MenuList.displayName = "MenuList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/clear/MenuClear.mjs
/**
* A button that clears the input text.
* Requires the menu to be wrapped in `Menu.FilterProvider`.
* Renders a `<button>` element when the input has text.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuClear = /*#__PURE__*/ React$1.forwardRef(function MenuClear(props, forwardedRef) {
	useMenuFilterPart("Clear");
	return /*#__PURE__*/ jsx(FilterDropdownClear, {
		...props,
		ref: forwardedRef
	});
});
MenuClear.displayName = "MenuClear";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/empty/MenuEmpty.mjs
/**
* A message shown when the menu has no matching items.
* Requires the menu to be wrapped in `Menu.FilterProvider`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuEmpty = /*#__PURE__*/ React$1.forwardRef(function MenuEmpty(props, forwardedRef) {
	useMenuFilterPart("Empty");
	return /*#__PURE__*/ jsx(FilterDropdownEmpty, {
		...props,
		ref: forwardedRef
	});
});
MenuEmpty.displayName = "MenuEmpty";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Arrow: () => MenuArrow,
	Backdrop: () => MenuBackdrop,
	CheckboxItem: () => MenuCheckboxItem,
	CheckboxItemIndicator: () => MenuCheckboxItemIndicator,
	Clear: () => MenuClear,
	Empty: () => MenuEmpty,
	FilterProvider: () => MenuFilterProvider,
	Group: () => MenuGroup,
	GroupLabel: () => MenuGroupLabel,
	Handle: () => MenuHandle,
	Input: () => MenuInput,
	Item: () => MenuItem,
	LinkItem: () => MenuLinkItem,
	List: () => MenuList,
	Popup: () => MenuPopup,
	Portal: () => MenuPortal,
	Positioner: () => MenuPositioner,
	RadioGroup: () => MenuRadioGroup,
	RadioItem: () => MenuRadioItem,
	RadioItemIndicator: () => MenuRadioItemIndicator,
	Root: () => MenuRoot,
	Separator: () => Separator,
	SubmenuRoot: () => MenuSubmenuRoot,
	SubmenuTrigger: () => MenuSubmenuTrigger,
	Trigger: () => MenuTrigger,
	Viewport: () => MenuViewport,
	createHandle: () => createMenuHandle,
	useFilter: () => getFilter
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/trigger/MenuTriggerDataAttributes.mjs
var MenuTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$1,
	popupOpen: () => popupOpen,
	pressed: () => pressed
});
/**
* Present when the corresponding menu is open.
*/
const popupOpen = popupOpen$1;
/**
* Present when the trigger is pressed.
*/
const pressed = pressed$1;
/**
* Present when the trigger is disabled.
*/
const disabled$1 = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/viewport/MenuViewportCssVars.mjs
var MenuViewportCssVars_exports = /* @__PURE__ */ __exportAll({
	popupHeight: () => popupHeight,
	popupWidth: () => popupWidth
});
/**
* The width of the parent popup.
* This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered.
* It can be used to freeze the dimensions of the popup when animating between different content.
*/
const popupWidth = "--popup-width";
/**
* The height of the parent popup.
* This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered.
* It can be used to freeze the dimensions of the popup when animating between different content.
*/
const popupHeight = "--popup-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/viewport/MenuViewportDataAttributes.mjs
var MenuViewportDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection,
	current: () => current,
	instant: () => instant,
	previous: () => previous,
	transitioning: () => transitioning
});
/**
* Applied to the direct child of the viewport when no transitions are present or the new content when it's entering.
*/
const current = "data-current";
/**
* Applied to the direct child of the viewport that contains the exiting content when transitions are present.
*/
const previous = "data-previous";
/**
* Indicates the direction from which the popup was activated.
* This can be used to create directional animations based on how the popup was triggered.
* Contains space-separated values for both horizontal and vertical axes.
* @type {`${'left' | 'right' | ''} ${'down' | 'up' | ''}`}
*/
const activationDirection = "data-activation-direction";
/**
* Indicates that the viewport is currently transitioning between old and new content.
*/
const transitioning = "data-transitioning";
/**
* Present if animations should be instant.
* @type {'click' | 'dismiss' | 'group' | 'trigger-change'}
*/
const instant = "data-instant";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/input/MenuInputDataAttributes.mjs
var MenuInputDataAttributes_exports = /* @__PURE__ */ __exportAll({ highlighted: () => highlighted });
/**
* Present while the input shows its focus ring.
* Cleared when keyboard navigation highlights an item.
*/
const highlighted = "data-highlighted";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/clear/MenuClearDataAttributes.mjs
var MenuClearDataAttributes_exports = /* @__PURE__ */ __exportAll({ disabled: () => disabled });
/**
* Present when the button is disabled.
*/
const disabled = "data-disabled";
//#endregion
export { MenuTriggerDataAttributes_exports as a, MenuViewportCssVars_exports as i, MenuInputDataAttributes_exports as n, index_parts_exports as o, MenuViewportDataAttributes_exports as r, MenuClearDataAttributes_exports as t };
