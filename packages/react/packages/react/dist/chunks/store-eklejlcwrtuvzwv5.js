"use client";
import { p as useRefWithInit, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { h as ReactStore, m as dispatchOpenChange, p as PopupTriggerMap } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { C as FOCUSABLE_ATTRIBUTE } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { L as createChangeEventDetails, N as triggerHover, d as imperativeAction, w as none } from "./reason-parts-obo7xu8zj57hocn5.js";
import { a as usePopupParentNodeId, l as createEventEmitter, o as usePopupTree } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { t as useUnmountAfterClose } from "./useUnmountAfterClose-muu7g6tmcyl00on7.js";
import { t as useId$1 } from "./useId-oqsxe8jrj562gzaa.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/popupRoot.mjs
/**
* The props every popup Root shares.
*/
/**
* The store state a popup Root derives from its props when it creates the store.
*/
/**
* The popup store members a popup Root relies on.
*/
/**
* Runs what every popup Root does for its popup, in the order it needs: it creates the store,
* syncs the controlled props and callbacks, keeps the active trigger current, runs the open and
* close transitions, and exposes the `actionsRef` actions.
*
* @param props The props every popup Root shares.
* @param createStore Builds the store exactly once, from the state the props describe and the
*   default popup id. The store belongs to the Root, not to its handle: the handle attaches to it,
*   so swapping the handle re-attaches rather than recreating state. The props only seed it;
*   controlled props are synced after creation.
* @param options What differs between popup Roots.
* @returns The store, and the open and mounted state, payload and transition status it renders.
*/
function usePopupRoot(props, createStore, options = {}) {
	return usePopupRootWithPopupId(props, createStore, useId$1(), options);
}
/**
* `usePopupRoot` for a Root that supplies its own default popup id instead of a generated one.
*
* @param defaultPopupId The default popup id, or `undefined` to leave the popup without one.
*/
function usePopupRootWithPopupId(props, createStore, defaultPopupId, options) {
	const { open: openProp, defaultOpen = false, triggerId: triggerIdProp, defaultTriggerId = null } = props;
	const { closeOnActiveTriggerUnmount = false, animateInitialOpen = false, disabled = false, ownsTreeNode } = options;
	const store = usePopupRootStore((initialPopupId) => createStore({
		open: defaultOpen,
		openProp,
		activeTriggerId: defaultTriggerId,
		triggerIdProp
	}, initialPopupId), defaultPopupId, ownsTreeNode);
	const transitionOpen = usePopupRootOpenState(store, props, disabled);
	store.useControlledProp("triggerIdProp", triggerIdProp);
	const openState = store.useState("open");
	const open = !disabled && openState;
	const mounted = store.useState("mounted");
	const payload = store.useState("payload");
	useImplicitActiveTrigger(store, { closeOnActiveTriggerUnmount });
	return {
		store,
		open,
		mounted,
		payload,
		transitionStatus: usePopupRootTransitions(store, transitionOpen, props, animateInitialOpen)
	};
}
/**
* `usePopupRoot` for a popup that has a single anchor and no triggers to track, such as a Select
* or a Combobox: it leaves out the trigger props and the active trigger.
*
* @param popupRef The element whose closing animations are awaited before the popup unmounts.
*   Defaults to the store's `popupRef`.
*/
function useSingleAnchorPopupRoot(props, createStore, popupRef) {
	const { open: openProp, defaultOpen = false } = props;
	const store = usePopupRootStore((initialPopupId) => createStore({
		open: defaultOpen,
		openProp,
		activeTriggerId: null,
		triggerIdProp: void 0
	}, initialPopupId), useId$1());
	const open = usePopupRootOpenState(store, props, false);
	return {
		store,
		open,
		transitionStatus: usePopupRootTransitions(store, open, props, false, popupRef)
	};
}
/**
* Syncs the controlled `open` prop and the open change callbacks, and returns whether the popup
* renders as open.
*/
function usePopupRootOpenState(store, props, disabled) {
	const { open: openProp, onOpenChange, onOpenChangeComplete } = props;
	store.useControlledProp("openProp", openProp);
	store.useContextCallback("onOpenChange", onOpenChange);
	store.useContextCallback("onOpenChangeComplete", onOpenChangeComplete);
	const openState = store.useState("open");
	return !disabled && (openProp ?? openState);
}
/**
* Runs the open and close transitions and exposes the `actionsRef` actions.
*/
function usePopupRootTransitions(store, open, props, animateInitialOpen, popupRef) {
	const { forceUnmount, transitionStatus } = useOpenStateTransitions(open, store, props.open, animateInitialOpen, popupRef);
	React$1.useImperativeHandle(props.actionsRef, () => ({
		unmount: forceUnmount,
		close: () => store.setOpen(false, createChangeEventDetails(imperativeAction))
	}), [forceUnmount, store]);
	return transitionStatus;
}
/**
* Renders what a popup Root renders inside its context provider, in the order it needs:
*
* 1. The handle attachment, so its layout effect runs before its descendants' and they can call the
*    handle during the Root's initial commit.
* 2. The interactions.
* 3. `children`, called with the payload when it's a function.
*
* It's a plain function rather than a component, so it adds no fiber.
*/
function renderPopupRootChildren(parameters) {
	const { store, handle, interactions, children, payload } = parameters;
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		handle && /*#__PURE__*/ jsx(PopupHandleAttachment, {
			handle,
			store
		}),
		interactions,
		typeof children === "function" ? children({ payload }) : children
	] });
}
/**
* The subset of a popup handle that a Root needs to bind its store to. Both the real handle classes
* and any test double satisfy it.
*/
/**
* Creates and owns a popup store on behalf of a Root part. The store is created exactly once, with
* controlled props and root state synced separately after creation. Keeps the default popup id and
* the popup's place in the popup tree current, and returns the store.
*
* @param createStore Factory that builds the store. Called exactly once, receiving the default
* popup id resolved on the first render.
* @param defaultPopupId The default popup id, or `undefined` to leave the popup without one.
* @param ownsTreeNode Whether the Root creates the id of the popup's node in the popup tree.
*/
function usePopupRootStore(createStore, defaultPopupId, ownsTreeNode) {
	const popupTree = usePopupTree();
	const popupParentNodeId = usePopupParentNodeId();
	const generatedNodeId = useId$1();
	const popupNodeId = ownsTreeNode ? generatedNodeId : void 0;
	const store = useRefWithInit(() => {
		const createdStore = createStore(defaultPopupId);
		createdStore.update({
			popupTree,
			popupNodeId,
			popupParentNodeId
		});
		return createdStore;
	}).current;
	store.useSyncedValue("defaultPopupId", defaultPopupId);
	store.useSyncedValues({
		popupTree,
		popupNodeId,
		popupParentNodeId
	});
	return store;
}
/**
* Attaches a Root's store to a handle for this component's committed lifetime. Rendered before the
* Root's interactions and user children so its layout effect runs before descendant layout
* effects. This lets descendants call the handle during the Root's initial commit without attaching
* during render, which would leak suspended or abandoned stores. Store subscribers are notified by
* `attachStore` in this ordinary layout phase, where React permits synchronous updates.
*
* Rendered only when a handle is present so handle-less Roots avoid mounting an extra fiber and
* layout effect.
*/
function PopupHandleAttachment({ handle, store }) {
	useIsoLayoutEffect(() => {
		return handle.attachStore(store);
	}, [handle, store]);
	return null;
}
/**
* Keeps trigger registration state synchronized while the popup is open.
*
* When a popup opens without an explicit trigger id and exactly one trigger is registered, that
* trigger is claimed as the active trigger, unless the open request deliberately carried no trigger
* (`openedWithoutTrigger`). When the active trigger id is still registered but its
* element changed, the active element is refreshed. When the active trigger id is missing from the
* registry but the same element is still registered under a different id (e.g. the rendered trigger
* carries its own DOM `id` that differs from Base UI's internal trigger id), the active id is
* reassociated to the registered id instead of being treated as lost. When the active trigger
* unregisters, the default path preserves existing ownership so non-closing popup families do not
* silently claim a different trigger while staying open.
*
* If `closeOnActiveTriggerUnmount` is enabled, unregistering a previously resolved active trigger
* requests a close after a microtask so a same-tick replacement trigger with the same id can
* register first. An active trigger id that has not matched a registered trigger yet is treated as
* pending and does not request a close.
*
* This should be called on the Root part.
*
* @param store The Store instance managing the popup state.
* @param options Options for active trigger unmount behavior.
*/
function useImplicitActiveTrigger(store, options = {}) {
	const { closeOnActiveTriggerUnmount = false } = options;
	const resolvedActiveTriggerIdRef = React$1.useRef(null);
	const open = store.useState("open");
	const reactiveTriggerCount = store.useState("triggerCount");
	const activeTriggerId = store.useState("activeTriggerId");
	const reactiveActiveTriggerElement = store.useState("activeTriggerElement");
	useIsoLayoutEffect(() => {
		if (!open) {
			resolvedActiveTriggerIdRef.current = null;
			store.set("triggerCount", 0);
			store.set("openedWithoutTrigger", false);
			return;
		}
		const triggerCount = store.context.triggerElements.size;
		const stateUpdates = { triggerCount };
		const currentActiveTriggerId = store.select("activeTriggerId");
		let lostActiveTriggerId = null;
		if (currentActiveTriggerId) {
			const activeTriggerElement = store.context.triggerElements.getById(currentActiveTriggerId);
			if (!activeTriggerElement) {
				for (const [triggerId, triggerElement] of store.context.triggerElements.entries()) if (triggerElement === store.state.activeTriggerElement) {
					stateUpdates.activeTriggerId = triggerId;
					stateUpdates.activeTriggerElement = triggerElement;
					resolvedActiveTriggerIdRef.current = triggerId;
					break;
				}
				if (stateUpdates.activeTriggerId === void 0) {
					if (resolvedActiveTriggerIdRef.current === currentActiveTriggerId) lostActiveTriggerId = currentActiveTriggerId;
					else resolvedActiveTriggerIdRef.current = null;
				}
			} else {
				resolvedActiveTriggerIdRef.current = currentActiveTriggerId;
				if (activeTriggerElement !== store.state.activeTriggerElement) stateUpdates.activeTriggerElement = activeTriggerElement;
			}
		} else resolvedActiveTriggerIdRef.current = null;
		if (!lostActiveTriggerId && !currentActiveTriggerId && !store.state.openedWithoutTrigger && triggerCount === 1) {
			const iteratorResult = store.context.triggerElements.entries().next();
			if (!iteratorResult.done) {
				const [implicitTriggerId, implicitTriggerElement] = iteratorResult.value;
				stateUpdates.activeTriggerId = implicitTriggerId;
				stateUpdates.activeTriggerElement = implicitTriggerElement;
				resolvedActiveTriggerIdRef.current = implicitTriggerId;
			}
		}
		store.update(stateUpdates);
		if (lostActiveTriggerId) {
			if (closeOnActiveTriggerUnmount) queueMicrotask(() => {
				if (store.select("open") && store.select("activeTriggerId") === lostActiveTriggerId && !store.context.triggerElements.getById(lostActiveTriggerId)) {
					const eventDetails = createChangeEventDetails(none);
					store.setOpen(false, eventDetails);
					if (!eventDetails.isCanceled) store.update({
						activeTriggerId: null,
						activeTriggerElement: null
					});
				}
			});
		}
	}, [
		open,
		store,
		reactiveTriggerCount,
		activeTriggerId,
		reactiveActiveTriggerElement,
		closeOnActiveTriggerUnmount
	]);
}
/**
* Manages the mounted state of the popup.
* Sets up the transition status listeners and handles unmounting when needed.
* Updates the `mounted`, `transitionStatus`, and `preventUnmountingOnClose` states in the store.
*
* @param open Whether the popup is open.
* @param store The Store instance managing the popup state. It resets its open session through
*   `resetOnUnmount` once the popup unmounts.
* @param openProp The Root's `open` prop. Pass the prop itself, not the store's `openProp`: the
*   store only receives it in a layout effect, which is a commit too late for the reset below.
* @param animateInitialOpen Whether a popup that mounts already open should still play its enter
*   transition. Defaults to `false`, so content that was open on the first render (a `defaultOpen`
*   popup on page load, SSR'd markup) appears without animating. Opt in for popups whose subtree
*   only mounts in response to something the user did, such as a submenu inside a menu popup.
* @param popupRef The element whose closing animations are awaited before unmounting.
*
* @returns The transition status, and a function to forcibly unmount the popup. That function is a
*   no-op once the popup is already unmounted, so calling it after the automatic unmount doesn't
*   repeat the completion callback.
*/
function useOpenStateTransitions(open, store, openProp, animateInitialOpen, popupRef = store.context.popupRef) {
	useIsoLayoutEffect(() => {
		store.applyOpenProp(openProp);
	}, [openProp, store]);
	const { mounted, transitionStatus, forceUnmount } = useUnmountAfterClose({
		open,
		ref: popupRef,
		subscribeToAttach: store.subscribe,
		preventUnmountOnClose: store.useState("preventUnmountingOnClose"),
		setPreventUnmountOnClose: (preventUnmountOnClose) => store.set("preventUnmountingOnClose", preventUnmountOnClose),
		animateInitialOpen,
		onUnmount() {
			store.resetOnUnmount();
			store.context.onOpenChangeComplete?.(false);
		}
	});
	useRefWithInit(() => {
		store.set("mounted", mounted);
		return null;
	});
	store.useSyncedValues({
		mounted,
		transitionStatus
	});
	return {
		forceUnmount,
		transitionStatus
	};
}
function usePopupRootSync(store, open) {
	useIsoLayoutEffect(() => {
		if (!open) store.set("openMethod", null);
	}, [open, store]);
	useIsoLayoutEffect(() => () => {
		store.set("openMethod", null);
	}, [store]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
const FOCUSABLE_POPUP_PROPS = {
	tabIndex: -1,
	[FOCUSABLE_ATTRIBUTE]: ""
};
/**
* Returns the default `initialFocus` resolver for a popup. When opened by touch it focuses the
* popup element itself to prevent the virtual keyboard from opening (required for Android
* specifically; iOS handles this automatically). Otherwise it falls back to the default behavior.
*/
function createDefaultInitialFocus(popupRef) {
	return (interactionType) => interactionType === "touch" ? popupRef.current : true;
}
function syncTriggerCount(store) {
	if (store.select("open")) store.set("triggerCount", store.context.triggerElements.size);
}
/**
* Returns a stable callback ref that registers/unregisters the trigger element in the store.
*
* Stable so a downstream ref merger that retains the callback it was first given still reaches the
* trigger's current store. The registration is tracked as a `(store, id, element)` triple, so
* unregistering targets the store the element was actually registered in.
*
* Since the callback never changes, the caller must re-run it from a layout effect keyed on
* `[store, id]` to migrate an already-registered element. That effect is also what registers the
* element in the first place when `id` only resolves after the first commit (React 17's `useId`
* fallback), because the register call made while the id is still `undefined` does nothing.
*
* @param id Id of the trigger.
* @param store The Store instance where the trigger should be registered.
*/
function useTriggerRegistration(id, store) {
	const registrationRef = React$1.useRef(null);
	return useStableCallback((element) => {
		const registration = registrationRef.current;
		if (registration !== null) {
			if (registration.element === element && registration.store === store && registration.id === id) return;
			registrationRef.current = null;
			const registeredStore = registration.store;
			if (registeredStore.context.triggerElements.getById(registration.id) === registration.element) {
				registeredStore.context.triggerElements.delete(registration.id);
				syncTriggerCount(registeredStore);
			}
		}
		if (element !== null && id !== void 0) {
			registrationRef.current = {
				store,
				id,
				element
			};
			store.context.triggerElements.add(id, element);
			syncTriggerCount(store);
		}
	});
}
/**
* Sets up trigger data forwarding to the store.
*
* @param triggerId Id of the trigger.
* @param triggerElementRef Ref for the trigger DOM element.
* @param store The Store instance managing the popup state.
* @param stateUpdates An object with state updates to apply when the trigger is active.
*/
function useTriggerDataForwarding(triggerId, triggerElementRef, store, stateUpdates) {
	const isMountedByThisTrigger = store.useState("isMountedByTrigger", triggerId);
	const baseRegisterTrigger = useTriggerRegistration(triggerId, store);
	const applyTriggerData = useStableCallback((element) => {
		const open = store.select("open");
		const activeTriggerId = store.select("activeTriggerId");
		if (activeTriggerId === triggerId) {
			const changes = {
				activeTriggerElement: element,
				...open ? stateUpdates : null
			};
			store.update(changes);
			return;
		}
		if (activeTriggerId == null && open && !store.state.openedWithoutTrigger) {
			const changes = {
				activeTriggerId: triggerId ?? null,
				activeTriggerElement: element,
				...stateUpdates
			};
			store.update(changes);
		}
	});
	const registerTrigger = useStableCallback((element) => {
		baseRegisterTrigger(element);
		if (element) applyTriggerData(element);
	});
	useIsoLayoutEffect(() => {
		registerTrigger(triggerElementRef.current);
		return () => registerTrigger(null);
	}, [
		registerTrigger,
		triggerElementRef,
		store,
		triggerId
	]);
	useIsoLayoutEffect(() => {
		if (isMountedByThisTrigger) {
			const changes = {
				activeTriggerElement: triggerElementRef.current,
				...stateUpdates
			};
			store.update(changes);
		}
	}, [
		isMountedByThisTrigger,
		store,
		triggerElementRef,
		...Object.values(stateUpdates)
	]);
	return {
		registerTrigger,
		isMountedByThisTrigger
	};
}
function usePopupInteractionProps(store, statePart) {
	store.useSyncedValues(statePart);
	useIsoLayoutEffect(() => () => {
		store.update({
			activeTriggerProps: EMPTY_OBJECT,
			inactiveTriggerProps: EMPTY_OBJECT,
			popupProps: EMPTY_OBJECT
		});
	}, [store]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/store.mjs
/**
* State common to all popup stores.
*/
function createInitialPopupStoreState(defaultPopupId) {
	return {
		open: false,
		openProp: void 0,
		mounted: false,
		transitionStatus: void 0,
		defaultPopupId,
		triggerCount: 0,
		popupTree: null,
		popupNodeId: void 0,
		popupParentNodeId: null,
		preventUnmountingOnClose: false,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		anchorElement: null,
		openedWithoutTrigger: false,
		openChangeReason: null,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		anchorOverride: null,
		activeTriggerProps: EMPTY_OBJECT,
		inactiveTriggerProps: EMPTY_OBJECT,
		popupProps: EMPTY_OBJECT
	};
}
/**
* Creates the context every popup store starts with, including what the interaction hooks share.
*/
function createPopupStoreContext() {
	return {
		popupRef: /*#__PURE__*/ React$1.createRef(),
		triggerElements: new PopupTriggerMap(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		events: createEventEmitter()
	};
}
const activeTriggerIdSelector = (state) => state.triggerIdProp ?? state.activeTriggerId;
const openSelector = (state) => state.openProp ?? state.open;
const activeTriggerElementSelector = (state) => state.mounted ? state.activeTriggerElement : null;
const popupIdSelector = (state) => {
	return (state.popupElement?.id ?? state.defaultPopupId) || void 0;
};
function triggerOwnsOpenPopup(state, triggerId) {
	return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) === triggerId;
}
function triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) {
	if (triggerOwnsOpenPopup(state, triggerId)) return true;
	return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) == null && !state.openedWithoutTrigger && state.triggerCount === 1;
}
const popupStoreSelectors = {
	open: openSelector,
	mounted: (state) => state.mounted,
	transitionStatus: (state) => openSelector(state) && !state.mounted ? "starting" : state.transitionStatus,
	triggerCount: (state) => state.triggerCount,
	popupTree: (state) => state.popupTree,
	popupNodeId: (state) => state.popupNodeId,
	popupParentNodeId: (state) => state.popupParentNodeId,
	preventUnmountingOnClose: (state) => state.preventUnmountingOnClose,
	payload: (state) => state.payload,
	activeTriggerId: activeTriggerIdSelector,
	activeTriggerElement: activeTriggerElementSelector,
	popupId: popupIdSelector,
	/**
	* Whether the trigger with the given ID was used to open the popup.
	*/
	isTriggerActive: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId,
	/**
	* Whether the popup is open and was activated by a trigger with the given ID.
	*/
	isOpenedByTrigger: triggerOwnsOpenPopup,
	/**
	* Whether the popup is mounted and was activated by a trigger with the given ID.
	*/
	isMountedByTrigger: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId && state.mounted,
	triggerProps: (state, isActive) => isActive ? state.activeTriggerProps : state.inactiveTriggerProps,
	/**
	* Popup id for the trigger that currently owns the open popup.
	*/
	triggerPopupId: (state, triggerId) => triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) ? popupIdSelector(state) : void 0,
	popupProps: (state) => state.popupProps,
	popupElement: (state) => state.popupElement,
	positionerElement: (state) => openSelector(state) && !state.mounted ? null : state.positionerElement,
	defaultPopupId: (state) => state.defaultPopupId,
	anchorElement: (state) => state.anchorElement,
	anchor: (state) => state.anchorOverride ?? activeTriggerElementSelector(state)
};
/**
* Applies what follows from a change of the trigger the popup is anchored to: the trigger is
* remembered as the anchor element, and an anchor override that followed the old trigger follows
* the new one.
*/
function syncAnchorState(previous, next) {
	const previousAnchor = activeTriggerElementSelector(previous);
	const nextAnchor = activeTriggerElementSelector(next);
	if (previousAnchor === nextAnchor) return next;
	const followsAnchor = next.anchorOverride === previous.anchorOverride && previous.anchorOverride === previousAnchor;
	return {
		...next,
		anchorElement: nextAnchor ?? next.anchorElement,
		anchorOverride: followsAnchor ? nextAnchor : next.anchorOverride
	};
}
function createPopupOpenState(state, open, trigger, preventUnmountOnClose) {
	const preventUnmountingOnClose = !open && (state.preventUnmountingOnClose || preventUnmountOnClose);
	const triggerId = trigger?.id ?? null;
	let activeTriggerId = activeTriggerIdSelector(state);
	let activeTriggerElement = state.activeTriggerElement;
	if (open || triggerId && trigger !== state.activeTriggerElement) {
		activeTriggerId = triggerId;
		activeTriggerElement = trigger ?? null;
	}
	return {
		open,
		preventUnmountingOnClose,
		activeTriggerId,
		activeTriggerElement,
		openedWithoutTrigger: open ? trigger == null : state.openedWithoutTrigger
	};
}
/**
* The change event details a popup passes to `onOpenChange`.
*/
/**
* State a popup store commits along with an accepted open change, on top of the open state that
* every popup commits.
*/
/**
* State a popup store resets once its popup unmounts, on top of the fields every popup resets.
*/
/**
* The store of a popup Root. It holds the state every popup shares and runs every open change in
* the same order:
*
* 1. A close request while the popup is closed is dropped, and `isOpenChangeIgnored` can drop any
*    other change, before `onOpenChange` hears about it. A dropped close still cancels a pending
*    hover open.
* 2. `getCloseTrigger` can name the trigger a close request without one reports.
* 3. `preventUnmountOnClose()` is added to the event details.
* 4. `onOpenChange` is called and can cancel the change.
* 5. A cancelled change goes no further.
* 6. The interactions are notified.
* 7. `prepareOpenChange` runs the store's own side effects and returns its extra state.
* 8. One update commits the change, synchronously when `isCommittedSynchronously` says so. By
*    default only hover changes are, and a store can turn that off, as Menu does.
*
* `onOpenChange` only hears about changes that can happen. A change the store would not commit
* belongs in step 1, so it is dropped before it is reported. A controlled popup's last request
* counts as its state until the `open` prop changes, so a close after an open the parent declined
* without `cancel()` is still reported. A store can drop more in step 1 through
* `isOpenChangeIgnored`, as Menu and Combobox do.
*
* Once the popup has finished closing and unmounts, `resetOnUnmount` clears what the open session
* left behind, along with the store's own fields from `prepareUnmount`.
*
* Each popup store overrides only the steps where it differs.
*/
var BasePopupStore = class extends ReactStore {
	openSession = {};
	appliedOpenProp = this.state.openProp;
	setState(newState) {
		if (!openSelector(this.state) && openSelector(newState)) this.openSession = {};
		super.setState(this.anchorsToActiveTrigger() ? syncAnchorState(this.state, newState) : newState);
	}
	/**
	* Whether the popup anchors to the trigger that opened it. A store that keeps its anchor in
	* `anchorElement` itself turns this off.
	*/
	anchorsToActiveTrigger() {
		return true;
	}
	/**
	* Clears the anchor element and the anchor override. The trigger and positioner elements come
	* from the popup's own state, so they stay.
	*/
	clearPositioning() {
		this.update({
			anchorElement: null,
			anchorOverride: null
		});
	}
	setOpen = (nextOpen, eventDetails) => {
		const details = eventDetails;
		if (!nextOpen && !this.state.open && !this.state.openProp) {
			this.context.events.emit("droppedClose", void 0);
			return;
		}
		if (this.isOpenChangeIgnored(nextOpen, details)) return;
		if (!nextOpen && details.trigger == null) {
			const closeTrigger = this.getCloseTrigger();
			details.trigger = closeTrigger?.isConnected ? closeTrigger : void 0;
		}
		let preventUnmountOnClose = false;
		let closeSession;
		details.preventUnmountOnClose = () => {
			preventUnmountOnClose = true;
			if (closeSession === this.openSession) this.set("preventUnmountingOnClose", true);
		};
		this.context.onOpenChange?.(nextOpen, details);
		if (details.isCanceled) return;
		dispatchOpenChange(this.context, popupStoreSelectors.open(this.state), nextOpen, details, details.trigger != null && details.trigger !== this.state.activeTriggerElement);
		const extraState = this.prepareOpenChange(nextOpen, details);
		const commit = () => {
			this.update({
				...extraState,
				...createPopupOpenState(this.state, nextOpen, details.trigger, preventUnmountOnClose),
				openChangeReason: details.reason
			});
		};
		if (!nextOpen) closeSession = this.openSession;
		if (this.isCommittedSynchronously(details)) ReactDOM.flushSync(commit);
		else commit();
	};
	/**
	* Returns whether to drop an open change before `onOpenChange` hears about it.
	*/
	isOpenChangeIgnored(_nextOpen, _eventDetails) {
		return false;
	}
	/**
	* Returns the trigger to report for a close request that carries none: the trigger the popup is
	* open from.
	*/
	getCloseTrigger() {
		const activeTriggerId = activeTriggerIdSelector(this.state);
		if (activeTriggerId == null) return;
		return this.context.triggerElements.getById(activeTriggerId) ?? activeTriggerElementSelector(this.state);
	}
	/**
	* Runs the store's own side effects for an accepted open change and returns the state to commit
	* with it.
	*/
	prepareOpenChange(_nextOpen, _eventDetails) {
		return {};
	}
	/**
	* Applies the controlled `open` prop. A prop that matches the last request is the parent
	* accepting it, so what the request committed stays. Any other change of the prop comes from the
	* parent alone: it drops the request and what the store keeps about it, such as why its
	* transition is instant. The prop a popup mounts with is not a change.
	*/
	applyOpenProp(openProp) {
		const changed = openProp !== this.appliedOpenProp;
		this.appliedOpenProp = openProp;
		if (openProp === void 0 || openProp === this.state.open) return;
		this.update({
			...changed ? this.prepareOpenPropChange() : void 0,
			...openProp ? void 0 : { open: false }
		});
	}
	/**
	* Returns the state to reset when the `open` prop changes the popup without a matching request.
	*/
	prepareOpenPropChange() {
		return {};
	}
	/**
	* Returns whether to commit an open change synchronously. Hover changes are, so
	* `node.getAnimations()` sees the new state.
	*/
	isCommittedSynchronously(eventDetails) {
		return eventDetails.reason === triggerHover;
	}
	/**
	* Clears what the open session left behind once the popup has finished closing and unmounted.
	*/
	resetOnUnmount() {
		const unmountState = {
			mounted: false,
			preventUnmountingOnClose: false
		};
		if (!this.state.open) {
			unmountState.activeTriggerId = null;
			unmountState.activeTriggerElement = null;
		}
		this.update({
			...this.prepareUnmount(),
			...unmountState
		});
	}
	/**
	* Runs the store's own cleanup once the popup has unmounted and returns the state to reset with
	* it.
	*/
	prepareUnmount() {
		return {};
	}
};
/**
* The `instantType` of a popup that opens on hover, such as a tooltip or a preview card. Opening on
* focus and closing with the trigger or Escape skip the transition, and a hover change plays it.
*/
function getHoverPopupInstantType(nextOpen, reason) {
	if (nextOpen && reason === "trigger-focus") return { instantType: "focus" };
	if (!nextOpen && (reason === "trigger-press" || reason === "escape-key")) return { instantType: "dismiss" };
	if (reason === "trigger-hover") return { instantType: void 0 };
	return {};
}
/**
* Whether a press comes from the keyboard or assistive technology. Those produce `detail === 0`
* clicks, while mouse-gesture clicks (including the drag-release click a menu item synthesizes)
* carry `detail >= 1`.
*/
function isKeyboardClick(reason, event) {
	return (reason === "trigger-press" || reason === "item-press") && event?.detail === 0;
}
/**
* The `instantType` of a popup that opens on press, such as a menu or a select. A keyboard press on
* the trigger or an item, an arrow-key list navigation open, and a close with Escape or arrow-key
* list navigation skip the transition.
*/
function getPressPopupInstantType(nextOpen, reason, event) {
	if (isKeyboardClick(reason, event) || nextOpen && reason === "list-navigation") return "click";
	if (!nextOpen && (reason === "escape-key" || reason === "list-navigation" || reason == null)) return "dismiss";
}
/**
* Store members a detached handle-backed trigger reads or invokes for trigger registration and data
* forwarding. `set`/`update` are included only for trigger-count and trigger-data bookkeeping; on a
* detached (inert) store they are intentionally no-ops, so a write through them is not guaranteed to
* be durable. Component handle-store views Pick these from their concrete store (preserving its
* context and selectors) and add any component-specific trigger-invoked members such as `setOpen`.
*/
/**
* The subset of a popup store that trigger registration and data forwarding rely on. Narrow enough
* that an inert store can be passed while detached.
*/
//#endregion
export { useSingleAnchorPopupRoot as _, getPressPopupInstantType as a, FOCUSABLE_POPUP_PROPS as c, useTriggerDataForwarding as d, useTriggerRegistration as f, usePopupRootWithPopupId as g, usePopupRootSync as h, getHoverPopupInstantType as i, createDefaultInitialFocus as l, usePopupRoot as m, createInitialPopupStoreState as n, isKeyboardClick as o, renderPopupRootChildren as p, createPopupStoreContext as r, popupStoreSelectors as s, BasePopupStore as t, usePopupInteractionProps as u };
