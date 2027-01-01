"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, f as useMergedRefs, i as mergeProps, n as useRenderElement, o as EMPTY_ARRAY, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { c as DROPDOWN_COLLISION_AVOIDANCE, t as FloatingPortal } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { c as platform, v as rectToClientRect, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { H as getTarget, P as webkit, U as ownerDocument, V as contains, k as isVirtualClick, v as isElementDisabled } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { I as windowResize, L as createChangeEventDetails, R as createGenericEventDetails, t as cancelOpen, w as none, y as itemPress } from "./reason-parts-obo7xu8zj57hocn5.js";
import { d as popupTransitionStateMapping, f as pressableTriggerOpenStateMapping, p as triggerOpenStateMapping } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { f as popupOpen$1, p as pressed$1, t as getFloatingFocusElement } from "./element-k80ketbe1h0qw4wf.js";
import { n as useDismiss } from "./useUnmountAfterClose-muu7g6tmcyl00on7.js";
import { n as useAnimationFrame } from "./useAnimationFrame-o1flvkgf49ckfjbk.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { _ as useSingleAnchorPopupRoot, c as FOCUSABLE_POPUP_PROPS, n as createInitialPopupStoreState, r as createPopupStoreContext, s as popupStoreSelectors } from "./store-eklejlcwrtuvzwv5.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { n as visuallyHiddenInput, r as visuallyHiddenInputPinned } from "./visuallyHidden-cdp68c7k4fh6chfm.js";
import { n as getDisabledMountTransitionStyles, r as useAnchorPositioning, t as usePositioner } from "./usePositioner-nhlcaem06urwa0ol.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { t as usePreviousValue } from "./usePreviousValue-n96ow6zww0fa11mp.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import { a as useFieldRootContext, c as fieldValidityMapping, n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
import { n as useFormContext } from "./FormContext-jud5f525ucllki1a.js";
import { t as useLabelableId } from "./useLabelableId-eraq8d15kw92shwf.js";
import { r as useLabel } from "./useLabel-ia737qc95mwgricu.js";
import { t as useSetFieldFocused } from "./useSetFieldFocused-im7d3ffmibzc77bz.js";
import { t as useRegisterFieldControl } from "./useRegisterFieldControl-clsxysy9xh9d8thw.js";
import { t as useValueChanged } from "./useValueChanged-i0vw0c90e1ha09fv.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { r as dispatchClickWithModifiers, t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { t as handleHiddenInputInvalid } from "./handleHiddenInputInvalid-olkg1mdxj36jeq7x.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { n as normalizeScrollOffset, t as getMaxScrollOffset } from "./scrollEdges-mu33th05extl4rh3.js";
import { a as defaultItemEquality, c as isSelectedValueDirty, f as useOnFirstRender, i as compareItemEquality, l as removeItem, n as ValuePopupStore, o as findItemIndex, r as valuePopupSelectors, s as findSelectionIndex, t as getHiddenInputType } from "./getHiddenInputType-ocsu7oz89j6j96sq.js";
import { i as useOpenInteractionType, r as InternalBackdrop, t as FloatingFocusManager } from "./FloatingFocusManager-e6mmmshqvgs5trx9.js";
import { o as useListNavigation, t as getHighlightReason } from "./getHighlightReason-o552xepb2ffa0i7p.js";
import { t as useClick } from "./useClick-cl4dvvc7oiq3tgod.js";
import { a as resolveSelectedLabel, i as resolveMultipleLabels, n as hasNullItemLabel, o as stringifyAsLabel, s as stringifyAsValue } from "./resolveValueLabel-c76083bwrdb2vrsa.js";
import { t as useStoreIdSetter } from "./useStoreIdSetter-lacah6otmwlt52jr.js";
import { n as resolveAriaLabelledBy, t as getDefaultLabelId } from "./resolveAriaLabelledBy-da4a5sa69bxdjsl4.js";
import { t as isMouseWithinBounds } from "./getPseudoElementBounds-eyubswx13s3yal9u.js";
import { t as usePopupTypeahead } from "./usePopupTypeahead-cjvfmy37g42xjk40.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { t as useAnchoredPopupScrollLock } from "./useAnchoredPopupScrollLock-eafjzegdw48g8iuw.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import { t as ItemIndicator } from "./ItemIndicator-mzy5hfzxbnh68ep4.js";
import { t as ListboxSeparator } from "./ListboxSeparator-j7po9u05cac8145j.js";
import { n as useToolbarRootContext } from "./ToolbarRootContext-nhrxil3uz8i24qet.js";
import { a as COMPOSITE_KEYS } from "./composite-fj5at5ezpm9jwin6.js";
import { t as isKeyboardOpen } from "./isKeyboardOpen-dazri78t945uwyvg.js";
import { n as styleDisableScrollbar } from "./styles-g17rkf01ycb5g2ta.js";
import { n as useCSPContext } from "./CSPContext-bs5zbymzfrqfdwke.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/root/SelectRootContext.mjs
const SelectRootContext = /*#__PURE__*/ React$1.createContext(void 0);
SelectRootContext.displayName = "SelectRootContext";
const SelectSelectionContext = /*#__PURE__*/ React$1.createContext(null);
SelectSelectionContext.displayName = "SelectSelectionContext";
const SelectDisabledContext = /*#__PURE__*/ React$1.createContext(false);
SelectDisabledContext.displayName = "SelectDisabledContext";
function useSelectRootContext() {
	const store = React$1.useContext(SelectRootContext);
	if (store === void 0) throw new Error(formatErrorMessage(60, "SelectRootContext is missing. Select parts must be placed within <Select.Root>."));
	return store;
}
function useSelectSelectionContext() {
	const selection = React$1.useContext(SelectSelectionContext);
	if (selection === null) throw new Error(formatErrorMessage(60, "SelectRootContext is missing. Select parts must be placed within <Select.Root>."));
	return selection;
}
function useSelectDisabledContext() {
	return React$1.useContext(SelectDisabledContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/store.mjs
/** What each item publishes through the list, in list order. */
/**
* Non-reactive values shared with the select parts. Nothing here is observable through
* `selectors`, so writing to a ref never notifies subscribers.
*/
const selectors = {
	...valuePopupSelectors,
	items: (state) => state.items,
	hasNullItemLabel: (state, enabled) => enabled && hasNullItemLabel(state.items),
	multiple: (state) => state.selectionMode === "multiple",
	highlightItemOnHover: (state) => state.highlightItemOnHover,
	hasSelectedValue: (state) => {
		const { selectedValue, itemToStringValue } = state;
		if (selectedValue == null) return false;
		if (state.selectionMode === "multiple" && Array.isArray(selectedValue)) return selectedValue.length > 0;
		return stringifyAsValue(selectedValue, itemToStringValue) !== "";
	},
	isActiveWhileOpen: (state, index) => popupStoreSelectors.open(state) && state.activeIndex === index,
	isSelected: (state, itemValue) => {
		const comparer = state.isItemEqualToValue;
		const selectedValue = state.selectedValue;
		if (state.selectionMode === "multiple") return Array.isArray(selectedValue) && selectedValue.some((selectedItem) => compareItemEquality(itemValue, selectedItem, comparer));
		return compareItemEquality(itemValue, selectedValue, comparer);
	},
	keyboardOpen: (state) => state.keyboardOpen,
	navigateFromSelected: (state) => state.navigateFromSelected,
	inputProps: (state) => state.inputProps,
	highlightedItemId: (state) => state.highlightedItem?.id || void 0,
	itemRoot: (state) => state.itemRoot,
	scrollUpArrowVisible: (state) => state.scrollUpArrowVisible,
	scrollDownArrowVisible: (state) => state.scrollDownArrowVisible,
	hasScrollArrows: (state) => state.hasScrollArrows
};
var SelectStore = class extends ValuePopupStore {
	getAnchorElement(state) {
		return state.triggerElement;
	}
	setState(newState) {
		const previous = this.state;
		const selectionAnchor = popupStoreSelectors.open(newState) && popupStoreSelectors.transitionStatus(newState) === void 0 ? newState.selectionAnchor : newState.selectedValue;
		if (selectionAnchor === previous.selectionAnchor && newState.itemValues === previous.itemValues && newState.isItemEqualToValue === previous.isItemEqualToValue && newState.selectionMode === previous.selectionMode) {
			super.setState(newState);
			return;
		}
		const selectedIndex = findSelectionIndex(newState.itemValues, selectionAnchor, newState.isItemEqualToValue, newState.selectionMode === "multiple");
		super.setState({
			...newState,
			selectionAnchor,
			selectedIndex
		});
	}
	prepareOpenChange(nextOpen, eventDetails) {
		return {
			...super.prepareOpenChange(nextOpen, eventDetails),
			keyboardOpen: nextOpen && isKeyboardOpen(eventDetails.reason, eventDetails.event)
		};
	}
	prepareUnmount() {
		return {
			activeIndex: null,
			openMethod: null,
			scrollUpArrowVisible: false,
			scrollDownArrowVisible: false
		};
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/popup/utils.mjs
function clearStyles(element, originalStyles) {
	if (element) Object.assign(element.style, originalStyles);
}
function getMaxScrollTop(scroller) {
	return getMaxScrollOffset(scroller.scrollHeight, scroller.clientHeight);
}
const LIST_FUNCTIONAL_STYLES = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-provider/SelectFilterProviderContext.mjs
/**
* What `Select.FilterProvider` hands to the root directly inside it: the filterable root
* implementation (the provider is its only importer) and the filter props.
*/
/** Non-null only directly below a provider. The root that consumes it resets it. */
const SelectFilterProviderContext = /*#__PURE__*/ React$1.createContext(null);
SelectFilterProviderContext.displayName = "SelectFilterProviderContext";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/root/SelectRoot.mjs
/** Set by the filter root, which keeps real focus on its input inside the popup. */
function SelectRootInternal(props) {
	const { id, value: valueProp, defaultValue = null, onValueChange, open: openProp, defaultOpen = false, onOpenChange, name: nameProp, form, autoComplete, disabled: disabledProp = false, readOnly = false, required = false, modal = true, actionsRef, inputRef, onOpenChangeComplete, items, multiple = false, itemToStringLabel, itemToStringValue, isItemEqualToValue = defaultItemEquality, highlightItemOnHover = true, onItemHighlighted, children, filterable = false, allowEscape, resetOnPointerLeave } = props;
	const { clearErrors } = useFormContext();
	const { setDirty, setTouched, setFocused, validityData, setFilled, name: fieldName, disabled: fieldDisabled, validation, validationMode, setValidityData } = useFieldRootContext();
	const generatedId = useLabelableId({ id });
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const [value, setValueUnwrapped] = useControlled({
		controlled: valueProp,
		default: multiple ? defaultValue ?? EMPTY_ARRAY : defaultValue,
		name: "Select",
		state: "value"
	});
	const listRef = React$1.useRef([]);
	const labelsRef = React$1.useRef([]);
	const popupRef = React$1.useRef(null);
	const scrollHandlerRef = React$1.useRef(null);
	const scrollArrowsMountedCountRef = React$1.useRef(0);
	const valueRef = React$1.useRef(null);
	const valuesRef = React$1.useRef([]);
	const typingRef = React$1.useRef(false);
	const firstItemTextRef = React$1.useRef(null);
	const itemTextRefsRef = React$1.useRef(EMPTY_ARRAY);
	const selectionRef = React$1.useRef({
		allowSelectedMouseUp: false,
		allowUnselectedMouseUp: false,
		dragY: 0
	});
	const alignItemWithTriggerActiveRef = React$1.useRef(false);
	const initialValueRef = React$1.useRef(value);
	const handleOpenChange = useStableCallback((nextOpen, eventDetails) => {
		onOpenChange?.(nextOpen, eventDetails);
		if (eventDetails.isCanceled) return;
		if (!nextOpen && (eventDetails.reason === "focus-out" || eventDetails.reason === "outside-press")) {
			setTouched(true);
			setFocused(false);
			if (validationMode === "onBlur") validation.commit(value);
		}
	});
	const { store, open } = useSingleAnchorPopupRoot({
		open: openProp,
		defaultOpen,
		onOpenChange: handleOpenChange,
		onOpenChangeComplete,
		actionsRef
	}, (initialState, defaultPopupId) => new SelectStore({
		...createInitialPopupStoreState(defaultPopupId),
		...initialState,
		id: generatedId,
		labelId: void 0,
		modal,
		selectionMode: multiple ? "multiple" : "single",
		disabled,
		readOnly,
		required,
		highlightItemOnHover,
		itemToStringLabel,
		itemToStringValue,
		isItemEqualToValue,
		selectedValue: value,
		items,
		forceMounted: false,
		openMethod: null,
		instantType: void 0,
		activeIndex: null,
		selectedIndex: null,
		itemRoot: {
			props: EMPTY_OBJECT,
			multiple,
			disabled,
			readOnly,
			isItemEqualToValue
		},
		triggerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: false,
		scrollDownArrowVisible: false,
		hasScrollArrows: false,
		keyboardOpen: false,
		navigateFromSelected: false,
		inputProps: EMPTY_OBJECT,
		highlightedItem: void 0,
		itemValues: EMPTY_ARRAY,
		selectionAnchor: value
	}, {
		...createPopupStoreContext(),
		isItemEqualToValue,
		setValue: NOOP,
		onItemToggle: NOOP,
		handleScrollArrowVisibility: NOOP,
		syncHighlight: NOOP,
		listRef,
		popupRef,
		scrollHandlerRef,
		scrollArrowsMountedCountRef,
		valueRef,
		valuesRef,
		labelsRef,
		typingRef,
		selectionRef,
		firstItemTextRef,
		itemTextRefsRef,
		alignItemWithTriggerActiveRef,
		initialValueRef,
		filterable
	}, selectors));
	const { openMethod, triggerProps: interactionTypeProps } = useOpenInteractionType(open);
	const activeIndex = store.useState("activeIndex");
	const selectedIndex = store.useState("selectedIndex");
	const keyboardOpen = store.useState("keyboardOpen");
	const navigateFromSelected = store.useState("navigateFromSelected");
	const triggerElement = store.useState("triggerElement");
	const previousOpenMethod = usePreviousValue(openMethod);
	const renderedOpenMethod = openMethod ?? previousOpenMethod;
	const fieldStringValue = React$1.useMemo(() => {
		if (multiple && Array.isArray(value)) return value.map((currentValue) => stringifyAsValue(currentValue, itemToStringValue));
		return stringifyAsValue(value, itemToStringValue);
	}, [
		multiple,
		value,
		itemToStringValue
	]);
	const serializedValue = multiple ? "" : fieldStringValue;
	const controlRef = useValueAsRef(triggerElement);
	const getStringifiedValueForForm = useStableCallback(() => fieldStringValue);
	useRegisterFieldControl(controlRef, generatedId, value, getStringifiedValueForForm, !disabled, nameProp);
	const hasSelectedValue = multiple ? Array.isArray(value) && value.length > 0 : value != null && serializedValue !== "";
	useIsoLayoutEffect(() => {
		setFilled(hasSelectedValue);
	}, [hasSelectedValue, setFilled]);
	useValueChanged(value, () => {
		clearErrors(name);
		setDirty(isSelectedValueDirty(value, validityData.initialValue, isItemEqualToValue));
		validation.change(value);
	});
	const setValue = useStableCallback((nextValue, eventDetails, toggledItem) => {
		onValueChange?.(nextValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setValueUnwrapped(nextValue);
		if (toggledItem) store.context.onItemToggle(toggledItem.value, eventDetails);
	});
	const handleScrollArrowVisibility = useStableCallback((scroller) => {
		const maxScrollTop = getMaxScrollTop(scroller);
		const scrollTop = normalizeScrollOffset(scroller.scrollTop, maxScrollTop);
		const shouldShowUp = scrollTop > 0;
		const shouldShowDown = scrollTop < maxScrollTop;
		store.set("scrollUpArrowVisible", shouldShowUp);
		store.set("scrollDownArrowVisible", shouldShowDown);
	});
	const click = useClick(store, {
		enabled: !disabled,
		event: "mousedown"
	});
	const dismiss = useDismiss(store);
	const highlightEventRef = React$1.useRef(void 0);
	const reportedHighlightRef = React$1.useRef({
		index: null,
		value: void 0
	});
	function syncHighlight() {
		const index = store.state.activeIndex;
		const item = index === null ? void 0 : listRef.current[index];
		if (item?.isConnected === false) return;
		if (filterable) store.set("highlightedItem", item ?? void 0);
		const value = index === null ? void 0 : valuesRef.current[index];
		const reported = reportedHighlightRef.current;
		if (index !== null && value === void 0 || index === reported.index && compareItemEquality(value, reported.value, isItemEqualToValue)) return;
		const event = highlightEventRef.current;
		highlightEventRef.current = void 0;
		reportedHighlightRef.current = {
			index,
			value
		};
		onItemHighlighted?.(value, createGenericEventDetails(getHighlightReason(event), event, { index: index ?? -1 }));
	}
	useIsoLayoutEffect(() => store.context.syncHighlight(), [activeIndex, store]);
	const navigationSelectedIndex = filterable && !navigateFromSelected ? null : selectedIndex;
	const listNavigation = useListNavigation(store, {
		enabled: !disabled,
		listRef,
		activeIndex,
		selectedIndex: navigationSelectedIndex,
		disabledIndices: EMPTY_ARRAY,
		virtual: filterable,
		focusItemOnOpen: filterable ? keyboardOpen || navigationSelectedIndex !== null : void 0,
		loopFocus: filterable,
		allowEscape,
		resetOnPointerLeave,
		onNavigate(nextActiveIndex, event) {
			if (nextActiveIndex === null && !open) return;
			if (nextActiveIndex !== store.state.activeIndex) highlightEventRef.current = event?.nativeEvent;
			store.set("activeIndex", nextActiveIndex);
		},
		focusItemOnHover: highlightItemOnHover
	});
	const typeahead = usePopupTypeahead(store, {
		enabled: !disabled && (open ? !filterable : !readOnly && !multiple),
		listRef: labelsRef,
		activeIndex,
		selectedIndex,
		disabledIndices: (index) => isElementDisabled(listRef.current[index]),
		onMatch(index, event) {
			if (open) {
				if (index !== store.state.activeIndex) highlightEventRef.current = event.nativeEvent;
				store.set("activeIndex", index);
			} else setValue(valuesRef.current[index], createChangeEventDetails(none));
		},
		onTyping(typing) {
			typingRef.current = typing;
		}
	});
	const openTriggerProps = React$1.useMemo(() => {
		if (!filterable) return listNavigation.reference;
		if (!listNavigation.trigger) return EMPTY_OBJECT;
		const { onFocus, ...rest } = listNavigation.trigger;
		return rest;
	}, [
		filterable,
		listNavigation.reference,
		listNavigation.trigger
	]);
	store.useSyncedValue("inputProps", filterable ? listNavigation.reference ?? EMPTY_OBJECT : EMPTY_OBJECT);
	const mergedTriggerProps = React$1.useMemo(() => mergeProps(typeahead.reference, openTriggerProps, dismiss.reference, click.reference, interactionTypeProps), [
		click.reference,
		typeahead.reference,
		openTriggerProps,
		dismiss.reference,
		interactionTypeProps
	]);
	const popupProps = React$1.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, filterable ? EMPTY_OBJECT : typeahead.floating, listNavigation.floating, dismiss.floating), [
		filterable,
		typeahead.floating,
		listNavigation.floating,
		dismiss.floating
	]);
	const itemProps = listNavigation.item ?? EMPTY_OBJECT;
	const itemRoot = React$1.useMemo(() => ({
		props: itemProps,
		multiple,
		disabled,
		readOnly,
		isItemEqualToValue
	}), [
		itemProps,
		multiple,
		disabled,
		readOnly,
		isItemEqualToValue
	]);
	store.useContextCallback("isItemEqualToValue", isItemEqualToValue);
	store.useContextCallback("setValue", setValue);
	store.useContextCallback("handleScrollArrowVisibility", handleScrollArrowVisibility);
	store.useContextCallback("syncHighlight", syncHighlight);
	useOnFirstRender(() => {
		store.update({
			popupProps,
			activeTriggerProps: mergedTriggerProps,
			itemRoot
		});
	});
	store.useSyncedValues({
		id: generatedId,
		modal,
		selectionMode: multiple ? "multiple" : "single",
		disabled,
		readOnly,
		required,
		highlightItemOnHover,
		selectedValue: value,
		popupProps,
		activeTriggerProps: mergedTriggerProps,
		itemRoot,
		items,
		itemToStringLabel,
		itemToStringValue,
		isItemEqualToValue,
		openMethod: renderedOpenMethod
	});
	const ref = useMergedRefs(inputRef, validation.inputRef);
	const hiddenInputName = multiple ? void 0 : name;
	const hiddenInputs = React$1.useMemo(() => {
		if (!multiple || !Array.isArray(fieldStringValue) || !name) return null;
		return fieldStringValue.map((v) => /*#__PURE__*/ jsx("input", {
			type: "hidden",
			form,
			name,
			value: v,
			disabled
		}, v));
	}, [
		multiple,
		fieldStringValue,
		form,
		name,
		disabled
	]);
	const selection = React$1.useMemo(() => ({
		value,
		multiple
	}), [value, multiple]);
	return /*#__PURE__*/ jsxs(SelectRootContext.Provider, {
		value: store,
		children: [
			/*#__PURE__*/ jsx(SelectSelectionContext.Provider, {
				value: selection,
				children: /*#__PURE__*/ jsx(SelectDisabledContext.Provider, {
					value: disabled,
					children
				})
			}),
			/*#__PURE__*/ jsx("input", {
				...validation.getValidationProps(disabled, {
					onFocus() {
						store.state.triggerElement?.focus({ focusVisible: true });
					},
					onChange(event) {
						if (event.nativeEvent.defaultPrevented || disabled || readOnly) return;
						const nextValue = event.currentTarget.value;
						const details = createChangeEventDetails(none, event.nativeEvent);
						function handleChange() {
							if (multiple) return;
							const nextValueLower = nextValue.toLowerCase();
							let matchingIndex = valuesRef.current.findIndex((candidate) => stringifyAsValue(candidate, itemToStringValue).toLowerCase() === nextValueLower || stringifyAsLabel(candidate, itemToStringLabel).toLowerCase() === nextValueLower);
							if (matchingIndex === -1) matchingIndex = valuesRef.current.findIndex((_, index) => labelsRef.current[index]?.toLowerCase() === nextValueLower);
							const matchingValue = valuesRef.current[matchingIndex];
							if (matchingValue != null) setValue(matchingValue, details);
						}
						store.set("forceMounted", true);
						queueMicrotask(handleChange);
					}
				}),
				id: generatedId && hiddenInputName == null ? `${generatedId}-hidden-input` : void 0,
				form,
				name: hiddenInputName,
				type: getHiddenInputType(setValidityData !== NOOP, name, autoComplete, required, inputRef),
				autoComplete,
				value: serializedValue,
				disabled,
				required: required && !(multiple && hasSelectedValue),
				readOnly,
				ref,
				style: name ? visuallyHiddenInput : visuallyHiddenInputPinned,
				onInvalid: handleHiddenInputInvalid,
				tabIndex: -1,
				"aria-hidden": true,
				suppressHydrationWarning: true
			}),
			hiddenInputs
		]
	});
}
/**
* Groups all parts of the select.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
function SelectRoot(props) {
	const filter = React$1.useContext(SelectFilterProviderContext);
	if (filter === null) return /*#__PURE__*/ jsx(SelectRootInternal, { ...props });
	return /*#__PURE__*/ jsx(filter.Root, {
		...props,
		filterOptions: filter.options
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/label/SelectLabel.mjs
/**
* An accessible label that is automatically associated with the select trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectLabel = /*#__PURE__*/ React$1.forwardRef(function SelectLabel(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const elementPropsWithoutId = elementProps;
	delete elementPropsWithoutId.id;
	const fieldRootContext = useFieldRootContext();
	const store = useSelectRootContext();
	const triggerElement = store.useState("triggerElement");
	const rootId = store.useState("id");
	const defaultLabelId = getDefaultLabelId(rootId);
	const setLabelId = useStoreIdSetter(store, "labelId");
	const labelProps = useLabel({
		id: defaultLabelId,
		render,
		fallbackControlId: triggerElement?.id ?? rootId,
		setLabelId
	});
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		state: fieldRootContext.state,
		props: [labelProps, elementProps],
		stateAttributesMapping: fieldValidityMapping
	});
});
SelectLabel.displayName = "SelectLabel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/trigger/SelectTriggerDataAttributes.mjs
var SelectTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	dirty: () => dirty,
	disabled: () => disabled,
	filled: () => filled,
	focused: () => focused,
	invalid: () => invalid,
	placeholder: () => placeholder,
	popupOpen: () => popupOpen,
	popupSide: () => popupSide,
	pressed: () => pressed,
	readonly: () => readonly,
	required: () => required,
	touched: () => touched,
	valid: () => valid
});
/**
* Present when the corresponding select is open.
*/
const popupOpen = popupOpen$1;
/**
* Present when the trigger is pressed.
*/
const pressed = pressed$1;
/**
* Present when the select is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the select is readonly.
*/
const readonly = "data-readonly";
/**
* Indicates which side the corresponding popup is positioned relative to its anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null}
*/
const popupSide = "data-popup-side";
/**
* Present when the select is required.
*/
const required = "data-required";
/**
* Present when the select is in a valid state (when wrapped in Field.Root).
*/
const valid = "data-valid";
/**
* Present when the select is in an invalid state (when wrapped in Field.Root).
*/
const invalid = "data-invalid";
/**
* Present when the select has been touched (when wrapped in Field.Root).
*/
const touched = "data-touched";
/**
* Present when the select's value has changed (when wrapped in Field.Root).
*/
const dirty = "data-dirty";
/**
* Present when the select has a value (when wrapped in Field.Root).
*/
const filled = "data-filled";
/**
* Present when the select trigger is focused (when wrapped in Field.Root).
*/
const focused = "data-focused";
/**
* Present when the select doesn't have a value.
*/
const placeholder = "data-placeholder";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/filter-root/SelectFilterContext.mjs
/**
* The filter implementation that the filterable root hands to the parts below it. Only the root
* that `Select.FilterProvider` renders imports it, so a plain select never bundles it.
*/
/** Static below a filter root: the implementation never changes, so subscribers never re-render. */
const SelectFilterImplContext = /*#__PURE__*/ React$1.createContext(null);
SelectFilterImplContext.displayName = "SelectFilterImplContext";
function useSelectFilterImpl() {
	const impl = React$1.useContext(SelectFilterImplContext);
	return React$1.useContext(SelectRootContext)?.context.filterable ? impl : null;
}
/** Throws when a filter part renders in a select that isn't wrapped in `Select.FilterProvider`. */
function useSelectFilterPart(part) {
	if (useSelectFilterImpl() === null) throw new Error(formatErrorMessage(105, part, "<Select.%s> must be placed in a select wrapped in <Select.FilterProvider>. It reads the filter query and the matching items from the provider, which a plain select does not have. Wrap the <Select.Root> it belongs to in <Select.FilterProvider>. See https://base-ui.com/react/components/select#filtering"));
}
/** The hook a plain select's trigger calls in place of the injected one. */
function useUnfilteredTriggerProps() {
	return EMPTY_OBJECT;
}
const SelectFilterNavigationContext = /*#__PURE__*/ React$1.createContext({ virtualPressRef: { current: false } });
SelectFilterNavigationContext.displayName = "SelectFilterNavigationContext";
function useSelectFilterNavigationContext() {
	return React$1.useContext(SelectFilterNavigationContext);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/trigger/SelectTrigger.mjs
const SELECTED_DELAY = 400;
const stateAttributesMapping$1 = {
	...pressableTriggerOpenStateMapping,
	...fieldValidityMapping,
	popupSide: (side) => side ? { [popupSide]: side } : null,
	value: () => null
};
/**
* A button that opens the select popup.
* Renders a `<button>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectTrigger = /*#__PURE__*/ React$1.forwardRef(function SelectTrigger(componentProps, forwardedRef) {
	const { render, className, id: idProp, disabled: disabledProp = false, nativeButton = true, style, ...elementProps } = componentProps;
	const { setTouched, validationMode, validation, state: fieldState, disabled: fieldDisabled } = useFieldRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const store = useSelectRootContext();
	const readOnly = store.useState("readOnly");
	const required = store.useState("required");
	const selectDisabled = useSelectDisabledContext();
	const disabled = fieldDisabled || selectDisabled || disabledProp;
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const value = store.useState("selectedValue");
	const triggerProps = store.useState("triggerProps", true);
	const positionerElement = store.useState("positionerElement");
	const listElement = store.useState("listElement");
	const popupSideValue = store.useState("popupSide");
	const rootId = store.useState("id");
	const selectLabelId = store.useState("labelId");
	const hasSelectedValue = store.useState("hasSelectedValue");
	const popupSide = mounted && positionerElement ? popupSideValue : null;
	const id = idProp ?? rootId;
	const ariaLabelledBy = resolveAriaLabelledBy(fieldLabelId, selectLabelId);
	useLabelableId({ id: idProp });
	const positionerRef = useValueAsRef(positionerElement);
	const triggerRef = React$1.useRef(null);
	const setFocused = useSetFieldFocused(disabled, triggerRef);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const setTriggerElement = store.useStateSetter("triggerElement");
	const timeoutFocus = useTimeout();
	const selectedDelayTimeout = useTimeout();
	const removeMouseUpListenerRef = React$1.useRef(NOOP);
	React$1.useEffect(() => {
		if (open) {
			selectedDelayTimeout.start(SELECTED_DELAY, () => {
				store.context.selectionRef.current.allowUnselectedMouseUp = true;
				store.context.selectionRef.current.allowSelectedMouseUp = true;
			});
			return () => {
				selectedDelayTimeout.clear();
				removeMouseUpListenerRef.current();
			};
		}
		store.context.selectionRef.current = {
			allowSelectedMouseUp: false,
			allowUnselectedMouseUp: false,
			dragY: 0
		};
	}, [
		open,
		store,
		selectedDelayTimeout
	]);
	const filterTriggerProps = (useSelectFilterImpl()?.useTriggerProps ?? useUnfilteredTriggerProps)();
	const mergedProps = mergeProps(triggerProps, {
		id,
		role: "combobox",
		"aria-expanded": open,
		"aria-haspopup": "listbox",
		"aria-controls": open ? listElement?.id ?? getFloatingFocusElement(positionerElement)?.id : void 0,
		"aria-labelledby": ariaLabelledBy,
		"aria-readonly": readOnly || void 0,
		"aria-required": required || void 0,
		tabIndex: disabled ? -1 : 0,
		onFocus(event) {
			setFocused(true);
			if (open && store.context.alignItemWithTriggerActiveRef.current) store.setOpen(false, createChangeEventDetails(none, event.nativeEvent));
			timeoutFocus.start(0, () => {
				store.set("forceMounted", true);
			});
		},
		onBlur(event) {
			if (contains(positionerElement, event.relatedTarget)) return;
			setTouched(true);
			setFocused(false);
			if (validationMode === "onBlur") validation.commit(value);
		},
		onMouseDown(event) {
			if (open) return;
			const doc = ownerDocument(event.currentTarget);
			function handleMouseUp(mouseEvent) {
				if (!triggerRef.current) return;
				const mouseUpTarget = getTarget(mouseEvent);
				if (contains(triggerRef.current, mouseUpTarget) || contains(positionerRef.current, mouseUpTarget)) return;
				if (isMouseWithinBounds(mouseEvent, triggerRef.current)) return;
				store.setOpen(false, createChangeEventDetails(cancelOpen, mouseEvent));
			}
			removeMouseUpListenerRef.current();
			removeMouseUpListenerRef.current = addEventListener(doc, "mouseup", handleMouseUp, { once: true });
		}
	}, filterTriggerProps, elementProps, getButtonProps);
	const props = validation.getValidationProps(disabled, mergedProps);
	props.role = "combobox";
	const state = {
		...fieldState,
		open,
		disabled,
		value,
		readOnly,
		popupSide,
		placeholder: !hasSelectedValue
	};
	return useRenderElement("button", componentProps, {
		ref: [
			forwardedRef,
			triggerRef,
			buttonRef,
			setTriggerElement
		],
		state,
		stateAttributesMapping: stateAttributesMapping$1,
		props
	});
});
SelectTrigger.displayName = "SelectTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/value/SelectValue.mjs
const stateAttributesMapping = { value: () => null };
/**
* A text label of the currently selected item.
* Renders a `<span>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectValue = /*#__PURE__*/ React$1.forwardRef(function SelectValue(componentProps, forwardedRef) {
	const { className, render, children: childrenProp, placeholder, style, ...elementProps } = componentProps;
	const store = useSelectRootContext();
	const value = store.useState("selectedValue");
	const items = store.useState("items");
	const itemToStringLabel = store.useState("itemToStringLabel");
	const hasSelectedValue = store.useState("hasSelectedValue");
	const shouldCheckNullItemLabel = !hasSelectedValue && placeholder != null && childrenProp == null;
	const hasNullLabel = store.useState("hasNullItemLabel", shouldCheckNullItemLabel);
	const state = {
		value,
		placeholder: !hasSelectedValue
	};
	let children = null;
	if (typeof childrenProp === "function") children = childrenProp(value);
	else if (childrenProp != null) children = childrenProp;
	else if (shouldCheckNullItemLabel && !hasNullLabel) children = placeholder;
	else if (Array.isArray(value)) children = resolveMultipleLabels(value, items, itemToStringLabel);
	else children = resolveSelectedLabel(value, items, itemToStringLabel);
	return useRenderElement("span", componentProps, {
		state,
		ref: [forwardedRef, store.context.valueRef],
		props: [{ children }, elementProps],
		stateAttributesMapping
	});
});
SelectValue.displayName = "SelectValue";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/icon/SelectIcon.mjs
/**
* An icon that indicates that the trigger button opens a select popup.
* Renders a `<span>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectIcon = /*#__PURE__*/ React$1.forwardRef(function SelectIcon(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const state = { open: useSelectRootContext().useState("open") };
	return useRenderElement("span", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			"aria-hidden": true,
			children: "▼"
		}, elementProps],
		stateAttributesMapping: triggerOpenStateMapping
	});
});
SelectIcon.displayName = "SelectIcon";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/portal/SelectPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectPortal = /*#__PURE__*/ React$1.forwardRef(function SelectPortal(portalProps, forwardedRef) {
	const store = useSelectRootContext();
	const mounted = store.useState("mounted");
	const forceMount = store.useState("forceMounted");
	if (!(mounted || forceMount)) return null;
	return /*#__PURE__*/ jsx(FloatingPortal, {
		ref: forwardedRef,
		...portalProps
	});
});
SelectPortal.displayName = "SelectPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
const SelectPositionerContext = /*#__PURE__*/ React$1.createContext(void 0);
SelectPositionerContext.displayName = "SelectPositionerContext";
function useSelectPositionerContext() {
	const context = React$1.useContext(SelectPositionerContext);
	if (!context) throw new Error(formatErrorMessage(59, "SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
const FIXED = { position: "fixed" };
/**
* Positions the select popup.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectPositioner = /*#__PURE__*/ React$1.forwardRef(function SelectPositioner(componentProps, forwardedRef) {
	const { anchor, className, render, positionMethod, side, align, sideOffset, alignOffset, collisionBoundary, collisionPadding, arrowPadding, sticky, disableAnchorTracking, alignItemWithTrigger: alignItemWithTriggerProp = true, collisionAvoidance = DROPDOWN_COLLISION_AVOIDANCE, style, ...elementProps } = componentProps;
	const store = useSelectRootContext();
	const selection = useSelectSelectionContext();
	const { filterable } = store.context;
	const alignItemWithTrigger = !filterable && alignItemWithTriggerProp;
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const instantType = store.useState("instantType");
	const positionerElement = store.useState("positionerElement");
	const triggerElement = store.useState("triggerElement");
	const transitionStatus = store.useState("transitionStatus");
	const [controlledAlignItemWithTrigger, setControlledAlignItemWithTrigger] = React$1.useState(alignItemWithTrigger);
	const alignItemWithTriggerActive = mounted && controlledAlignItemWithTrigger && openMethod !== "touch";
	if (!mounted && controlledAlignItemWithTrigger !== alignItemWithTrigger) setControlledAlignItemWithTrigger(alignItemWithTrigger);
	React$1.useImperativeHandle(store.context.alignItemWithTriggerActiveRef, () => alignItemWithTriggerActive);
	useAnchoredPopupScrollLock((alignItemWithTriggerActive || modal) && open, openMethod === "touch", positionerElement, triggerElement);
	const positioning = useAnchorPositioning({
		anchor,
		interactionStore: store,
		positionMethod,
		mounted,
		side,
		sideOffset,
		align,
		alignOffset,
		arrowPadding,
		collisionBoundary,
		collisionPadding,
		sticky,
		disableAnchorTracking: disableAnchorTracking ?? alignItemWithTriggerActive,
		collisionAvoidance,
		keepMounted: true
	});
	const renderedSide = alignItemWithTriggerActive ? "none" : positioning.side;
	const positionerStyles = alignItemWithTriggerActive ? FIXED : positioning.positionerStyles;
	const state = {
		open,
		side: renderedSide,
		align: positioning.align,
		anchorHidden: positioning.anchorHidden,
		instant: instantType
	};
	useIsoLayoutEffect(() => {
		store.set("popupSide", positioning.side);
	}, [store, positioning.side]);
	const setPositionerElement = store.useStateSetter("positionerElement");
	const element = usePositioner(componentProps, state, {
		styles: positionerStyles,
		transitionStatus,
		props: elementProps,
		refs: [forwardedRef, setPositionerElement],
		hidden: !mounted,
		inert: !open
	});
	const { valuesRef, itemTextRefsRef } = store.context;
	const setItemValues = store.useStateSetter("itemValues");
	const itemElementsRef = React$1.useRef(EMPTY_ARRAY);
	const onMapChange = useStableCallback((map) => {
		const previousValues = store.state.itemValues;
		const previousElements = itemElementsRef.current;
		const elements = [...map.keys()];
		itemElementsRef.current = elements;
		const elementsChanged = previousElements.length !== elements.length || elements.some((element, index) => element !== previousElements[index]);
		const publishedItems = [...map.values()];
		const itemValues = publishedItems.map((item) => item.value);
		const itemTextRefs = publishedItems.map((item) => item.textRef);
		const { value, multiple } = selection;
		const { isItemEqualToValue } = store.context;
		const isNewItem = (itemValue, index) => index >= previousValues.length || !compareItemEquality(itemValue, previousValues[index], isItemEqualToValue);
		const itemsChanged = previousValues.length !== itemValues.length || itemValues.some(isNewItem);
		const selectsNewItem = itemValues.some((itemValue, index) => isNewItem(itemValue, index) && findSelectionIndex([itemValue], value, isItemEqualToValue, multiple) !== null);
		valuesRef.current = itemValues;
		itemTextRefsRef.current = itemTextRefs;
		if (selectsNewItem) store.update({
			itemValues,
			selectionAnchor: value
		});
		else if (itemsChanged) setItemValues(itemValues);
		store.context.syncHighlight();
		if (filterable) return;
		if (elementsChanged && previousElements.length !== 0) {
			const eventDetails = createChangeEventDetails(none);
			const hasItem = (itemValue) => findItemIndex(itemValues, itemValue, isItemEqualToValue) !== -1;
			if (!multiple && value != null && !hasItem(value)) {
				const initialSelectedValue = store.context.initialValueRef.current;
				const nextValue = initialSelectedValue != null && hasItem(initialSelectedValue) ? initialSelectedValue : null;
				store.context.setValue(nextValue, eventDetails);
			}
			if (multiple && Array.isArray(value)) {
				const nextValue = value.filter(hasItem);
				if (nextValue.length !== value.length) store.context.setValue(nextValue, eventDetails);
			}
		}
		if (elementsChanged && open && alignItemWithTriggerActive) {
			store.update({
				scrollUpArrowVisible: false,
				scrollDownArrowVisible: false
			});
			const stylesToClear = { height: "" };
			clearStyles(positionerElement, stylesToClear);
			clearStyles(store.context.popupRef.current, stylesToClear);
		}
	});
	useIsoLayoutEffect(() => () => {
		valuesRef.current = EMPTY_ARRAY;
		itemTextRefsRef.current = EMPTY_ARRAY;
		itemElementsRef.current = EMPTY_ARRAY;
		setItemValues(EMPTY_ARRAY);
	}, [
		valuesRef,
		itemTextRefsRef,
		setItemValues
	]);
	const contextValue = React$1.useMemo(() => ({
		...positioning,
		side: renderedSide,
		alignItemWithTriggerActive,
		setControlledAlignItemWithTrigger
	}), [
		positioning,
		renderedSide,
		alignItemWithTriggerActive,
		setControlledAlignItemWithTrigger
	]);
	return /*#__PURE__*/ jsx(CompositeList, {
		elementsRef: store.context.listRef,
		labelsRef: store.context.labelsRef,
		onMapChange,
		children: /*#__PURE__*/ jsxs(SelectPositionerContext.Provider, {
			value: contextValue,
			children: [mounted && modal && /*#__PURE__*/ jsx(InternalBackdrop, {
				inert: inertValue(!open),
				cutout: triggerElement
			}), element]
		})
	});
});
SelectPositioner.displayName = "SelectPositioner";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var SelectPositionerCssVars_exports = /* @__PURE__ */ __exportAll({
	anchorHeight: () => anchorHeight,
	anchorWidth: () => anchorWidth,
	availableHeight: () => availableHeight,
	availableWidth: () => availableWidth,
	transformOrigin: () => transformOrigin
});
/**
* The available width between the trigger and the edge of the viewport.
* @type {number}
*/
const availableWidth = "--available-width";
/**
* The available height between the trigger and the edge of the viewport.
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
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/popup/SelectPopup.mjs
const SelectPopupPlain = /*#__PURE__*/ React$1.forwardRef(function SelectPopup(componentProps, forwardedRef) {
	const { render, className, style, finalFocus, initialFocus, ...elementProps } = componentProps;
	const store = useSelectRootContext();
	const multiple = store.useState("multiple");
	const readOnly = store.useState("readOnly");
	const highlightItemOnHover = store.useState("highlightItemOnHover");
	const { side, align, alignItemWithTriggerActive, isPositioned, setControlledAlignItemWithTrigger } = useSelectPositionerContext();
	const insideToolbar = useToolbarRootContext(true) != null;
	const direction = useDirection();
	const { nonce, disableStyleElements } = useCSPContext();
	const id = store.useState("id");
	const open = store.useState("open");
	const openMethod = store.useState("openMethod");
	const instantType = store.useState("instantType");
	const mounted = store.useState("mounted");
	const popupProps = store.useState("popupProps");
	const transitionStatus = store.useState("transitionStatus");
	const triggerElement = store.useState("triggerElement");
	const positionerElement = store.useState("positionerElement");
	const listElement = store.useState("listElement");
	const reachedMaxHeightRef = React$1.useRef(false);
	const initialPlacedRef = React$1.useRef(false);
	const originalPositionerStylesRef = React$1.useRef({});
	const scrollArrowFrame = useAnimationFrame();
	const handleScroll = useStableCallback((scroller) => {
		if (!positionerElement || !store.context.popupRef.current || !initialPlacedRef.current) return;
		const isTopPositioned = positionerElement.style.top === "0px";
		const isBottomPositioned = positionerElement.style.bottom === "0px";
		if (reachedMaxHeightRef.current || !alignItemWithTriggerActive || !isTopPositioned && !isBottomPositioned) {
			store.context.handleScrollArrowVisibility(scroller);
			return;
		}
		const scale = getScale(positionerElement);
		const currentHeight = positionerElement.getBoundingClientRect().height / scale.y;
		const doc = ownerDocument(positionerElement);
		const win = getWindow(positionerElement);
		const positionerStyles = win.getComputedStyle(positionerElement);
		const marginTop = parseFloat(positionerStyles.marginTop);
		const marginBottom = parseFloat(positionerStyles.marginBottom);
		const maxPopupHeight = getMaxPopupHeight(win.getComputedStyle(store.context.popupRef.current));
		const maxAvailableHeight = Math.min(doc.documentElement.clientHeight - marginTop - marginBottom, maxPopupHeight);
		const scrollTop = scroller.scrollTop;
		const maxScrollTop = getMaxScrollTop(scroller);
		let nextScrollTop = null;
		const setHeight = (height) => {
			positionerElement.style.height = `${height}px`;
		};
		const diff = isTopPositioned ? maxScrollTop - scrollTop : scrollTop;
		const nextHeight = Math.min(currentHeight + diff, maxAvailableHeight);
		if (diff <= 1) {
			const heightDelta = clamp(diff, 0, maxAvailableHeight - currentHeight);
			if (heightDelta > 0) setHeight(currentHeight + heightDelta);
			scroller.scrollTop = isTopPositioned ? maxScrollTop : 0;
			if (maxAvailableHeight - (currentHeight + heightDelta) <= 1) reachedMaxHeightRef.current = true;
			store.context.handleScrollArrowVisibility(scroller);
			return;
		}
		if (maxAvailableHeight - nextHeight > 1) nextScrollTop = isTopPositioned ? Infinity : 0;
		else if (isBottomPositioned && scrollTop < maxScrollTop) nextScrollTop = scrollTop - (diff - (currentHeight + diff - maxAvailableHeight));
		const nextPositionerHeight = Math.ceil(nextHeight);
		if (nextPositionerHeight !== 0) setHeight(nextPositionerHeight);
		if (nextScrollTop != null) {
			const target = clamp(nextScrollTop, 0, getMaxScrollTop(scroller));
			if (Math.abs(scroller.scrollTop - target) > 1) scroller.scrollTop = target;
		}
		if (nextPositionerHeight >= maxAvailableHeight - 1) reachedMaxHeightRef.current = true;
		store.context.handleScrollArrowVisibility(scroller);
	});
	React$1.useImperativeHandle(store.context.scrollHandlerRef, () => handleScroll, [handleScroll]);
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	const state = {
		open,
		transitionStatus,
		side,
		align,
		instant: instantType
	};
	useIsoLayoutEffect(() => {
		if (!positionerElement || !store.context.popupRef.current || Object.keys(originalPositionerStylesRef.current).length) return;
		originalPositionerStylesRef.current = {
			top: positionerElement.style.top || "0",
			left: positionerElement.style.left || "0",
			right: positionerElement.style.right,
			height: positionerElement.style.height,
			bottom: positionerElement.style.bottom,
			minHeight: positionerElement.style.minHeight,
			maxHeight: positionerElement.style.maxHeight,
			marginTop: positionerElement.style.marginTop,
			marginBottom: positionerElement.style.marginBottom
		};
	}, [store, positionerElement]);
	useIsoLayoutEffect(() => {
		if (open || alignItemWithTriggerActive) return;
		initialPlacedRef.current = false;
		reachedMaxHeightRef.current = false;
		clearStyles(positionerElement, originalPositionerStylesRef.current);
	}, [
		open,
		alignItemWithTriggerActive,
		positionerElement
	]);
	useIsoLayoutEffect(() => {
		const popupElement = store.context.popupRef.current;
		if (!open || !triggerElement || !positionerElement || !popupElement || alignItemWithTriggerActive && !isPositioned || store.state.transitionStatus === "ending") return;
		initialPlacedRef.current = true;
		popupElement.style.removeProperty(transformOrigin);
		if (!alignItemWithTriggerActive) {
			scrollArrowFrame.request(() => store.context.handleScrollArrowVisibility(listElement || popupElement));
			return;
		}
		const restoreTransformStyles = unsetTransformStyles(popupElement);
		try {
			const { selectedIndex } = store.state;
			let textElement = selectedIndex === null ? null : store.context.itemTextRefsRef.current[selectedIndex]?.current ?? null;
			if (!textElement?.isConnected) textElement = !store.select("hasSelectedValue") && store.context.firstItemTextRef.current?.isConnected ? store.context.firstItemTextRef.current : null;
			const valueElement = store.context.valueRef.current;
			const win = getWindow(positionerElement);
			const positionerStyles = win.getComputedStyle(positionerElement);
			const popupStyles = win.getComputedStyle(popupElement);
			const doc = ownerDocument(triggerElement);
			const scale = getScale(triggerElement);
			const triggerRect = normalizeRect(triggerElement.getBoundingClientRect(), scale);
			const positionerRect = normalizeRect(positionerElement.getBoundingClientRect(), scale);
			const triggerHeight = triggerRect.height;
			const scroller = listElement || popupElement;
			const scrollHeight = scroller.scrollHeight;
			const borderBottom = parseFloat(popupStyles.borderBottomWidth);
			const marginTop = parseFloat(positionerStyles.marginTop) || 10;
			const marginBottom = parseFloat(positionerStyles.marginBottom) || 10;
			const minHeight = parseFloat(positionerStyles.minHeight) || 100;
			const maxPopupHeight = getMaxPopupHeight(popupStyles);
			const paddingLeft = 5;
			const paddingRight = 5;
			const triggerCollisionThreshold = 20;
			const viewportHeight = doc.documentElement.clientHeight - marginTop - marginBottom;
			const viewportWidth = doc.documentElement.clientWidth;
			const availableSpaceBeneathTrigger = viewportHeight - triggerRect.bottom + triggerHeight;
			let textRect;
			let alignedLeft = direction === "rtl" ? triggerRect.right - positionerRect.width : triggerRect.left;
			let offsetY = 0;
			if (textElement && valueElement) {
				const valueRect = normalizeRect(valueElement.getBoundingClientRect(), scale);
				textRect = normalizeRect(textElement.getBoundingClientRect(), scale);
				alignedLeft = positionerRect.left + (direction === "rtl" ? valueRect.right - textRect.right : valueRect.left - textRect.left);
				const valueCenterFromTriggerTop = valueRect.top - triggerRect.top + valueRect.height / 2;
				offsetY = textRect.top - positionerRect.top + textRect.height / 2 - valueCenterFromTriggerTop;
			}
			const idealHeight = availableSpaceBeneathTrigger + offsetY + marginBottom + borderBottom;
			let height = Math.min(viewportHeight, idealHeight);
			const maxHeight = viewportHeight - marginTop - marginBottom;
			const scrollTop = idealHeight - height;
			const maxRight = viewportWidth - paddingRight;
			positionerElement.style.left = `${clamp(alignedLeft, paddingLeft, maxRight - positionerRect.width)}px`;
			positionerElement.style.height = `${height}px`;
			positionerElement.style.maxHeight = "none";
			positionerElement.style.marginTop = `${marginTop}px`;
			positionerElement.style.marginBottom = `${marginBottom}px`;
			popupElement.style.height = "100%";
			const maxScrollTop = getMaxScrollTop(scroller);
			const isTopPositioned = scrollTop >= maxScrollTop - 1;
			if (isTopPositioned) height = Math.min(viewportHeight, positionerRect.height) - (scrollTop - maxScrollTop);
			const fallbackToAlignPopupToTrigger = triggerRect.top < triggerCollisionThreshold || triggerRect.bottom > viewportHeight - triggerCollisionThreshold || Math.ceil(height) + 1 < Math.min(scrollHeight, minHeight);
			const isPinchZoomed = (win.visualViewport?.scale ?? 1) !== 1 && webkit;
			if (fallbackToAlignPopupToTrigger || isPinchZoomed) {
				clearStyles(positionerElement, originalPositionerStylesRef.current);
				setControlledAlignItemWithTrigger(false);
				return;
			}
			const initialHeight = Math.max(minHeight, height);
			if (isTopPositioned) {
				const topOffset = Math.max(0, viewportHeight - idealHeight);
				positionerElement.style.top = positionerRect.height >= maxHeight ? "0" : `${topOffset}px`;
				positionerElement.style.height = `${height}px`;
				scroller.scrollTop = getMaxScrollTop(scroller);
			} else {
				positionerElement.style.bottom = "0";
				scroller.scrollTop = scrollTop;
			}
			if (textRect) {
				const popupTop = positionerRect.top;
				const popupHeight = positionerRect.height;
				const textCenterY = textRect.top + textRect.height / 2;
				const clampedY = clamp(popupHeight > 0 ? (textCenterY - popupTop) / popupHeight * 100 : 50, 0, 100);
				popupElement.style.setProperty(transformOrigin, `50% ${clampedY}%`);
			}
			if (initialHeight === viewportHeight || height >= maxPopupHeight) reachedMaxHeightRef.current = true;
			store.context.handleScrollArrowVisibility(scroller);
			if (highlightItemOnHover && store.state.selectedIndex === null && store.state.activeIndex === null && store.context.listRef.current[0] != null) store.set("activeIndex", 0);
		} finally {
			restoreTransformStyles();
		}
	}, [
		store,
		open,
		positionerElement,
		triggerElement,
		alignItemWithTriggerActive,
		setControlledAlignItemWithTrigger,
		scrollArrowFrame,
		listElement,
		highlightItemOnHover,
		direction,
		isPositioned
	]);
	React$1.useEffect(() => {
		if (!alignItemWithTriggerActive || !positionerElement || !open) return;
		const win = getWindow(positionerElement);
		function handleResize(event) {
			store.setOpen(false, createChangeEventDetails(windowResize, event));
		}
		return addEventListener(win, "resize", handleResize);
	}, [
		store,
		alignItemWithTriggerActive,
		positionerElement,
		open
	]);
	const defaultProps = {
		...listElement ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": multiple || void 0,
			"aria-readonly": readOnly || void 0,
			id: `${id}-list`
		},
		onKeyDown(event) {
			if (insideToolbar && COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
		},
		onScroll(event) {
			if (listElement) return;
			handleScroll(event.currentTarget);
		},
		...alignItemWithTriggerActive && { style: listElement ? { height: "100%" } : LIST_FUNCTIONAL_STYLES },
		className: !listElement && alignItemWithTriggerActive ? styleDisableScrollbar.className : void 0
	};
	const element = useRenderElement("div", componentProps, {
		ref: [
			forwardedRef,
			store.context.popupRef,
			store.useStateSetter("popupElement")
		],
		state,
		stateAttributesMapping: popupTransitionStateMapping,
		props: [
			popupProps,
			defaultProps,
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		]
	});
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [!disableStyleElements && styleDisableScrollbar.getElement(nonce), /*#__PURE__*/ jsx(FloatingFocusManager, {
		store,
		modal: false,
		disabled: !mounted,
		openInteractionType: openMethod,
		initialFocus,
		returnFocus: finalFocus,
		restoreFocus: true,
		previousFocusableElement: triggerElement,
		children: element
	})] });
});
SelectPopupPlain.displayName = "SelectPopupPlain";
const SelectPopup = /*#__PURE__*/ React$1.forwardRef(function SelectPopup(props, forwardedRef) {
	const Popup = useSelectFilterImpl()?.Popup ?? SelectPopupPlain;
	return /*#__PURE__*/ jsx(Popup, {
		...props,
		ref: forwardedRef
	});
});
SelectPopup.displayName = "SelectPopup";
function getMaxPopupHeight(popupStyles) {
	const maxHeightStyle = popupStyles.maxHeight;
	return maxHeightStyle.endsWith("px") ? parseFloat(maxHeightStyle) || Infinity : Infinity;
}
function getScale(element) {
	return platform.getScale(element);
}
function normalizeRect(rect, scale) {
	return rectToClientRect({
		x: rect.x / scale.x,
		y: rect.y / scale.y,
		width: rect.width / scale.x,
		height: rect.height / scale.y
	});
}
const TRANSFORM_STYLE_RESETS = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function unsetTransformStyles(popupElement) {
	const { style } = popupElement;
	const originalStyles = {};
	for (const [property, value] of TRANSFORM_STYLE_RESETS) {
		originalStyles[property] = style.getPropertyValue(property);
		style.setProperty(property, value, "important");
	}
	return () => {
		for (const [property] of TRANSFORM_STYLE_RESETS) {
			const originalValue = originalStyles[property];
			if (originalValue) style.setProperty(property, originalValue);
			else style.removeProperty(property);
		}
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/list/SelectList.mjs
const SelectListPlain = /*#__PURE__*/ React$1.forwardRef(function SelectList(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const store = useSelectRootContext();
	const multiple = store.useState("multiple");
	const readOnly = store.useState("readOnly");
	const { alignItemWithTriggerActive } = useSelectPositionerContext();
	const hasScrollArrows = store.useState("hasScrollArrows");
	const openMethod = store.useState("openMethod");
	const defaultProps = {
		id: `${store.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": multiple || void 0,
		"aria-readonly": readOnly || void 0,
		onScroll(event) {
			store.context.scrollHandlerRef.current?.(event.currentTarget);
		},
		...alignItemWithTriggerActive && { style: LIST_FUNCTIONAL_STYLES },
		className: hasScrollArrows && openMethod !== "touch" ? styleDisableScrollbar.className : void 0
	};
	const setListElement = store.useStateSetter("listElement");
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, setListElement],
		props: [defaultProps, elementProps]
	});
});
SelectListPlain.displayName = "SelectListPlain";
const SelectList = /*#__PURE__*/ React$1.forwardRef(function SelectList(props, forwardedRef) {
	const List = useSelectFilterImpl()?.List ?? SelectListPlain;
	return /*#__PURE__*/ jsx(List, {
		...props,
		ref: forwardedRef
	});
});
SelectList.displayName = "SelectList";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/item/SelectItemContext.mjs
const SelectItemContext = /*#__PURE__*/ React$1.createContext(void 0);
SelectItemContext.displayName = "SelectItemContext";
function useSelectItemContext() {
	const context = React$1.useContext(SelectItemContext);
	if (!context) throw new Error(formatErrorMessage(57, "SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/item/SelectItem.mjs
const SelectItemPlain = /*#__PURE__*/ React$1.forwardRef(function SelectItem(componentProps, forwardedRef) {
	const { render, className, style, value: itemValue = null, label, disabled: disabledProp = false, nativeButton = false, ...elementProps } = componentProps;
	const textRef = React$1.useRef(null);
	const metadata = React$1.useMemo(() => ({
		value: itemValue,
		textRef
	}), [itemValue]);
	const listItem = useCompositeListItem({
		guess: true,
		label,
		textRef,
		metadata
	});
	const store = useSelectRootContext();
	const { props: itemProps, multiple, disabled: selectDisabled, readOnly, isItemEqualToValue } = store.useState("itemRoot");
	const disabled = selectDisabled || disabledProp;
	const highlighted = store.useState("isActive", listItem.index);
	const activeWhileOpen = store.useState("isActiveWhileOpen", listItem.index);
	const selected = store.useState("isSelected", itemValue);
	const index = listItem.index;
	const itemRef = React$1.useRef(null);
	const pointerTypeRef = React$1.useRef("mouse");
	const allowMouseSelectionRef = React$1.useRef(false);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled: true,
		native: nativeButton,
		composite: true
	});
	const state = {
		disabled,
		selected,
		highlighted
	};
	function commitSelection(event) {
		if (selectDisabled || readOnly) return;
		const selectedValue = store.state.selectedValue;
		if (multiple) {
			const currentValue = Array.isArray(selectedValue) ? selectedValue : [];
			const nextValue = selected ? removeItem(currentValue, itemValue, isItemEqualToValue) : [...currentValue, itemValue];
			store.context.setValue(nextValue, createChangeEventDetails(itemPress, event), { value: itemValue });
		} else {
			store.context.setValue(itemValue, createChangeEventDetails(itemPress, event));
			store.setOpen(false, createChangeEventDetails(itemPress, event));
		}
	}
	function resetDragMovement() {
		store.context.selectionRef.current.dragY = 0;
	}
	const defaultProps = {
		role: "option",
		"aria-selected": selected,
		tabIndex: activeWhileOpen ? 0 : -1,
		onKeyDown(event) {
			store.set("activeIndex", index);
			if (event.key === " " && store.context.typingRef.current) event.preventDefault();
		},
		onClick(event) {
			const isMouseClick = pointerTypeRef.current !== "touch";
			const clickPointerType = event.nativeEvent.pointerType;
			const isVirtualMouseClick = isMouseClick && isVirtualClick(event.nativeEvent) && (clickPointerType !== void 0 || highlighted);
			const isInvalidMouseClick = !store.context.filterable && isMouseClick && !isVirtualMouseClick && !allowMouseSelectionRef.current;
			allowMouseSelectionRef.current = false;
			if (disabled || isInvalidMouseClick) return;
			commitSelection(event.nativeEvent);
		},
		onPointerEnter(event) {
			pointerTypeRef.current = event.pointerType;
		},
		onPointerMove(event) {
			if (event.pointerType === "mouse" && event.buttons === 1) {
				const selection = store.context.selectionRef.current;
				selection.dragY += event.movementY;
				if (selection.dragY ** 2 >= 64) selection.allowUnselectedMouseUp = true;
			}
		},
		onPointerDown(event) {
			pointerTypeRef.current = event.pointerType;
			allowMouseSelectionRef.current = true;
			resetDragMovement();
		},
		onMouseUp(event) {
			resetDragMovement();
			if (disabled || pointerTypeRef.current === "touch") return;
			if (allowMouseSelectionRef.current) return;
			const selection = store.context.selectionRef.current;
			if (!(selected ? selection.allowSelectedMouseUp : selection.allowUnselectedMouseUp)) return;
			allowMouseSelectionRef.current = true;
			if (!store.context.filterable) itemRef.current?.focus({ preventScroll: true });
			if (itemRef.current) dispatchClickWithModifiers(itemRef.current, event, {
				detail: 1,
				pointerType: "mouse"
			});
			allowMouseSelectionRef.current = false;
		}
	};
	const element = useRenderElement("div", componentProps, {
		ref: [
			buttonRef,
			forwardedRef,
			listItem.ref,
			itemRef
		],
		state,
		props: [
			itemProps,
			defaultProps,
			elementProps,
			getButtonProps
		]
	});
	const contextValue = React$1.useMemo(() => ({
		selected,
		index,
		textRef
	}), [
		selected,
		index,
		textRef
	]);
	return /*#__PURE__*/ jsx(SelectItemContext.Provider, {
		value: contextValue,
		children: element
	});
});
SelectItemPlain.displayName = "SelectItemPlain";
const SelectItem = /*#__PURE__*/ React$1.memo(/*#__PURE__*/ React$1.forwardRef(function SelectItem(props, forwardedRef) {
	const Item = useSelectFilterImpl()?.Item ?? SelectItemPlain;
	return /*#__PURE__*/ jsx(Item, {
		...props,
		ref: forwardedRef
	});
}));
SelectItem.displayName = "SelectItem";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/item-indicator/SelectItemIndicator.mjs
/**
* Indicates whether the select item is selected.
* Renders a `<span>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectItemIndicator = /*#__PURE__*/ React$1.forwardRef(function SelectItemIndicator(componentProps, forwardedRef) {
	const { selected } = useSelectItemContext();
	if (!(componentProps.keepMounted || selected)) return null;
	return /*#__PURE__*/ jsx(ItemIndicator, {
		...componentProps,
		selected,
		ref: forwardedRef
	});
});
SelectItemIndicator.displayName = "SelectItemIndicator";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/item-text/SelectItemText.mjs
/**
* A text label of the select item.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectItemText = /*#__PURE__*/ React$1.memo(/*#__PURE__*/ React$1.forwardRef(function SelectItemText(componentProps, forwardedRef) {
	const { index, textRef } = useSelectItemContext();
	const store = useSelectRootContext();
	const { render, className, style, ...elementProps } = componentProps;
	const localRef = React$1.useCallback((node) => {
		if (!node) return;
		if (index === 0) store.context.firstItemTextRef.current = node;
	}, [store, index]);
	return useRenderElement("div", componentProps, {
		ref: [
			localRef,
			forwardedRef,
			textRef
		],
		props: elementProps
	});
}));
SelectItemText.displayName = "SelectItemText";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/group/SelectGroupContext.mjs
const SelectGroupContext = /*#__PURE__*/ React$1.createContext(void 0);
SelectGroupContext.displayName = "SelectGroupContext";
function useSelectGroupContext() {
	const context = React$1.useContext(SelectGroupContext);
	if (context === void 0) throw new Error(formatErrorMessage(56, "SelectGroupContext is missing. SelectGroup parts must be placed within <Select.Group>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/group/SelectGroup.mjs
const SelectGroupPlain = /*#__PURE__*/ React$1.forwardRef(function SelectGroup(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const [labelId, setLabelId] = React$1.useState();
	const contextValue = React$1.useMemo(() => ({
		labelId,
		setLabelId
	}), [labelId, setLabelId]);
	const element = useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: [{
			role: "group",
			"aria-labelledby": labelId
		}, elementProps]
	});
	return /*#__PURE__*/ jsx(SelectGroupContext.Provider, {
		value: contextValue,
		children: element
	});
});
SelectGroupPlain.displayName = "SelectGroupPlain";
const SelectGroup = /*#__PURE__*/ React$1.forwardRef(function SelectGroup(props, forwardedRef) {
	const Group = useSelectFilterImpl()?.Group ?? SelectGroupPlain;
	return /*#__PURE__*/ jsx(Group, {
		...props,
		ref: forwardedRef
	});
});
SelectGroup.displayName = "SelectGroup";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/group-label/SelectGroupLabel.mjs
/**
* An accessible label that is automatically associated with its parent group.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectGroupLabel = /*#__PURE__*/ React$1.forwardRef(function SelectGroupLabel(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const { setLabelId } = useSelectGroupContext();
	const id = useRegisteredLabelId(componentProps, setLabelId);
	return useRenderElement("div", componentProps, {
		ref: forwardedRef,
		props: [{
			id,
			"aria-hidden": true
		}, elementProps]
	});
});
SelectGroupLabel.displayName = "SelectGroupLabel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/select/separator/SelectSeparator.mjs
/**
* A visual separator between items or groups.
* Renders a `<div>` element.
*
* Documentation: [Base UI Select](https://base-ui.com/react/components/select)
*/
const SelectSeparator = ListboxSeparator;
//#endregion
export { SelectTriggerDataAttributes_exports as C, SelectFilterProviderContext as D, SelectRootInternal as E, getMaxScrollTop as O, useSelectFilterPart as S, SelectRoot as T, SelectValue as _, SelectItemText as a, SelectFilterNavigationContext as b, SelectItemPlain as c, SelectPopupPlain as d, SelectPositionerCssVars_exports as f, SelectIcon as g, SelectPortal as h, SelectGroupPlain as i, useSelectRootContext as k, SelectList as l, useSelectPositionerContext as m, SelectGroupLabel as n, SelectItemIndicator as o, SelectPositioner as p, SelectGroup as r, SelectItem as s, SelectSeparator as t, SelectPopup as u, SelectTrigger as v, SelectLabel as w, useSelectFilterNavigationContext as x, SelectFilterImplContext as y };
