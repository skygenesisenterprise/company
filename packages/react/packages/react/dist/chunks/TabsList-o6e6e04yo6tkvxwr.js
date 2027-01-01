"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement, o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { w as getWindow } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { U as ownerDocument, V as contains, z as activeElement } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { C as missing, L as createChangeEventDetails, p as initial, s as disabled, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { t as useForcedRerendering } from "./useForcedRerendering-i5f6vdg8tc4lb3eh.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as getCssDimensions } from "./getCssDimensions-gm6utdnggqonyj4c.js";
import { t as resolveRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
import { t as useControlled } from "./useControlled-fyj3xhszw2mhiqn8.js";
import { t as useButton } from "./useButton-l76zc5r3z07xlda0.js";
import { n as useCompositeRootContext } from "./CompositeRootContext-olylki2uudb5vb7c.js";
import { t as getElementTransform } from "./getElementTransform-l907xzletxjcnjmu.js";
import { t as CompositeList } from "./CompositeList-deplzvsbkcff3skg.js";
import { d as getLayoutOffset } from "./composite-ivi5uppuu8jt1m2q.js";
import { t as ACTIVE_COMPOSITE_ITEM } from "./constants-cpziggjqhsbqb70g.js";
import { t as CompositeRoot } from "./CompositeRoot-bux6csdqz9l5qwum.js";
import { t as useCompositeItem } from "./useCompositeItem-gyp8o84ooyioutoy.js";
import { t as PrehydrationScript } from "./PrehydrationScript-dzojxmwzlqrgzed0.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/root/TabsRootContext.mjs
/**
* @internal
*/
const TabsRootContext = /*#__PURE__*/ React$1.createContext(void 0);
TabsRootContext.displayName = "TabsRootContext";
function useTabsRootContext() {
	const context = React$1.useContext(TabsRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(64, "TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var TabsRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection,
	orientation: () => orientation
});
/**
* Indicates the direction of the activation (based on the previous active tab).
* @type {'left' | 'right' | 'up' | 'down' | 'none'}
*/
const activationDirection = "data-activation-direction";
/**
* Indicates the orientation of the tabs.
* @type {'horizontal' | 'vertical'}
*/
const orientation = "data-orientation";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/root/stateAttributesMapping.mjs
const tabsStateAttributesMapping = { tabActivationDirection: (dir) => ({ [activationDirection]: dir }) };
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/root/TabsRoot.mjs
/**
* Groups the tabs and the corresponding panels.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
*/
const TabsRoot = /*#__PURE__*/ React$1.forwardRef(function TabsRoot(componentProps, forwardedRef) {
	const { className, defaultValue: defaultValueProp = 0, onValueChange: onValueChangeProp, orientation = "horizontal", render, value: valueProp, style, ...elementProps } = componentProps;
	const hasExplicitDefaultValueProp = componentProps.defaultValue !== void 0;
	const tabPanelRefs = React$1.useRef([]);
	const [mountedTabPanels, setMountedTabPanels] = React$1.useState(() => /* @__PURE__ */ new Map());
	const [value, setValue] = useControlled({
		controlled: valueProp,
		default: defaultValueProp,
		name: "Tabs",
		state: "value"
	});
	const isControlled = valueProp !== void 0;
	const [tabMap, setTabMap] = React$1.useState(() => /* @__PURE__ */ new Map());
	const lastKnownTabElementRef = React$1.useRef(void 0);
	const getTabElementBySelectedValue = React$1.useCallback((selectedValue) => findTab(tabMap, selectedValue)?.[0] ?? null, [tabMap]);
	const [activationDirectionState, setActivationDirectionState] = React$1.useState(() => ({
		previousValue: value,
		tabActivationDirection: "none"
	}));
	const { previousValue, tabActivationDirection: committedTabActivationDirection } = activationDirectionState;
	let tabActivationDirection = committedTabActivationDirection;
	let nextPreviousValue = value;
	if (previousValue !== value) {
		tabActivationDirection = computeActivationDirection(previousValue, value, orientation, tabMap);
		if (previousValue != null && value != null && findTab(tabMap, value) == null) nextPreviousValue = previousValue;
	}
	const shouldSyncActivationDirectionState = previousValue !== nextPreviousValue || committedTabActivationDirection !== tabActivationDirection;
	useIsoLayoutEffect(() => {
		if (!shouldSyncActivationDirectionState) return;
		setActivationDirectionState({
			previousValue: nextPreviousValue,
			tabActivationDirection
		});
	}, [
		nextPreviousValue,
		shouldSyncActivationDirectionState,
		tabActivationDirection
	]);
	const onValueChange = useStableCallback((newValue, eventDetails) => {
		eventDetails.activationDirection = computeActivationDirection(value, newValue, orientation, tabMap);
		onValueChangeProp?.(newValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setValue(() => newValue);
	});
	const notifyAutomaticValueChange = useStableCallback((nextValue, reason) => {
		onValueChangeProp?.(nextValue, createChangeEventDetails(reason, void 0, void 0, { activationDirection: "none" }));
	});
	const registerMountedTabPanel = useStableCallback((panelValue, panelId) => {
		setMountedTabPanels((prev) => {
			const next = new Map(prev);
			next.set(panelValue, panelId);
			return next;
		});
		return () => {
			setMountedTabPanels((prev) => {
				if (prev.get(panelValue) !== panelId) return prev;
				const next = new Map(prev);
				next.delete(panelValue);
				return next;
			});
		};
	});
	const getTabPanelIdByValue = React$1.useCallback((tabValue) => mountedTabPanels.get(tabValue), [mountedTabPanels]);
	const getTabIdByPanelValue = React$1.useCallback((tabPanelValue) => findTab(tabMap, tabPanelValue)?.[1].id, [tabMap]);
	const tabsContextValue = React$1.useMemo(() => ({
		getTabElementBySelectedValue,
		getTabIdByPanelValue,
		getTabPanelIdByValue,
		onValueChange,
		orientation,
		registerMountedTabPanel,
		setTabMap,
		tabActivationDirection,
		value
	}), [
		getTabElementBySelectedValue,
		getTabIdByPanelValue,
		getTabPanelIdByValue,
		onValueChange,
		orientation,
		registerMountedTabPanel,
		setTabMap,
		tabActivationDirection,
		value
	]);
	const shouldNotifyInitialValueChangeRef = React$1.useRef(!hasExplicitDefaultValueProp);
	const initialDefaultValueRef = React$1.useRef(defaultValueProp);
	const shouldHonorDisabledDefaultValueRef = React$1.useRef(hasExplicitDefaultValueProp);
	useIsoLayoutEffect(() => {
		if (isControlled) return;
		function commitAutomaticValueChange(fallbackValue, fallbackReason) {
			setValue(() => fallbackValue);
			setActivationDirectionState({
				previousValue: fallbackValue,
				tabActivationDirection: "none"
			});
			notifyAutomaticValueChange(fallbackValue, fallbackReason);
			shouldNotifyInitialValueChangeRef.current = false;
		}
		if (tabMap.size === 0) {
			if (value !== null && lastKnownTabElementRef.current?.isConnected === false) commitAutomaticValueChange(null, missing);
			return;
		}
		lastKnownTabElementRef.current = tabMap.keys().next().value;
		const selectedTabMetadata = findTab(tabMap, value)?.[1];
		const selectionIsDisabled = selectedTabMetadata?.disabled;
		const selectionIsMissing = selectedTabMetadata == null && value !== null;
		if (!selectionIsDisabled && value === initialDefaultValueRef.current) shouldHonorDisabledDefaultValueRef.current = false;
		if (shouldHonorDisabledDefaultValueRef.current && selectionIsDisabled && value === initialDefaultValueRef.current) return;
		const shouldNotifyInitialValueChange = shouldNotifyInitialValueChangeRef.current;
		if (selectionIsDisabled || selectionIsMissing) {
			let fallbackValue = null;
			for (const tabMetadata of tabMap.values()) if (!tabMetadata.disabled) {
				fallbackValue = tabMetadata.value ?? null;
				break;
			}
			if (value === fallbackValue) {
				shouldNotifyInitialValueChangeRef.current = false;
				return;
			}
			let fallbackReason = missing;
			if (shouldNotifyInitialValueChange) fallbackReason = initial;
			else if (selectionIsDisabled) fallbackReason = disabled;
			commitAutomaticValueChange(fallbackValue, fallbackReason);
			return;
		}
		if (shouldNotifyInitialValueChange && selectedTabMetadata != null) {
			notifyAutomaticValueChange(value, initial);
			shouldNotifyInitialValueChangeRef.current = false;
		}
	}, [
		isControlled,
		notifyAutomaticValueChange,
		setValue,
		tabMap,
		value
	]);
	const element = useRenderElement("div", componentProps, {
		state: {
			orientation,
			tabActivationDirection
		},
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: tabsStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(TabsRootContext.Provider, {
		value: tabsContextValue,
		children: /*#__PURE__*/ jsx(CompositeList, {
			elementsRef: tabPanelRefs,
			children: element
		})
	});
});
TabsRoot.displayName = "TabsRoot";
function findTab(tabMap, value) {
	for (const entry of tabMap) if (value === entry[1].value) return entry;
}
function computeActivationDirection(oldValue, newValue, orientation, tabMap) {
	if (oldValue == null || newValue == null) return "none";
	const [positionProp, backward, forward] = orientation === "horizontal" ? [
		"left",
		"left",
		"right"
	] : [
		"top",
		"up",
		"down"
	];
	const oldTab = findTab(tabMap, oldValue)?.[0];
	const newTab = findTab(tabMap, newValue)?.[0];
	if (oldTab == null || newTab == null) {
		if (oldTab !== newTab && (typeof oldValue === "number" || typeof oldValue === "string") && typeof oldValue === typeof newValue) return newValue > oldValue ? forward : backward;
		return "none";
	}
	const oldPosition = oldTab.getBoundingClientRect()[positionProp];
	const newPosition = newTab.getBoundingClientRect()[positionProp];
	if (newPosition < oldPosition) return backward;
	if (newPosition > oldPosition) return forward;
	return "none";
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/list/TabsListContext.mjs
const TabsListContext = /*#__PURE__*/ React$1.createContext(void 0);
TabsListContext.displayName = "TabsListContext";
function useTabsListContext() {
	const context = React$1.useContext(TabsListContext);
	if (context === void 0) throw new Error(formatErrorMessage(65, "TabsListContext is missing. TabsList parts must be placed within <Tabs.List>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
/**
* An individual interactive tab button that toggles the corresponding panel.
* Renders a `<button>` element.
*
* Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
*/
const TabsTab = /*#__PURE__*/ React$1.forwardRef(function TabsTab(componentProps, forwardedRef) {
	const { className, disabled = false, render, value, id: idProp, nativeButton = true, style, ...elementProps } = componentProps;
	const { value: activeTabValue, getTabPanelIdByValue, onValueChange, orientation, tabActivationDirection } = useTabsRootContext();
	const { activateOnFocus, registerTabResizeObserverElement, tabsListElement } = useTabsListContext();
	const { highlightedIndex, onHighlightedIndexChange } = useCompositeRootContext();
	const defaultId = useBaseUiId(idProp);
	const id = resolveRenderedId(componentProps, defaultId) || void 0;
	const tabMetadata = React$1.useMemo(() => ({
		disabled,
		id,
		value
	}), [
		disabled,
		id,
		value
	]);
	const { compositeProps, compositeRef, index } = useCompositeItem({ metadata: tabMetadata });
	const active = value === activeTabValue;
	const isNavigatingRef = React$1.useRef(false);
	const unobserveTabElementRef = React$1.useRef(null);
	const observeTabElement = useStableCallback((element) => {
		unobserveTabElementRef.current?.();
		unobserveTabElementRef.current = element ? registerTabResizeObserverElement(element) : null;
	});
	useIsoLayoutEffect(() => {
		if (isNavigatingRef.current) {
			isNavigatingRef.current = false;
			return;
		}
		if (!(active && index > -1 && highlightedIndex !== index)) return;
		if (tabsListElement != null && contains(tabsListElement, activeElement(ownerDocument(tabsListElement)))) return;
		if (!disabled) onHighlightedIndexChange(index);
	}, [
		active,
		index,
		highlightedIndex,
		onHighlightedIndexChange,
		disabled,
		tabsListElement
	]);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton,
		focusableWhenDisabled: true
	});
	const tabPanelId = getTabPanelIdByValue(value);
	const isSecondaryPressRef = React$1.useRef(false);
	function activate(event) {
		onValueChange(value, createChangeEventDetails(none, event.nativeEvent, void 0, { activationDirection: "none" }));
	}
	function onClick(event) {
		if (active || disabled) return;
		activate(event);
	}
	function onFocus(event) {
		if (active || disabled) return;
		if (activateOnFocus && !isSecondaryPressRef.current) activate(event);
	}
	function onPointerDown(event) {
		if (active || disabled) return;
		isSecondaryPressRef.current = event.button !== 0;
		const doc = ownerDocument(event.currentTarget);
		function handlePointerEnd() {
			isSecondaryPressRef.current = false;
			doc.removeEventListener("pointerup", handlePointerEnd);
			doc.removeEventListener("pointercancel", handlePointerEnd);
		}
		doc.addEventListener("pointerup", handlePointerEnd);
		doc.addEventListener("pointercancel", handlePointerEnd);
	}
	return useRenderElement("button", componentProps, {
		state: {
			disabled,
			active,
			orientation,
			tabActivationDirection
		},
		ref: [
			forwardedRef,
			buttonRef,
			compositeRef,
			observeTabElement
		],
		props: [
			compositeProps,
			{
				role: "tab",
				"aria-controls": tabPanelId,
				"aria-selected": active,
				id,
				onClick,
				onFocus,
				onPointerDown,
				[ACTIVE_COMPOSITE_ITEM]: active ? "" : void 0,
				onKeyDownCapture() {
					isNavigatingRef.current = true;
				}
			},
			elementProps,
			getButtonProps
		],
		stateAttributesMapping: tabsStateAttributesMapping
	});
});
TabsTab.displayName = "TabsTab";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/indicator/TabsIndicatorCssVars.mjs
var TabsIndicatorCssVars_exports = /* @__PURE__ */ __exportAll({
	activeTabBottom: () => activeTabBottom,
	activeTabHeight: () => activeTabHeight,
	activeTabLeft: () => activeTabLeft,
	activeTabRight: () => activeTabRight,
	activeTabTop: () => activeTabTop,
	activeTabWidth: () => activeTabWidth
});
/**
* Indicates the distance on the left side from the parent's container if the tab is active.
* @type {number}
*/
const activeTabLeft = "--active-tab-left";
/**
* Indicates the distance on the right side from the parent's container if the tab is active.
* @type {number}
*/
const activeTabRight = "--active-tab-right";
/**
* Indicates the distance on the top side from the parent's container if the tab is active.
* @type {number}
*/
const activeTabTop = "--active-tab-top";
/**
* Indicates the distance on the bottom side from the parent's container if the tab is active.
* @type {number}
*/
const activeTabBottom = "--active-tab-bottom";
/**
* Indicates the width of the tab if it is active.
* @type {number}
*/
const activeTabWidth = "--active-tab-width";
/**
* Indicates the height of the tab if it is active.
* @type {number}
*/
const activeTabHeight = "--active-tab-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/indicator/TabsIndicator.mjs
var _PrehydrationScript;
const stateAttributesMapping = {
	...tabsStateAttributesMapping,
	activeTabPosition: () => null,
	activeTabSize: () => null
};
const MAX_LAYOUT_ROUNDING_ERROR = 2;
/**
* A visual indicator that can be styled to match the position of the currently active tab.
* Renders a `<span>` element.
*
* Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
*/
const TabsIndicator = /*#__PURE__*/ React$1.forwardRef(function TabsIndicator(componentProps, forwardedRef) {
	const { className, render, renderBeforeHydration = false, style: styleProp, ...elementProps } = componentProps;
	const { getTabElementBySelectedValue, orientation, tabActivationDirection, value } = useTabsRootContext();
	const { tabsListElement, registerIndicatorUpdateListener } = useTabsListContext();
	const rerender = useForcedRerendering();
	React$1.useEffect(() => {
		return registerIndicatorUpdateListener(rerender);
	}, [registerIndicatorUpdateListener, rerender]);
	let activeTabPosition = null;
	let activeTabSize = null;
	let style;
	if (value != null && tabsListElement != null) {
		const activeTab = getTabElementBySelectedValue(value);
		if (activeTab != null) {
			const { width, height } = getCssDimensions(activeTab);
			const { width: tabListWidth, height: tabListHeight } = getCssDimensions(tabsListElement);
			const tabRect = activeTab.getBoundingClientRect();
			const tabsListRect = tabsListElement.getBoundingClientRect();
			const scaleX = tabListWidth > 0 ? tabsListRect.width / tabListWidth : 1;
			const scaleY = tabListHeight > 0 ? tabsListRect.height / tabListHeight : 1;
			let { left, top } = getLayoutOffset(activeTab, tabsListElement);
			const rectLeft = (tabRect.left - tabsListRect.left) / scaleX + tabsListElement.scrollLeft - tabsListElement.clientLeft;
			const rectTop = (tabRect.top - tabsListRect.top) / scaleY + tabsListElement.scrollTop - tabsListElement.clientTop;
			const tabTranslation = getActiveTabTranslation(activeTab);
			if (Math.abs(rectLeft - tabTranslation.x - left) <= MAX_LAYOUT_ROUNDING_ERROR && Math.abs(rectTop - tabTranslation.y - top) <= MAX_LAYOUT_ROUNDING_ERROR) {
				left = rectLeft;
				top = rectTop;
			}
			const right = tabsListElement.scrollWidth - left - width;
			const bottom = tabsListElement.scrollHeight - top - height;
			activeTabPosition = {
				left,
				right,
				top,
				bottom
			};
			activeTabSize = {
				width,
				height
			};
			style = {
				[activeTabLeft]: `${left}px`,
				[activeTabRight]: `${right}px`,
				[activeTabTop]: `${top}px`,
				[activeTabBottom]: `${bottom}px`,
				[activeTabWidth]: `${width}px`,
				[activeTabHeight]: `${height}px`
			};
		}
	}
	const displayIndicator = activeTabSize != null && activeTabSize.width > 0 && activeTabSize.height > 0;
	const element = useRenderElement("span", componentProps, {
		state: {
			orientation,
			activeTabPosition,
			activeTabSize,
			tabActivationDirection
		},
		ref: forwardedRef,
		props: [
			{
				role: "presentation",
				style,
				hidden: !displayIndicator
			},
			elementProps,
			{ suppressHydrationWarning: true }
		],
		stateAttributesMapping
	});
	if (value == null) return null;
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [element, renderBeforeHydration && (_PrehydrationScript || (_PrehydrationScript = /*#__PURE__*/ jsx(PrehydrationScript, { script: "" })))] });
});
TabsIndicator.displayName = "TabsIndicator";
function getActiveTabTranslation(element) {
	const computedStyle = getWindow(element).getComputedStyle(element);
	let { x, y } = getElementTransform(element, computedStyle);
	const { translate } = computedStyle;
	if (translate && translate !== "none") {
		const parts = translate.split(" ");
		x += resolveTranslateLength(parts[0], element.offsetWidth);
		y += resolveTranslateLength(parts[1], element.offsetHeight);
	}
	return {
		x,
		y
	};
}
function resolveTranslateLength(value, referenceSize) {
	if (!value) return 0;
	const numeric = parseFloat(value);
	if (!Number.isFinite(numeric)) return 0;
	return value.endsWith("%") ? numeric / 100 * referenceSize : numeric;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/list/TabsList.mjs
/**
* Groups the individual tab buttons.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
*/
const TabsList = /*#__PURE__*/ React$1.forwardRef(function TabsList(componentProps, forwardedRef) {
	const { activateOnFocus = false, className, loopFocus = true, render, style, ...elementProps } = componentProps;
	const { orientation, setTabMap, tabActivationDirection } = useTabsRootContext();
	const [highlightedTabIndex, setHighlightedTabIndex] = React$1.useState(0);
	const [tabsListElement, setTabsListElement] = React$1.useState(null);
	const indicatorUpdateListenersRef = React$1.useRef(/* @__PURE__ */ new Set());
	const tabResizeObserverElementsRef = React$1.useRef(/* @__PURE__ */ new Set());
	const resizeObserverRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		if (typeof ResizeObserver === "undefined") return;
		const resizeObserver = new ResizeObserver(() => {
			indicatorUpdateListenersRef.current.forEach((listener) => {
				listener();
			});
		});
		resizeObserverRef.current = resizeObserver;
		if (tabsListElement) resizeObserver.observe(tabsListElement);
		tabResizeObserverElementsRef.current.forEach((element) => {
			resizeObserver.observe(element);
		});
		return () => {
			resizeObserver.disconnect();
			resizeObserverRef.current = null;
		};
	}, [tabsListElement]);
	const registerIndicatorUpdateListener = useStableCallback((listener) => {
		indicatorUpdateListenersRef.current.add(listener);
		return () => {
			indicatorUpdateListenersRef.current.delete(listener);
		};
	});
	const registerTabResizeObserverElement = useStableCallback((element) => {
		tabResizeObserverElementsRef.current.add(element);
		resizeObserverRef.current?.observe(element);
		return () => {
			tabResizeObserverElementsRef.current.delete(element);
			resizeObserverRef.current?.unobserve(element);
		};
	});
	const state = {
		orientation,
		tabActivationDirection
	};
	const defaultProps = {
		"aria-orientation": orientation === "vertical" ? "vertical" : void 0,
		role: "tablist"
	};
	const tabsListContextValue = React$1.useMemo(() => ({
		activateOnFocus,
		registerIndicatorUpdateListener,
		registerTabResizeObserverElement,
		tabsListElement
	}), [
		activateOnFocus,
		registerIndicatorUpdateListener,
		registerTabResizeObserverElement,
		tabsListElement
	]);
	return /*#__PURE__*/ jsx(TabsListContext.Provider, {
		value: tabsListContextValue,
		children: /*#__PURE__*/ jsx(CompositeRoot, {
			render,
			className,
			style,
			state,
			refs: [forwardedRef, setTabsListElement],
			props: [defaultProps, elementProps],
			stateAttributesMapping: tabsStateAttributesMapping,
			highlightedIndex: highlightedTabIndex,
			enableHomeAndEndKeys: true,
			loopFocus,
			orientation,
			onHighlightedIndexChange: setHighlightedTabIndex,
			onMapChange: setTabMap,
			disabledIndices: EMPTY_ARRAY
		})
	});
});
TabsList.displayName = "TabsList";
//#endregion
export { TabsRoot as a, useTabsRootContext as c, TabsTab as i, TabsIndicator as n, tabsStateAttributesMapping as o, TabsIndicatorCssVars_exports as r, TabsRootDataAttributes_exports as s, TabsList as t };
