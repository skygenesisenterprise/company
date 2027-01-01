"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { E as isHTMLElement, T as isElement } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, M as jsdom, V as contains, w as TYPEABLE_SELECTOR } from "./vendor-utils-o2hmbljbd7q3eboo.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/CommonTriggerDataAttributes.mjs
/**
* Present when the popup is open.
*/
const popupOpen$1 = "data-popup-open";
/**
* Present when a pressable trigger is pressed.
*/
const pressed = "data-pressed";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/tooltip/trigger/TooltipTriggerDataAttributes.mjs
var TooltipTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	popupOpen: () => popupOpen,
	triggerDisabled: () => triggerDisabled
});
/**
* Present when the corresponding tooltip is open.
*/
const popupOpen = popupOpen$1;
/**
* Present when the trigger is disabled, either by the `disabled` prop or by a parent `<Tooltip.Root>` component.
*/
const triggerDisabled = "data-trigger-disabled";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/element.mjs
function isTargetInsideEnabledTrigger(target, triggerElements) {
	if (!isElement(target)) return false;
	const targetElement = target;
	if (triggerElements.hasElement(targetElement)) return !targetElement.hasAttribute(triggerDisabled);
	for (const [, trigger] of triggerElements.entries()) if (contains(trigger, targetElement)) return !trigger.hasAttribute(triggerDisabled);
	return false;
}
function isEventTargetWithin(event, node) {
	if (node == null) return false;
	if ("composedPath" in event) return event.composedPath().includes(node);
	const eventAgain = event;
	return eventAgain.target != null && contains(node, eventAgain.target);
}
function isEventFromCurrentTarget(event) {
	return event.target === event.currentTarget || isEventTargetWithin(event.nativeEvent, event.currentTarget);
}
function isRootElement(element) {
	return element.matches("html,body");
}
function isTypeableElement(element) {
	return isHTMLElement(element) && element.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function isInteractiveElement(element, boundary) {
	const interactiveElement = closest(element, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${TYPEABLE_SELECTOR}`);
	if (!interactiveElement) return false;
	if (!boundary) return true;
	return interactiveElement !== boundary && contains(boundary, interactiveElement);
}
function isTypeableCombobox(element) {
	if (!element) return false;
	return element.getAttribute("role") === "combobox" && isTypeableElement(element);
}
function matchesFocusVisible(element) {
	if (!element || jsdom) return true;
	try {
		return element.matches(":focus-visible");
	} catch {
		return true;
	}
}
function getFloatingFocusElement(positionerElement) {
	if (!positionerElement) return null;
	return positionerElement.hasAttribute("data-base-ui-focusable") ? positionerElement : positionerElement.querySelector(`[data-base-ui-focusable]`) || positionerElement;
}
//#endregion
export { isRootElement as a, isTypeableElement as c, triggerDisabled as d, popupOpen$1 as f, isInteractiveElement as i, matchesFocusVisible as l, isEventFromCurrentTarget as n, isTargetInsideEnabledTrigger as o, pressed as p, isEventTargetWithin as r, isTypeableCombobox as s, getFloatingFocusElement as t, TooltipTriggerDataAttributes_exports as u };
