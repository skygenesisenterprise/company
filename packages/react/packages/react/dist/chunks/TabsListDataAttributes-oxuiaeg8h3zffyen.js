"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { n as endingStyle$1, r as startingStyle$1, t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import { a as TabsRoot, c as useTabsRootContext, i as TabsTab, n as TabsIndicator, o as tabsStateAttributesMapping, t as TabsList } from "./TabsList-o6e6e04yo6tkvxwr.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/panel/TabsPanelDataAttributes.mjs
var TabsPanelDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection$3,
	endingStyle: () => endingStyle,
	hidden: () => hidden,
	index: () => index,
	orientation: () => orientation$3,
	startingStyle: () => startingStyle
});
/**
* Indicates the index of the tab panel.
*/
const index = "data-index";
/**
* Indicates the direction of the activation (based on the previous active tab).
* @type {'left' | 'right' | 'up' | 'down' | 'none'}
*/
const activationDirection$3 = "data-activation-direction";
/**
* Indicates the orientation of the tabs.
* @type {'horizontal' | 'vertical'}
*/
const orientation$3 = "data-orientation";
/**
* Present when the panel is hidden.
*/
const hidden = "data-hidden";
/**
* Present when the panel begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the panel is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/panel/TabsPanel.mjs
const stateAttributesMapping = {
	...tabsStateAttributesMapping,
	...transitionStatusMapping
};
/**
* A panel displayed when the corresponding tab is active.
* Renders a `<div>` element.
*
* Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
*/
const TabsPanel = /*#__PURE__*/ React$1.forwardRef(function TabsPanel(componentProps, forwardedRef) {
	const { className, value, render, keepMounted = false, style, ...elementProps } = componentProps;
	const { value: selectedValue, getTabIdByPanelValue, orientation, tabActivationDirection, registerMountedTabPanel } = useTabsRootContext();
	const id = useBaseUiId();
	const { ref: listItemRef, index: index$1 } = useCompositeListItem();
	const open = value === selectedValue;
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(open);
	const hidden = !mounted;
	const correspondingTabId = getTabIdByPanelValue(value);
	const state = {
		hidden,
		orientation,
		tabActivationDirection,
		transitionStatus
	};
	const panelRef = React$1.useRef(null);
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			listItemRef,
			panelRef
		],
		props: [{
			"aria-labelledby": correspondingTabId,
			hidden,
			id,
			role: "tabpanel",
			tabIndex: open ? 0 : -1,
			inert: inertValue(!open),
			[index]: index$1
		}, elementProps],
		stateAttributesMapping
	});
	useOpenChangeComplete({
		open,
		ref: panelRef,
		onComplete() {
			if (!open) setMounted(false);
		}
	});
	useIsoLayoutEffect(() => {
		if (id == null || hidden && !keepMounted) return;
		return registerMountedTabPanel(value, id);
	}, [
		hidden,
		keepMounted,
		value,
		id,
		registerMountedTabPanel
	]);
	if (!keepMounted && !mounted) return null;
	return element;
});
TabsPanel.displayName = "TabsPanel";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Indicator: () => TabsIndicator,
	List: () => TabsList,
	Panel: () => TabsPanel,
	Root: () => TabsRoot,
	Tab: () => TabsTab
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/tab/TabsTabDataAttributes.mjs
var TabsTabDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection$2,
	active: () => active,
	disabled: () => disabled,
	orientation: () => orientation$2
});
/**
* Indicates the direction of the activation (based on the previous active tab).
* @type {'left' | 'right' | 'up' | 'down' | 'none'}
*/
const activationDirection$2 = "data-activation-direction";
/**
* Indicates the orientation of the tabs.
* @type {'horizontal' | 'vertical'}
*/
const orientation$2 = "data-orientation";
/**
* Present when the tab is disabled.
*/
const disabled = "data-disabled";
/**
* Present when the tab is active.
*/
const active = "data-active";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/indicator/TabsIndicatorDataAttributes.mjs
var TabsIndicatorDataAttributes_exports = /* @__PURE__ */ __exportAll({
	activationDirection: () => activationDirection$1,
	orientation: () => orientation$1
});
/**
* Indicates the direction of the activation (based on the previous active tab).
* @type {'left' | 'right' | 'up' | 'down' | 'none'}
*/
const activationDirection$1 = "data-activation-direction";
/**
* Indicates the orientation of the tabs.
* @type {'horizontal' | 'vertical'}
*/
const orientation$1 = "data-orientation";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tabs/list/TabsListDataAttributes.mjs
var TabsListDataAttributes_exports = /* @__PURE__ */ __exportAll({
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
export { TabsPanelDataAttributes_exports as a, index_parts_exports as i, TabsIndicatorDataAttributes_exports as n, TabsTabDataAttributes_exports as r, TabsListDataAttributes_exports as t };
