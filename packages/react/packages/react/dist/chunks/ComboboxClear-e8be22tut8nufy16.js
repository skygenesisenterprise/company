"use client";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { T as isElement } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { H as getTarget, U as ownerDocument, V as contains, j as stopEvent } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, S as listNavigation, r as clearPress, t as cancelOpen, v as inputPress, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { p as triggerOpenStateMapping } from "./PopupTree-ent95ennb1dvdap5.js";
import { t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { i as isInteractiveElement } from "./element-frweub583y6y33kh.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { a as useFieldRootContext, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { t as getHighlightReason } from "./getHighlightReason-i10as0lqmi23wtel.js";
import { t as useClick } from "./useClick-fl9gnoto3gtcjfa1.js";
import { D as useComboboxDisabledContext, O as useComboboxInputValueContext, T as getComboboxPopupId, f as useListEmpty, k as useComboboxRootContext, p as usePopupSide, y as triggerStateAttributesMapping } from "./ComboboxEmpty-j2givnlbosjgapb6.js";
import { n as resolveAriaLabelledBy } from "./resolveAriaLabelledBy-da4a5sa69bxdjsl4.js";
import { t as isMouseWithinBounds } from "./getPseudoElementBounds-iqx5q6cizg0wg4se.js";
import { t as usePopupTypeahead } from "./usePopupTypeahead-hdbk7t2coq1rpqq6.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/utils/handleInputPress.mjs
function handleInputPress(event, store, disabled, shouldIgnoreTarget) {
	if (event.baseUIHandlerPrevented) return;
	const target = getTarget(event.nativeEvent);
	const targetElement = isElement(target) ? target : null;
	if (targetElement && !contains(event.currentTarget, targetElement)) return;
	if (targetElement !== event.currentTarget && (shouldIgnoreTarget?.(targetElement) || isInteractiveElement(targetElement, event.currentTarget))) return;
	event.preventDefault();
	if (disabled) return;
	store.context.inputRef.current?.focus();
	if (store.state.openOnInputClick) store.setOpen(true, createChangeEventDetails(inputPress, event.nativeEvent));
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/trigger/ComboboxTrigger.mjs
/**
* A button that opens the popup.
* Renders a `<button>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxTrigger = /*#__PURE__*/ React$1.forwardRef(function ComboboxTrigger(componentProps, forwardedRef) {
	const { render, className, nativeButton = true, disabled: disabledProp = false, id: idProp, style, ...elementProps } = componentProps;
	const { state: fieldState, disabled: fieldDisabled, setTouched, validationMode, validation } = useFieldRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const store = useComboboxRootContext();
	const selectionMode = store.useState("selectionMode");
	const comboboxDisabled = useComboboxDisabledContext();
	const readOnly = store.useState("readOnly");
	const required = store.useState("required");
	const positionerElement = store.useState("positionerElement");
	const listElement = store.useState("listElement");
	const storedPopupId = store.useState("popupElementId");
	const triggerProps = store.useState("triggerProps", true);
	const inputInsidePopup = store.useState("inputInsidePopup");
	const rootId = store.useState("id");
	const comboboxLabelId = store.useState("labelId");
	const open = store.useState("open");
	const selectedValue = store.useState("selectedValue");
	const activeIndex = store.useState("activeIndex");
	const selectedIndex = store.useState("selectedIndex");
	const hasSelectedValue = store.useState("hasSelectedValue");
	const inputValue = useComboboxInputValueContext();
	const focusTimeout = useTimeout();
	const disabled = fieldDisabled || comboboxDisabled || disabledProp;
	const listEmpty = useListEmpty();
	const popupSide = usePopupSide(store);
	const triggerRef = React$1.useRef(null);
	const setFocused = useSetFieldFocused(disabled, triggerRef);
	useLabelableId({ id: inputInsidePopup ? idProp : void 0 });
	const id = inputInsidePopup ? idProp ?? rootId : idProp;
	const ariaLabelledBy = resolveAriaLabelledBy(fieldLabelId, comboboxLabelId);
	let ariaControls;
	if (open && inputInsidePopup) ariaControls = storedPopupId ?? getComboboxPopupId(rootId);
	else if (open) ariaControls = listElement?.id;
	const currentPointerTypeRef = React$1.useRef("");
	function trackPointerType(event) {
		currentPointerTypeRef.current = event.pointerType;
	}
	const { reference: triggerTypeaheadProps } = usePopupTypeahead(store.interactions, {
		enabled: !open && !readOnly && !comboboxDisabled && selectionMode === "single",
		listRef: store.context.labelsRef,
		activeIndex,
		selectedIndex,
		onMatch(index) {
			const nextSelectedValue = store.context.valuesRef.current[index];
			if (nextSelectedValue !== void 0) store.context.setSelectedValue(nextSelectedValue, createChangeEventDetails(none));
		}
	});
	const { reference: triggerClickProps } = useClick(store.interactions, {
		enabled: !comboboxDisabled,
		event: "mousedown",
		stickIfOpen: false
	});
	const { buttonRef, getButtonProps } = useButton({
		native: nativeButton,
		disabled
	});
	const state = {
		...fieldState,
		readOnly,
		open,
		disabled,
		popupSide,
		listEmpty,
		placeholder: selectionMode === "none" ? false : !hasSelectedValue
	};
	const setTriggerElement = store.useStateSetter("triggerElement");
	return useRenderElement("button", componentProps, {
		ref: [
			forwardedRef,
			buttonRef,
			triggerRef,
			setTriggerElement
		],
		state,
		props: [
			triggerProps,
			triggerClickProps,
			triggerTypeaheadProps,
			{
				id,
				tabIndex: inputInsidePopup ? 0 : -1,
				role: inputInsidePopup ? "combobox" : void 0,
				"aria-expanded": open,
				"aria-haspopup": inputInsidePopup ? "dialog" : "listbox",
				"aria-controls": ariaControls,
				"aria-required": inputInsidePopup ? required || void 0 : void 0,
				"aria-readonly": inputInsidePopup ? readOnly || void 0 : void 0,
				"aria-labelledby": ariaLabelledBy,
				onPointerDown: trackPointerType,
				onPointerEnter: trackPointerType,
				onFocus() {
					setFocused(true);
					if (disabled) return;
					focusTimeout.start(0, store.context.forceMount);
				},
				onBlur(event) {
					if (contains(positionerElement, event.relatedTarget)) return;
					setTouched(true);
					setFocused(false);
					if (validationMode === "onBlur") {
						const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
						validation.commit(valueToValidate);
					}
				},
				onMouseDown(event) {
					if (disabled) return;
					if (!inputInsidePopup) store.interactions.set("anchorElement", event.currentTarget);
					store.context.forceMount();
					if (currentPointerTypeRef.current !== "touch") {
						store.context.inputRef.current?.focus();
						if (!inputInsidePopup) event.preventDefault();
					}
					if (open) return;
					const doc = ownerDocument(event.currentTarget);
					function handleMouseUp(mouseEvent) {
						const currentTriggerElement = store.state.triggerElement;
						if (!currentTriggerElement) return;
						const mouseUpTarget = getTarget(mouseEvent);
						const positioner = store.state.positionerElement;
						const list = store.state.listElement;
						if (contains(currentTriggerElement, mouseUpTarget) || contains(positioner, mouseUpTarget) || contains(list, mouseUpTarget)) return;
						if (isMouseWithinBounds(mouseEvent, currentTriggerElement)) return;
						store.setOpen(false, createChangeEventDetails(cancelOpen, mouseEvent));
					}
					if (inputInsidePopup) doc.addEventListener("mouseup", handleMouseUp, { once: true });
				},
				onKeyDown(event) {
					if (event.key === "ArrowDown" || event.key === "ArrowUp") {
						stopEvent(event);
						store.setOpen(true, createChangeEventDetails(listNavigation, event.nativeEvent));
						store.context.inputRef.current?.focus();
					}
				}
			},
			validation.getValidationProps(disabled, elementProps),
			getButtonProps
		],
		stateAttributesMapping: triggerStateAttributesMapping
	});
});
ComboboxTrigger.displayName = "ComboboxTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/icon/ComboboxIcon.mjs
/**
* An icon that indicates that the trigger button opens the popup.
* Renders a `<span>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxIcon = /*#__PURE__*/ React$1.forwardRef(function ComboboxIcon(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	return useRenderElement("span", componentProps, {
		ref: forwardedRef,
		props: [{
			"aria-hidden": true,
			children: "▼"
		}, elementProps]
	});
});
ComboboxIcon.displayName = "ComboboxIcon";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/combobox/clear/ComboboxClear.mjs
const stateAttributesMapping = {
	...transitionStatusMapping,
	...triggerOpenStateMapping
};
/**
* Clears the value when clicked.
* Renders a `<button>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
const ComboboxClear = /*#__PURE__*/ React$1.forwardRef(function ComboboxClear(componentProps, forwardedRef) {
	const { render, className, disabled: disabledProp = false, nativeButton = true, keepMounted = false, style, ...elementProps } = componentProps;
	const { disabled: fieldDisabled } = useFieldRootContext();
	const store = useComboboxRootContext();
	const selectionMode = store.useState("selectionMode");
	const comboboxDisabled = store.useState("disabled");
	const readOnly = store.useState("readOnly");
	const open = store.useState("open");
	const selectedValue = store.useState("selectedValue");
	const hasSelectionChips = store.useState("hasSelectionChips");
	const inputValue = useComboboxInputValueContext();
	let visible = false;
	if (selectionMode === "none") visible = inputValue !== "";
	else if (selectionMode === "single") visible = selectedValue != null;
	else visible = hasSelectionChips;
	const disabled = fieldDisabled || comboboxDisabled || disabledProp;
	const { buttonRef, getButtonProps } = useButton({
		native: nativeButton,
		disabled
	});
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(visible);
	const state = {
		disabled,
		visible,
		open,
		transitionStatus
	};
	useOpenChangeComplete({
		open: visible,
		ref: store.context.clearRef,
		onComplete() {
			if (!visible) setMounted(false);
		}
	});
	const element = useRenderElement("button", componentProps, {
		state,
		ref: [
			forwardedRef,
			buttonRef,
			store.context.clearRef
		],
		props: [
			{
				tabIndex: -1,
				children: "x",
				onMouseDown(event) {
					event.preventDefault();
				},
				onClick(event) {
					if (disabled || readOnly) return;
					const type = getHighlightReason(event);
					store.context.setInputValue("", createChangeEventDetails(clearPress, event.nativeEvent));
					if (selectionMode !== "none") {
						store.context.setSelectedValue(Array.isArray(selectedValue) ? [] : null, createChangeEventDetails(clearPress, event.nativeEvent));
						store.context.setIndices({
							activeIndex: null,
							selectedIndex: null,
							type,
							event: event.nativeEvent
						});
					} else store.context.setIndices({
						activeIndex: null,
						type,
						event: event.nativeEvent
					});
					store.context.inputRef.current?.focus();
				}
			},
			elementProps,
			getButtonProps
		],
		stateAttributesMapping
	});
	if (!(keepMounted || mounted)) return null;
	return element;
});
ComboboxClear.displayName = "ComboboxClear";
//#endregion
export { handleInputPress as i, ComboboxIcon as n, ComboboxTrigger as r, ComboboxClear as t };
