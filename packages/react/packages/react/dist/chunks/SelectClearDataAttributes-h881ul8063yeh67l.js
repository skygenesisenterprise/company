"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { f as useMergedRefs, i as mergeProps, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { A as isVirtualPointerEvent, H as getTarget, U as ownerDocument, V as contains, j as stopEvent, z as activeElement } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, g as inputClear, u as focusOut } from "./reason-parts-obo7xu8zj57hocn5.js";
import { _ as endingStyle$5, b as startingStyle$5, d as popupTransitionStateMapping, g as closed$4, h as anchorHidden$1, m as align$3, v as open$4, y as side$5 } from "./PopupTree-ent95ennb1dvdap5.js";
import { n as endingStyle$6, r as startingStyle$6, t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { f as popupOpen$1, t as getFloatingFocusElement } from "./element-frweub583y6y33kh.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { r as dispatchClickWithModifiers } from "./useButton-l76zc5r3z07xlda0.js";
import { n as normalizeScrollOffset } from "./scrollEdges-mu33th05extl4rh3.js";
import { o as findItemIndex } from "./getHiddenInputType-g6cx5gjprnm4s15s.js";
import { i as isMainOrientationKey } from "./getHighlightReason-i10as0lqmi23wtel.js";
import { n as getFilter } from "./useInitialLiveRegionTextMutation-pacov2zyfbfeh2ao.js";
import { n as resolveAriaLabelledBy } from "./resolveAriaLabelledBy-da4a5sa69bxdjsl4.js";
import { n as useCompositeListContext } from "./CompositeListContext-bnsqlr7q2j2rf74e.js";
import { t as resolvePopupLabel } from "./resolvePopupLabel-jl0rg9v34e505m6s.js";
import { _ as useFilterDropdownRootContext, a as useFilterDropdownItem, c as FilterDropdownList, d as refocusOwner, f as useFilterDropdownCloseQuery, g as useFilterDropdownItemContext, i as isTypingKey, l as FilterDropdownGroupContext, m as FilterDropdownRoot, n as FilterDropdownClear, o as useFilterDropdownGroup, p as useKeyboardOpenReset, r as FilterDropdownInput, s as getFilterKeyAction, t as FilterDropdownEmpty, u as useFilterDropdownPopup, v as useFilterDropdownValueContext } from "./FilterDropdownEmpty-kn5fsbqiz96fkpn3.js";
import { D as SelectFilterProviderContext, E as SelectRootInternal, O as getMaxScrollTop, S as useSelectFilterPart, T as SelectRoot, _ as SelectValue, a as SelectItemText, b as SelectFilterNavigationContext, c as SelectItemPlain, d as SelectPopupPlain, g as SelectIcon, h as SelectPortal, i as SelectGroupPlain, k as useSelectRootContext, l as SelectList, m as useSelectPositionerContext, n as SelectGroupLabel, o as SelectItemIndicator, p as SelectPositioner, r as SelectGroup, s as SelectItem, t as SelectSeparator, u as SelectPopup, v as SelectTrigger, w as SelectLabel, x as useSelectFilterNavigationContext, y as SelectFilterImplContext } from "./SelectSeparator-cwe9cmpcpib15zfj.js";
import { n as styleDisableScrollbar } from "./styles-g17rkf01ycb5g2ta.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/backdrop/SelectBackdrop.mjs
/**
* An overlay displayed beneath the select popup.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectBackdrop = /*#__PURE__*/ React$1.forwardRef(function SelectBackdrop(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = useSelectRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const state = {
		open,
		transitionStatus: store.useState("transitionStatus")
	};
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			role: "presentation",
			hidden: !mounted,
			style: {
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, elementProps],
		stateAttributesMapping: popupTransitionStateMapping
	});
});
SelectBackdrop.displayName = "SelectBackdrop";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/arrow/SelectArrow.mjs
/**
* Displays an element positioned against the select popup anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectArrow = /*#__PURE__*/ React$1.forwardRef(function SelectArrow(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = useSelectRootContext();
	const { side, align, arrowRef, arrowStyles, arrowUncentered, alignItemWithTriggerActive } = useSelectPositionerContext();
	const state = {
		open: store.useState("open"),
		side,
		align,
		uncentered: arrowUncentered
	};
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [arrowRef, forwardedRef],
		props: [{
			style: arrowStyles,
			"aria-hidden": true
		}, elementProps],
		stateAttributesMapping: popupTransitionStateMapping
	});
	if (alignItemWithTriggerActive) return null;
	return element;
});
SelectArrow.displayName = "SelectArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/scroll-arrow/SelectScrollArrow.mjs
/**
* @internal
*/
const SelectScrollArrow = /*#__PURE__*/ React$1.forwardRef(function SelectScrollArrow(componentProps, forwardedRef) {
	const { render, className, style, direction, keepMounted, ...elementProps } = componentProps;
	const isUp = direction === "up";
	const store = useSelectRootContext();
	const { side } = useSelectPositionerContext();
	const visibleSelector = isUp ? "scrollUpArrowVisible" : "scrollDownArrowVisible";
	const stateVisible = store.useState(visibleSelector);
	const openMethod = store.useState("openMethod");
	const visible = stateVisible && openMethod !== "touch";
	const timeout = useTimeout();
	const scrollArrowRef = React$1.useRef(null);
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(visible);
	useIsoLayoutEffect(() => {
		store.context.scrollArrowsMountedCountRef.current += 1;
		store.set("hasScrollArrows", true);
		return () => {
			store.context.scrollArrowsMountedCountRef.current -= 1;
			if (store.context.scrollArrowsMountedCountRef.current === 0) store.set("hasScrollArrows", false);
		};
	}, [store]);
	useOpenChangeComplete({
		open: visible,
		ref: scrollArrowRef,
		onComplete() {
			if (!visible) setMounted(false);
		}
	});
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, scrollArrowRef],
		state: {
			direction,
			visible,
			side,
			transitionStatus
		},
		props: [{
			"aria-hidden": true,
			children: isUp ? "▲" : "▼",
			style: { position: "absolute" },
			onMouseMove(event) {
				if (event.movementX === 0 && event.movementY === 0 || timeout.isStarted()) return;
				store.set("activeIndex", null);
				function scrollNextItem() {
					const scroller = store.state.listElement ?? store.context.popupRef.current;
					if (!scroller) return;
					store.set("activeIndex", null);
					store.context.handleScrollArrowVisibility(scroller);
					const maxScrollTop = getMaxScrollTop(scroller);
					const scrollTop = normalizeScrollOffset(scroller.scrollTop, maxScrollTop);
					const isScrolledToEdge = scrollTop === (isUp ? 0 : maxScrollTop);
					const items = store.context.listRef.current;
					if (scrollTop !== scroller.scrollTop) scroller.scrollTop = scrollTop;
					if (isScrolledToEdge) return;
					if (items.length > 0) {
						const scrollArrowHeight = scrollArrowRef.current?.offsetHeight || 0;
						scroller.scrollTop = getTargetScrollTop(items, isUp, scrollTop, scroller.clientHeight, scrollArrowHeight, maxScrollTop);
					}
					timeout.start(40, scrollNextItem);
				}
				timeout.start(40, scrollNextItem);
			},
			onMouseLeave() {
				timeout.clear();
			}
		}, elementProps],
		stateAttributesMapping: transitionStatusMapping
	});
	if (!(mounted || keepMounted)) return null;
	return element;
});
SelectScrollArrow.displayName = "SelectScrollArrow";
function getTargetScrollTop(items, isUp, scrollTop, clientHeight, scrollArrowHeight, maxScrollTop) {
	if (isUp) {
		let firstVisibleIndex = 0;
		const visibleTop = scrollTop + scrollArrowHeight - 1;
		for (let i = 0; i < items.length; i += 1) {
			const item = items[i];
			if (item && item.offsetTop >= visibleTop) {
				firstVisibleIndex = i;
				break;
			}
		}
		const targetIndex = Math.max(0, firstVisibleIndex - 1);
		const targetItem = items[targetIndex];
		return targetIndex < firstVisibleIndex && targetItem ? normalizeScrollOffset(targetItem.offsetTop - scrollArrowHeight, maxScrollTop) : 0;
	}
	let lastVisibleIndex = items.length - 1;
	const visibleBottom = scrollTop + clientHeight - scrollArrowHeight + 1;
	for (let i = 0; i < items.length; i += 1) {
		const item = items[i];
		if (item && item.offsetTop + item.offsetHeight > visibleBottom) {
			lastVisibleIndex = Math.max(0, i - 1);
			break;
		}
	}
	const targetIndex = Math.min(items.length - 1, lastVisibleIndex + 1);
	const targetItem = items[targetIndex];
	return targetIndex > lastVisibleIndex && targetItem ? normalizeScrollOffset(targetItem.offsetTop + targetItem.offsetHeight - clientHeight + scrollArrowHeight, maxScrollTop) : maxScrollTop;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/scroll-down-arrow/SelectScrollDownArrow.mjs
/**
* An element that scrolls the select popup down when hovered. Does not render when using touch input.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectScrollDownArrow = /*#__PURE__*/ React$1.forwardRef(function SelectScrollDownArrow(props, forwardedRef) {
	return /*#__PURE__*/ jsx(SelectScrollArrow, {
		...props,
		ref: forwardedRef,
		direction: "down"
	});
});
SelectScrollDownArrow.displayName = "SelectScrollDownArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/scroll-up-arrow/SelectScrollUpArrow.mjs
/**
* An element that scrolls the select popup up when hovered. Does not render when using touch input.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectScrollUpArrow = /*#__PURE__*/ React$1.forwardRef(function SelectScrollUpArrow(props, forwardedRef) {
	return /*#__PURE__*/ jsx(SelectScrollArrow, {
		...props,
		ref: forwardedRef,
		direction: "up"
	});
});
SelectScrollUpArrow.displayName = "SelectScrollUpArrow";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterPopup.mjs
/**
* A container for the filter input and the option list.
* Renders a `<div>` element with a `dialog` role.
*/
const SelectFilterPopup = /*#__PURE__*/ React$1.forwardRef(function SelectFilterPopup(props, forwardedRef) {
	const store = useSelectRootContext();
	const { focusOwnerRef } = useFilterDropdownRootContext();
	const { virtualPressRef } = useSelectFilterNavigationContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const id = store.useState("id");
	const labelId = store.useState("labelId");
	const triggerElement = store.useState("triggerElement");
	const openMethod = store.useState("openMethod");
	const interactionProps = useFilterDropdownPopup("vertical", "Select");
	const initialFocus = React$1.useCallback(() => {
		return (openMethod === "touch" || openMethod === "pen") && !virtualPressRef.current ? false : focusOwnerRef.current ?? false;
	}, [
		openMethod,
		virtualPressRef,
		focusOwnerRef
	]);
	const popupProps = mergeProps(interactionProps, {
		id: id === void 0 ? void 0 : `${id}-popup`,
		"aria-labelledby": resolvePopupLabel(props, null, resolveAriaLabelledBy(fieldLabelId, labelId) ?? triggerElement?.id ?? null),
		"aria-multiselectable": void 0,
		"aria-readonly": void 0
	}, props);
	return /*#__PURE__*/ jsx(SelectPopupPlain, {
		...popupProps,
		role: "dialog",
		initialFocus,
		ref: forwardedRef
	});
});
SelectFilterPopup.displayName = "SelectFilterPopup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/useSelectFilterKeyDown.mjs
/**
* Routes keys for a filterable select's input, which holds real focus while the list is
* navigated with `aria-activedescendant`. Keys reaching the input, and those an option that
* received real focus from assistive technology hands back, go through here. Navigation runs the
* select's own `useListNavigation` handler directly.
*/
function useSelectFilterKeyDown(hasValue) {
	const store = useSelectRootContext();
	return useStableCallback((event) => {
		if (!store.select("open")) return;
		const activeItem = store.state.highlightedItem;
		switch (getFilterKeyAction(event, {
			orientation: "vertical",
			rtl: false,
			hasActiveItem: activeItem != null,
			activeItemOpensSubmenu: false,
			hasValue
		})) {
			case "edit":
				event.stopPropagation();
				if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) store.state.inputProps.onKeyDown?.(event);
				break;
			case "navigate":
				if (isMainOrientationKey(event.key, "vertical")) event.stopPropagation();
				store.state.inputProps.onKeyDown?.(event);
				break;
			case "activate":
				event.preventDefault();
				dispatchClickWithModifiers(activeItem, event);
				break;
			case "block":
				stopEvent(event);
				break;
			case "close": {
				stopEvent(event);
				const details = createChangeEventDetails(focusOut, event.nativeEvent);
				store.setOpen(false, details);
				if (!details.isCanceled) store.state.triggerElement?.focus();
				break;
			}
		}
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterList.mjs
/**
* The option list of a filterable select: a listbox inside the popup dialog that holds the
* input. Keys that land on an option are handed back to the input. A screen reader can focus the
* list itself, which then navigates in place.
*/
const SelectFilterList = /*#__PURE__*/ React$1.forwardRef(function SelectFilterList(componentProps, forwardedRef) {
	const store = useSelectRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const { onItemsChange, focusOwnerRef } = useFilterDropdownRootContext();
	const { listRef } = useFilterDropdownItemContext();
	const { subscribeMapChange } = useCompositeListContext();
	const id = store.useState("id");
	const labelId = store.useState("labelId");
	const multiple = store.useState("multiple");
	const readOnly = store.useState("readOnly");
	const hasScrollArrows = store.useState("hasScrollArrows");
	const openMethod = store.useState("openMethod");
	const setListElement = store.useStateSetter("listElement");
	const highlightedItemId = store.useState("highlightedItemId");
	const [listFocused, setListFocused] = React$1.useState(false);
	const handleInputKeyDown = useSelectFilterKeyDown(useFilterDropdownValueContext() !== "");
	const handleKeyDown = useStableCallback((event) => {
		const owner = focusOwnerRef.current;
		if (owner == null || activeElement(ownerDocument(owner)) === owner || !contains(event.currentTarget, getTarget(event.nativeEvent)) || event.defaultPrevented) return;
		if (getTarget(event.nativeEvent) === event.currentTarget) {
			const { key } = event;
			if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
				event.stopPropagation();
				store.state.inputProps.onKeyDown?.(event);
				if (store.state.activeIndex === null) refocusOwner(owner);
				return;
			}
			const activeItem = store.state.highlightedItem;
			if ((key === "Enter" || key === " ") && activeItem) {
				event.preventDefault();
				dispatchClickWithModifiers(activeItem, event);
				return;
			}
		}
		refocusOwner(owner);
		handleInputKeyDown(event);
	});
	const previousItemsRef = React$1.useRef(null);
	const handleItemMapChange = useStableCallback(() => {
		const items = [...listRef.current];
		const previousItems = previousItemsRef.current;
		if (!(previousItems === null || previousItems.length !== items.length || items.some((item, index) => item !== previousItems[index]))) return;
		previousItemsRef.current = items;
		if (previousItems !== null) {
			onItemsChange(previousItems);
			const listElement = store.state.listElement;
			if (listElement) store.context.handleScrollArrowVisibility(listElement);
		}
	});
	useIsoLayoutEffect(() => {
		return subscribeMapChange(handleItemMapChange);
	}, [subscribeMapChange, handleItemMapChange]);
	const ariaLabelledBy = resolvePopupLabel(componentProps, null, resolveAriaLabelledBy(fieldLabelId, labelId) ?? null);
	const internalProps = {
		role: "listbox",
		"aria-multiselectable": multiple || void 0,
		"aria-readonly": readOnly || void 0,
		"aria-labelledby": ariaLabelledBy,
		"aria-activedescendant": listFocused ? highlightedItemId : void 0,
		onKeyDown: handleKeyDown,
		onFocus(event) {
			if (getTarget(event.nativeEvent) === event.currentTarget) setListFocused(true);
		},
		onBlur(event) {
			if (getTarget(event.nativeEvent) === event.currentTarget) setListFocused(false);
		},
		onScroll(event) {
			store.context.scrollHandlerRef.current?.(event.currentTarget);
		},
		className: hasScrollArrows && openMethod !== "touch" ? styleDisableScrollbar.className : void 0
	};
	const ref = useMergedRefs(forwardedRef, setListElement);
	return /*#__PURE__*/ jsx(FilterDropdownList, {
		id: id === void 0 ? void 0 : `${id}-list`,
		...componentProps,
		internalProps,
		ref
	});
});
SelectFilterList.displayName = "SelectFilterList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterGroup.mjs
/**
* `Select.Group` in a filterable select: hidden, label included, once the query filters out all
* of its items.
*
* @internal
*/
const SelectFilterGroup = /*#__PURE__*/ React$1.forwardRef(function SelectFilterGroup(props, forwardedRef) {
	const { hidden, context } = useFilterDropdownGroup();
	return /*#__PURE__*/ jsx(FilterDropdownGroupContext.Provider, {
		value: context,
		children: /*#__PURE__*/ jsx(SelectGroupPlain, {
			...props,
			hidden: hidden || props.hidden || void 0,
			ref: forwardedRef
		})
	});
});
SelectFilterGroup.displayName = "SelectFilterGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterItem.mjs
function preventDefault(event) {
	event.preventDefault();
}
/**
* An option of a filterable select. The input holds real focus, so the option is never in the tab
* order, a press on it must not move focus, and it needs an id for the input's
* `aria-activedescendant`.
*/
const SelectFilterItem = /*#__PURE__*/ React$1.forwardRef(function SelectFilterItem(props, forwardedRef) {
	const { visible, ref: filterRef } = useFilterDropdownItem({
		label: props.label,
		children: props.children,
		render: props.render
	});
	const id = useBaseUiId();
	const ref = useMergedRefs(forwardedRef, filterRef);
	if (!visible) return null;
	const itemProps = mergeProps({
		id,
		tabIndex: -1,
		onMouseDown: preventDefault
	}, props);
	return /*#__PURE__*/ jsx(SelectItemPlain, {
		...itemProps,
		ref
	});
});
SelectFilterItem.displayName = "SelectFilterItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/useSelectFilterTriggerProps.mjs
/**
* The props a filterable select adds to its trigger: screen reader press tracking, and a relay of
* list navigation and typing on the trigger to the input, which holds real focus while the popup
* is open. Typing on the closed trigger selects a matching item, as in a plain select.
* The trigger stays a combobox, but its popup is a dialog holding the input and the list.
*/
function useSelectFilterTriggerProps() {
	const store = useSelectRootContext();
	const open = store.useState("open");
	const positionerElement = store.useState("positionerElement");
	const { focusOwnerRef } = useFilterDropdownRootContext();
	const { virtualPressRef } = useSelectFilterNavigationContext();
	const handleInputKeyDown = useSelectFilterKeyDown(false);
	return React$1.useMemo(() => ({
		"aria-haspopup": "dialog",
		"aria-controls": open ? getFloatingFocusElement(positionerElement)?.id : void 0,
		onPointerDown(event) {
			virtualPressRef.current = isVirtualPointerEvent(event.nativeEvent);
		},
		onKeyDown(event) {
			const focusOwner = focusOwnerRef.current;
			if (!store.select("open") || !focusOwner) return;
			if (event.key === "ArrowUp" || event.key === "ArrowDown") {
				focusOwner.focus({ preventScroll: true });
				handleInputKeyDown(event);
				event.preventDefault();
				event.preventBaseUIHandler();
			} else if (isTypingKey(event)) focusOwner.focus({ preventScroll: true });
		}
	}), [
		open,
		positionerElement,
		store,
		focusOwnerRef,
		virtualPressRef,
		handleInputKeyDown
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterImpl.mjs
const SELECT_FILTER_IMPL = {
	Popup: SelectFilterPopup,
	List: SelectFilterList,
	Group: SelectFilterGroup,
	Item: SelectFilterItem,
	useTriggerProps: useSelectFilterTriggerProps
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterDropdown.mjs
/**
* Reads the select store, which is only available below the select root, and hands the filter
* engine the list the select navigates and the command that moves its highlight. The query is
* owned here; the select root keeps sole ownership of the open state and the selection.
*/
function SelectFilterDropdown(props) {
	const { value: valueProp, defaultValue = "", onValueChange, filter, autoHighlight = false, locale, children } = props;
	const store = useSelectRootContext();
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const disabled = store.useState("disabled");
	const keyboardOpen = store.useState("keyboardOpen");
	const id = store.useState("id");
	const triggerElement = store.useState("triggerElement");
	const [value, setValue] = useControlled({
		controlled: valueProp,
		default: defaultValue,
		name: "SelectFilterProvider",
		state: "value"
	});
	const [queryChanged, setQueryChanged] = React$1.useState(false);
	const [previousOpen, setPreviousOpen] = React$1.useState(open);
	if (open !== previousOpen) {
		setPreviousOpen(open);
		if (open) setQueryChanged(false);
	}
	const toggledItemRef = React$1.useRef(null);
	const virtualPressRef = React$1.useRef(false);
	const handleValueChange = useStableCallback((nextValue, eventDetails) => {
		onValueChange?.(nextValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setValue(nextValue);
		if (eventDetails.reason !== "popup-close") setQueryChanged(true);
	});
	store.useContextCallback("onItemToggle", (itemValue, eventDetails) => {
		if (value.trim() === "") return;
		toggledItemRef.current = { value: itemValue };
		const clearDetails = createChangeEventDetails(inputClear, eventDetails.event, void 0, { isItemPress: true });
		handleValueChange("", clearDetails);
		if (clearDetails.isCanceled) toggledItemRef.current = null;
	});
	const query = useFilterDropdownCloseQuery({
		open,
		mounted,
		value,
		onValueChange: handleValueChange
	});
	store.useSyncedValue("navigateFromSelected", value === "" && !queryChanged);
	useKeyboardOpenReset(store, open, keyboardOpen);
	const getActiveIndex = useStableCallback(() => store.state.activeIndex);
	const setActiveIndex = useStableCallback((index) => {
		store.set("activeIndex", index);
	});
	useIsoLayoutEffect(() => {
		const toggled = toggledItemRef.current;
		toggledItemRef.current = null;
		if (toggled === null || query !== "") return;
		queueMicrotask(() => {
			if (!store.select("open")) return;
			const index = findItemIndex(store.context.valuesRef.current, toggled.value, store.state.isItemEqualToValue);
			if (index !== -1) store.set("activeIndex", index);
		});
	});
	const navigationContext = React$1.useMemo(() => ({ virtualPressRef }), []);
	const triggerId = triggerElement ? triggerElement.id || null : id;
	return /*#__PURE__*/ jsx(SelectFilterImplContext.Provider, {
		value: SELECT_FILTER_IMPL,
		children: /*#__PURE__*/ jsx(SelectFilterNavigationContext.Provider, {
			value: navigationContext,
			children: /*#__PURE__*/ jsx(FilterDropdownRoot, {
				open,
				openedByKeyboard: keyboardOpen,
				disabled,
				value,
				query: mounted ? query : "",
				onValueChange: handleValueChange,
				filter,
				autoHighlight,
				locale,
				triggerId,
				listRef: store.context.listRef,
				getActiveIndex,
				setActiveIndex,
				children
			})
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterRoot.mjs
/**
* The filterable implementation of `Select.Root`, rendered in its place when the root sits inside
* `Select.FilterProvider`. Reached through the provider only, so a plain select never bundles it.
*
* @internal
*/
function SelectFilterRoot(props) {
	const { children, filterOptions, ...otherProps } = props;
	const { autoHighlight = false } = filterOptions;
	return /*#__PURE__*/ jsx(SelectFilterProviderContext.Provider, {
		value: null,
		children: /*#__PURE__*/ jsx(SelectRootInternal, {
			...otherProps,
			filterable: true,
			allowEscape: !autoHighlight,
			resetOnPointerLeave: autoHighlight !== "always",
			children: /*#__PURE__*/ jsx(SelectFilterDropdown, {
				...filterOptions,
				children
			})
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-provider/SelectFilterProvider.mjs
/**
* Enables filtering for the select it wraps. Add `Select.Input` to the popup and place its items
* in `Select.List`.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
function SelectFilterProvider(props) {
	const { children, filter, value, defaultValue, onValueChange, autoHighlight, locale } = props;
	const contextValue = React$1.useMemo(() => ({
		Root: SelectFilterRoot,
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
	return /*#__PURE__*/ jsx(SelectFilterProviderContext.Provider, {
		value: contextValue,
		children
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/input/SelectInput.mjs
/**
* A search field that filters the select items.
* Requires the select to be wrapped in `Select.FilterProvider`.
* Renders an `<input>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectInput = /*#__PURE__*/ React$1.forwardRef(function SelectInput(componentProps, forwardedRef) {
	useSelectFilterPart("Input");
	const store = useSelectRootContext();
	const value = useFilterDropdownValueContext();
	const { onKeyDown, ...navigationProps } = store.useState("inputProps");
	const activeItemId = store.useState("highlightedItemId");
	const handleKeyDown = useSelectFilterKeyDown(value !== "");
	const inputProps = mergeProps({ onKeyDown: handleKeyDown }, componentProps);
	return /*#__PURE__*/ jsx(FilterDropdownInput, {
		...inputProps,
		activeItemId,
		navigationProps,
		ref: forwardedRef
	});
});
SelectInput.displayName = "SelectInput";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/clear/SelectClear.mjs
/**
* A button that clears the input text, not the selected value.
* It's hidden from assistive technology and isn't focusable.
* Requires the select to be wrapped in `Select.FilterProvider`.
* Renders a `<button>` element when the input has text.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectClear = /*#__PURE__*/ React$1.forwardRef(function SelectClear(props, forwardedRef) {
	useSelectFilterPart("Clear");
	return /*#__PURE__*/ jsx(FilterDropdownClear, {
		...props,
		ref: forwardedRef
	});
});
SelectClear.displayName = "SelectClear";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/empty/SelectEmpty.mjs
/**
* A message shown when the select has no matching items.
* Requires the select to be wrapped in `Select.FilterProvider`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectEmpty = /*#__PURE__*/ React$1.forwardRef(function SelectEmpty(props, forwardedRef) {
	useSelectFilterPart("Empty");
	return /*#__PURE__*/ jsx(FilterDropdownEmpty, {
		...props,
		ref: forwardedRef
	});
});
SelectEmpty.displayName = "SelectEmpty";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Arrow: () => SelectArrow,
	Backdrop: () => SelectBackdrop,
	Clear: () => SelectClear,
	Empty: () => SelectEmpty,
	FilterProvider: () => SelectFilterProvider,
	Group: () => SelectGroup,
	GroupLabel: () => SelectGroupLabel,
	Icon: () => SelectIcon,
	Input: () => SelectInput,
	Item: () => SelectItem,
	ItemIndicator: () => SelectItemIndicator,
	ItemText: () => SelectItemText,
	Label: () => SelectLabel,
	List: () => SelectList,
	Popup: () => SelectPopup,
	Portal: () => SelectPortal,
	Positioner: () => SelectPositioner,
	Root: () => SelectRoot,
	ScrollDownArrow: () => SelectScrollDownArrow,
	ScrollUpArrow: () => SelectScrollUpArrow,
	Separator: () => SelectSeparator,
	Trigger: () => SelectTrigger,
	Value: () => SelectValue,
	useFilter: () => getFilter
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/value/SelectValueDataAttributes.mjs
var SelectValueDataAttributes_exports = /* @__PURE__ */ __exportAll({ placeholder: () => placeholder });
/**
* Present when the select doesn't have a value.
*/
const placeholder = "data-placeholder";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/icon/SelectIconDataAttributes.mjs
var SelectIconDataAttributes_exports = /* @__PURE__ */ __exportAll({ popupOpen: () => popupOpen });
/**
* Present when the corresponding popup is open.
*/
const popupOpen = popupOpen$1;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/backdrop/SelectBackdropDataAttributes.mjs
var SelectBackdropDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed$3,
	endingStyle: () => endingStyle$4,
	open: () => open$3,
	startingStyle: () => startingStyle$4
});
/**
* Present when the select is open.
*/
const open$3 = open$4;
/**
* Present when the select is closed.
*/
const closed$3 = closed$4;
/**
* Present when the select begins animating in.
*/
const startingStyle$4 = startingStyle$5;
/**
* Present when the select is animating out.
*/
const endingStyle$4 = endingStyle$5;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/positioner/SelectPositionerDataAttributes.mjs
var SelectPositionerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$2,
	anchorHidden: () => anchorHidden,
	closed: () => closed$2,
	instant: () => instant$1,
	open: () => open$2,
	side: () => side$4
});
/**
* Present when the select popup is open.
*/
const open$2 = open$4;
/**
* Present when the select popup is closed.
*/
const closed$2 = closed$4;
/**
* Present when the anchor is hidden.
*/
const anchorHidden = anchorHidden$1;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$4 = side$5;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$2 = align$3;
/**
* Present if animations should be instant.
* @type {'click' | 'dismiss'}
*/
const instant$1 = "data-instant";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/popup/SelectPopupDataAttributes.mjs
var SelectPopupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align$1,
	closed: () => closed$1,
	endingStyle: () => endingStyle$3,
	instant: () => instant,
	open: () => open$1,
	side: () => side$3,
	startingStyle: () => startingStyle$3
});
/**
* Present when the select is open.
*/
const open$1 = open$4;
/**
* Present when the select is closed.
*/
const closed$1 = closed$4;
/**
* Present when the select begins animating in.
*/
const startingStyle$3 = startingStyle$5;
/**
* Present when the select is animating out.
*/
const endingStyle$3 = endingStyle$5;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$3 = side$5;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align$1 = align$3;
/**
* Present if animations should be instant.
* @type {'click' | 'dismiss'}
*/
const instant = "data-instant";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/item/SelectItemDataAttributes.mjs
var SelectItemDataAttributes_exports = /* @__PURE__ */ __exportAll({
	disabled: () => disabled$1,
	highlighted: () => highlighted$1,
	selected: () => selected$1
});
/**
* Present when the select item is selected.
*/
const selected$1 = "data-selected";
/**
* Present when the select item is highlighted.
*/
const highlighted$1 = "data-highlighted";
/**
* Present when the select item is disabled.
*/
const disabled$1 = "data-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/item-indicator/SelectItemIndicatorDataAttributes.mjs
var SelectItemIndicatorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	endingStyle: () => endingStyle$2,
	selected: () => selected,
	startingStyle: () => startingStyle$2
});
/**
* Present when the select item is selected.
*/
const selected = "data-selected";
/**
* Present when the indicator begins animating in.
*/
const startingStyle$2 = startingStyle$6;
/**
* Present when the indicator is animating out.
*/
const endingStyle$2 = endingStyle$6;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/arrow/SelectArrowDataAttributes.mjs
var SelectArrowDataAttributes_exports = /* @__PURE__ */ __exportAll({
	align: () => align,
	closed: () => closed,
	open: () => open,
	side: () => side$2,
	uncentered: () => uncentered
});
/**
* Present when the select popup is open.
*/
const open = open$4;
/**
* Present when the select popup is closed.
*/
const closed = closed$4;
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$2 = side$5;
/**
* Indicates how the popup is aligned relative to specified side.
* @type {'start' | 'center' | 'end'}
*/
const align = align$3;
/**
* Present when the select arrow is uncentered.
*/
const uncentered = "data-uncentered";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/scroll-down-arrow/SelectScrollDownArrowDataAttributes.mjs
var SelectScrollDownArrowDataAttributes_exports = /* @__PURE__ */ __exportAll({
	direction: () => direction$1,
	endingStyle: () => endingStyle$1,
	side: () => side$1,
	startingStyle: () => startingStyle$1,
	visible: () => visible$1
});
/**
* Present when the scroll arrow begins animating in.
*/
const startingStyle$1 = startingStyle$5;
/**
* Present when the scroll arrow is animating out.
*/
const endingStyle$1 = endingStyle$5;
/**
* Indicates the direction of the scroll arrow.
* @type {'down'}
*/
const direction$1 = "data-direction";
/**
* Present when the scroll arrow is visible.
*/
const visible$1 = "data-visible";
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side$1 = side$5;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/scroll-up-arrow/SelectScrollUpArrowDataAttributes.mjs
var SelectScrollUpArrowDataAttributes_exports = /* @__PURE__ */ __exportAll({
	direction: () => direction,
	endingStyle: () => endingStyle,
	side: () => side,
	startingStyle: () => startingStyle,
	visible: () => visible
});
/**
* Present when the scroll arrow begins animating in.
*/
const startingStyle = startingStyle$5;
/**
* Present when the scroll arrow is animating out.
*/
const endingStyle = endingStyle$5;
/**
* Indicates the direction of the scroll arrow.
* @type {'up'}
*/
const direction = "data-direction";
/**
* Present when the scroll arrow is visible.
*/
const visible = "data-visible";
/**
* Indicates which side the popup is positioned relative to the trigger.
* @type {'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
*/
const side = side$5;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/input/SelectInputDataAttributes.mjs
var SelectInputDataAttributes_exports = /* @__PURE__ */ __exportAll({ highlighted: () => highlighted });
/**
* Present while the input shows its focus ring.
* Cleared when keyboard navigation highlights an item.
*/
const highlighted = "data-highlighted";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/clear/SelectClearDataAttributes.mjs
var SelectClearDataAttributes_exports = /* @__PURE__ */ __exportAll({ disabled: () => disabled });
/**
* Present when the button is disabled.
*/
const disabled = "data-disabled";
//#endregion
export { SelectArrowDataAttributes_exports as a, SelectPopupDataAttributes_exports as c, SelectIconDataAttributes_exports as d, SelectValueDataAttributes_exports as f, SelectScrollDownArrowDataAttributes_exports as i, SelectPositionerDataAttributes_exports as l, SelectInputDataAttributes_exports as n, SelectItemIndicatorDataAttributes_exports as o, index_parts_exports as p, SelectScrollUpArrowDataAttributes_exports as r, SelectItemDataAttributes_exports as s, SelectClearDataAttributes_exports as t, SelectBackdropDataAttributes_exports as u };
