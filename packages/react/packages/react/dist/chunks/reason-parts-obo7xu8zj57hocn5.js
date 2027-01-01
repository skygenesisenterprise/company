"use client";
import { s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
/**
* Maps a change `reason` string to the corresponding native event type.
*/
/**
* Details of custom change events emitted by Base UI components.
*/
/**
* Details of custom generic events emitted by Base UI components.
*/
/** Highlight navigation uses mouse events for hover and pointer events for leaving an item. */
/**
* Creates a Base UI event details object with the given reason and utilities
* for preventing Base UI's internal event handling.
*/
function createChangeEventDetails(reason, event, trigger, customProperties) {
	let canceled = false;
	let allowPropagation = false;
	const custom = customProperties ?? EMPTY_OBJECT;
	return {
		reason,
		event: event ?? new Event("base-ui"),
		cancel() {
			canceled = true;
		},
		allowPropagation() {
			allowPropagation = true;
		},
		get isCanceled() {
			return canceled;
		},
		get isPropagationAllowed() {
			return allowPropagation;
		},
		trigger,
		...custom
	};
}
function createGenericEventDetails(reason, event, customProperties) {
	const custom = customProperties ?? EMPTY_OBJECT;
	return {
		reason,
		event: event ?? new Event("base-ui"),
		...custom
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/reason-parts.mjs
const none = "none";
const triggerPress = "trigger-press";
const triggerHover = "trigger-hover";
const triggerFocus = "trigger-focus";
const outsidePress = "outside-press";
const itemPress = "item-press";
const closePress = "close-press";
const linkPress = "link-press";
const clearPress = "clear-press";
const chipRemovePress = "chip-remove-press";
const trackPress = "track-press";
const incrementPress = "increment-press";
const decrementPress = "decrement-press";
const inputChange = "input-change";
const inputClear = "input-clear";
const inputBlur = "input-blur";
const inputPaste = "input-paste";
const inputPress = "input-press";
const focusOut = "focus-out";
const escapeKey = "escape-key";
const closeWatcher = "close-watcher";
const listNavigation = "list-navigation";
const keyboard = "keyboard";
const pointer = "pointer";
const drag = "drag";
const wheel = "wheel";
const scrub = "scrub";
const popupClose = "popup-close";
const cancelOpen = "cancel-open";
const siblingOpen = "sibling-open";
const disabled = "disabled";
const missing = "missing";
const initial = "initial";
const imperativeAction = "imperative-action";
const swipe = "swipe";
const windowResize = "window-resize";
//#endregion
export { swipe as A, missing as C, popupClose as D, pointer as E, wheel as F, windowResize as I, createChangeEventDetails as L, triggerFocus as M, triggerHover as N, scrub as O, triggerPress as P, createGenericEventDetails as R, listNavigation as S, outsidePress as T, inputPaste as _, closeWatcher as a, keyboard as b, drag as c, imperativeAction as d, incrementPress as f, inputClear as g, inputChange as h, closePress as i, trackPress as j, siblingOpen as k, escapeKey as l, inputBlur as m, chipRemovePress as n, decrementPress as o, initial as p, clearPress as r, disabled as s, cancelOpen as t, focusOut as u, inputPress as v, none as w, linkPress as x, itemPress as y };
