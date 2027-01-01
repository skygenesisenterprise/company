"use client";
import { p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { h as ReactStore, m as dispatchOpenChange, p as PopupTriggerMap } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { a as usePopupParentNodeId, l as createEventEmitter, o as usePopupTree } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { t as useId } from "./useId-oqsxe8jrj562gzaa.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/floating-root/FloatingRootStore.mjs
/**
* The state of a `FloatingRootStore`, synced from the component that owns it.
*/
/**
* The non-reactive context of a `FloatingRootStore`: what the interaction hooks share, plus the
* owner's open change callback.
*/
const selectors = {
	open: (state) => state.open,
	transitionStatus: (state) => state.transitionStatus,
	anchorElement: (state) => state.anchorElement,
	anchor: (state) => state.anchorOverride ?? state.anchorElement,
	positionerElement: (state) => state.positionerElement,
	defaultPopupId: (state) => state.defaultPopupId,
	popupTree: (state) => state.popupTree,
	popupNodeId: (state) => state.popupNodeId,
	popupParentNodeId: (state) => state.popupParentNodeId
};
/**
* An interaction store for components without a popup store: Navigation Menu and Toast. It holds
* a copy of the open state, anchor and elements that its owner syncs in from a layout effect
* whenever they change (see `useFloatingRootStore`), and reports open changes back through
* `onOpenChange`.
*/
var FloatingRootStore = class extends ReactStore {
	constructor(options) {
		const { onOpenChange, triggerElements, ...initialState } = options;
		super({
			popupTree: null,
			popupNodeId: void 0,
			popupParentNodeId: null,
			...initialState,
			transitionStatus: void 0,
			anchorOverride: null
		}, {
			onOpenChange,
			events: createEventEmitter(),
			triggerElements
		}, selectors);
	}
	/**
	* Emits the `openchange` event through the internal event emitter and calls the `onOpenChange` handler with the provided arguments.
	*
	* @param newOpen The new open state.
	* @param eventDetails Details about the event that triggered the open state change.
	*/
	setOpen = (newOpen, eventDetails) => {
		dispatchOpenChange(this.context, this.state.open, newOpen, eventDetails);
		this.context.onOpenChange?.(newOpen, eventDetails);
	};
	/**
	* Forgets the anchor and elements positioning reads while the popup isn't mounted, so
	* positioning doesn't run for a `keepMounted` popup that is closed.
	*/
	clearPositioning() {
		this.update({
			positionerElement: null,
			anchorElement: null,
			anchorOverride: null
		});
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/floating-root/useFloatingRootStore.mjs
/**
* What `useFloatingRootStore` syncs into its store.
*/
/**
* Creates a `FloatingRootStore` for components that manage their open state without a popup
* store. The open state, anchor and positioner element are synced into it from a layout effect
* whenever they change; `onOpenChange` and the nesting flag are updated during render.
*/
function useFloatingRootStore(options) {
	const { open = false, onOpenChange, elements = {}, nodeId } = options;
	const defaultPopupId = useId();
	const popupTree = usePopupTree();
	const popupParentNodeId = usePopupParentNodeId();
	const store = useRefWithInit(() => new FloatingRootStore({
		open,
		onOpenChange,
		anchorElement: elements.anchor ?? null,
		positionerElement: elements.positionerElement ?? null,
		triggerElements: new PopupTriggerMap(),
		defaultPopupId,
		popupTree,
		popupNodeId: nodeId,
		popupParentNodeId
	})).current;
	useIsoLayoutEffect(() => {
		const valuesToSync = {
			open,
			defaultPopupId
		};
		if (elements.anchor !== void 0) valuesToSync.anchorElement = elements.anchor;
		if (elements.positionerElement !== void 0) valuesToSync.positionerElement = elements.positionerElement;
		store.update(valuesToSync);
	}, [
		open,
		defaultPopupId,
		elements.anchor,
		elements.positionerElement,
		store
	]);
	store.useSyncedValues({
		popupTree,
		popupNodeId: nodeId,
		popupParentNodeId
	});
	store.context.onOpenChange = onOpenChange;
	return store;
}
//#endregion
export { FloatingRootStore as n, useFloatingRootStore as t };
