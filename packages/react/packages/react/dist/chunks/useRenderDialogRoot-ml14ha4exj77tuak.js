"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { t as FloatingPortal } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { T as isElement } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, H as getTarget, V as contains } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { _ as endingStyle$1, b as startingStyle$1, d as popupTransitionStateMapping, g as closed$1, v as open$1 } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { n as useDismiss } from "./useUnmountAfterClose-muu7g6tmcyl00on7.js";
import { h as usePopupRootSync, m as usePopupRoot, n as createInitialPopupStoreState, p as renderPopupRootChildren, r as createPopupStoreContext, s as popupStoreSelectors, t as BasePopupStore, u as usePopupInteractionProps } from "./store-eklejlcwrtuvzwv5.js";
import { t as NullStore } from "./NullStore-lx159rbct0ctm9bk.js";
import { t as inertValue } from "./inertValue-dn2cdwfd6umii3ni.js";
import { n as useScrollLock, r as InternalBackdrop } from "./FloatingFocusManager-e6mmmshqvgs5trx9.js";
import { a as COMPOSITE_KEYS } from "./composite-fj5at5ezpm9jwin6.js";
import "./constants-cpziggjqhsbqb70g.js";
import { t as MenuPositionerContext } from "./MenuPositionerContext-lrz235snj303xd13.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/root/DialogRootContext.mjs
const DialogRootContext = /*#__PURE__*/ React$1.createContext(void 0);
DialogRootContext.displayName = "DialogRootContext";
function useDialogRootContext(optional) {
	const store = React$1.useContext(DialogRootContext);
	if (!optional && store === void 0) throw new Error(formatErrorMessage(27, "DialogRootContext is missing. Dialog parts must be placed within <Dialog.Root>."));
	return store;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
const DialogPortalContext = /*#__PURE__*/ React$1.createContext(void 0);
DialogPortalContext.displayName = "DialogPortalContext";
function useDialogPortalContext() {
	const value = React$1.useContext(DialogPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(26, "<Dialog.Portal> is missing."));
	return value;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/popup/useDialogPopupKeyDown.mjs
function useDialogPopupKeyDown() {
	const insideMenu = React$1.useContext(MenuPositionerContext) != null;
	return function onKeyDown(event) {
		if (COMPOSITE_KEYS.has(event.key) && (insideMenu || closest(event.currentTarget, `[data-base-ui-composite-root]`))) event.stopPropagation();
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/popup/DialogPopupDataAttributes.mjs
var DialogPopupDataAttributes_exports = /* @__PURE__ */ __exportAll({
	closed: () => closed,
	endingStyle: () => endingStyle,
	nested: () => nested,
	nestedDialogOpen: () => nestedDialogOpen,
	open: () => open,
	startingStyle: () => startingStyle
});
/**
* Present when the dialog is open.
*/
const open = open$1;
/**
* Present when the dialog is closed.
*/
const closed = closed$1;
/**
* Present when the dialog begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the dialog is animating out.
*/
const endingStyle = endingStyle$1;
/**
* Present when the dialog is nested within another dialog.
*/
const nested = "data-nested";
/**
* Present when the dialog has other open dialogs nested within it.
*/
const nestedDialogOpen = "data-nested-dialog-open";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/utils/stateAttributesMapping.mjs
/**
* Shared by `Dialog.Popup` and `Dialog.Viewport`, whose states have the same shape.
* `nested` is not mapped: unmapped `true` booleans already render as `data-nested`.
*/
const dialogStateAttributesMapping = {
	...popupTransitionStateMapping,
	nestedDialogOpen(value) {
		return value ? { [nestedDialogOpen]: "" } : null;
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/portal/DialogPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
*/
const DialogPortal = /*#__PURE__*/ React$1.forwardRef(function DialogPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	const store = useDialogRootContext();
	const mounted = store.useState("mounted");
	const modal = store.useState("modal");
	const open = store.useState("open");
	if (!mounted && !keepMounted) return null;
	return /*#__PURE__*/ jsx(DialogPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ jsxs(FloatingPortal, {
			ref: forwardedRef,
			...portalProps,
			children: [mounted && modal === true && /*#__PURE__*/ jsx(InternalBackdrop, {
				ref: store.context.internalBackdropRef,
				inert: inertValue(!open)
			}), props.children]
		})
	});
});
DialogPortal.displayName = "DialogPortal";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function DialogInteractions({ store, parentContext, isDrawer }) {
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const disablePointerDismissal = store.useState("disablePointerDismissal");
	const modal = store.useState("modal");
	const popupElement = store.useState("popupElement");
	const [ownNestedOpenDialogs, setOwnNestedOpenDialogs] = React$1.useState(0);
	const [ownNestedOpenDrawers, setOwnNestedOpenDrawers] = React$1.useState(0);
	const isTopmost = ownNestedOpenDialogs === 0;
	const dismiss = useDismiss(store, {
		outsidePressEvent() {
			if (store.context.internalBackdropRef.current || store.context.backdropRef.current) return "intentional";
			return {
				mouse: modal === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(event) {
			if (!store.context.outsidePressEnabledRef.current) return false;
			if ("button" in event && event.button !== 0) return false;
			if ("touches" in event) {
				if (event.type === "touchend") {
					if (event.changedTouches.length !== 1 || event.touches.length !== 0) return false;
				} else if (event.touches.length !== 1) return false;
			}
			const target = getTarget(event);
			if (isTopmost && !disablePointerDismissal) {
				if (modal) {
					const internalBackdrop = store.context.internalBackdropRef.current;
					const backdrop = store.context.backdropRef.current;
					return internalBackdrop || backdrop ? internalBackdrop === target || backdrop === target || contains(target, popupElement) && !(isElement(target) && target.hasAttribute("data-base-ui-portal")) : true;
				}
				return true;
			}
			return false;
		},
		escapeKey: isTopmost
	});
	useScrollLock(open && modal === true, popupElement);
	store.useContextCallback("onNestedDialogOpen", (dialogCount, drawerCount) => {
		if (!store.select("open") && !store.select("mounted")) return;
		setOwnNestedOpenDialogs(dialogCount);
		setOwnNestedOpenDrawers(drawerCount);
	});
	useIsoLayoutEffect(() => {
		if (!open && !mounted) {
			setOwnNestedOpenDialogs(0);
			setOwnNestedOpenDrawers(0);
		}
	}, [open, mounted]);
	useIsoLayoutEffect(() => {
		if (!open) return;
		parentContext?.onNestedDialogOpen?.(ownNestedOpenDialogs + 1, ownNestedOpenDrawers + (isDrawer ? 1 : 0));
		return () => parentContext?.onNestedDialogOpen?.(0, 0);
	}, [
		isDrawer,
		open,
		ownNestedOpenDialogs,
		ownNestedOpenDrawers,
		parentContext
	]);
	usePopupInteractionProps(store, {
		activeTriggerProps: dismiss.reference,
		inactiveTriggerProps: dismiss.trigger,
		popupProps: dismiss.floating,
		nestedOpenDialogCount: ownNestedOpenDialogs,
		nestedOpenDrawerCount: ownNestedOpenDrawers
	});
	return null;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/store/DialogStore.mjs
const selectors = {
	...popupStoreSelectors,
	modal: (state) => state.modal,
	nested: (state) => state.nested,
	nestedOpenDialogCount: (state) => state.nestedOpenDialogCount,
	nestedOpenDrawerCount: (state) => state.nestedOpenDrawerCount,
	disablePointerDismissal: (state) => state.disablePointerDismissal,
	openMethod: (state) => state.openMethod,
	descriptionElementId: (state) => state.descriptionElementId,
	titleElementId: (state) => state.titleElementId,
	viewportElement: (state) => state.viewportElement,
	role: (state) => state.role,
	positionerElement: (state) => state.popupElement
};
/**
* The subset of `DialogStore` that detached handle-backed triggers rely on. Both the real
* `DialogStore` and the inert fallback store satisfy it, so a trigger can read from whichever
* store the handle currently exposes.
*/
var DialogStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		super(createInitialState(initialState, defaultPopupId), createInitialContext(), selectors);
	}
};
/**
* Creates the inert fallback store used by detached handle-backed triggers while no
* `Dialog.Root` is attached. It preserves a dialog-specific trigger registry in context so
* detached triggers can register before migrating to the live root store.
*/
function createNullDialogStore() {
	return new NullStore(createInitialState(void 0), createInitialContext(), selectors);
}
function createInitialState(initialState, defaultPopupId) {
	return {
		...createInitialPopupStoreState(defaultPopupId),
		modal: true,
		disablePointerDismissal: false,
		viewportElement: null,
		descriptionElementId: void 0,
		titleElementId: void 0,
		openMethod: null,
		nested: false,
		nestedOpenDialogCount: 0,
		nestedOpenDrawerCount: 0,
		role: "dialog",
		...initialState
	};
}
function createInitialContext() {
	return {
		...createPopupStoreContext(),
		backdropRef: /*#__PURE__*/ React$1.createRef(),
		internalBackdropRef: /*#__PURE__*/ React$1.createRef(),
		outsidePressEnabledRef: { current: true }
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
function useRenderDialogRoot(mode, props) {
	const { children, disablePointerDismissal: disablePointerDismissalProp = false, modal: modalProp = true, handle } = props;
	const isDrawer = mode === "drawer";
	const isAlertDialog = mode === "alert-dialog";
	const modal = isAlertDialog ? true : modalProp;
	const disablePointerDismissal = isAlertDialog || disablePointerDismissalProp;
	const role = isAlertDialog ? "alertdialog" : "dialog";
	const parentStore = useDialogRootContext(true);
	const rootState = {
		modal,
		disablePointerDismissal,
		nested: parentStore != null,
		role
	};
	const { store, open, mounted, payload } = usePopupRoot(props, (initialState, defaultPopupId) => new DialogStore({
		...initialState,
		...rootState
	}, defaultPopupId));
	store.useSyncedValues(rootState);
	usePopupRootSync(store, open);
	const shouldRenderInteractions = open || mounted || handle != null;
	return /*#__PURE__*/ jsx(DialogRootContext.Provider, {
		value: store,
		children: renderPopupRootChildren({
			store,
			handle,
			interactions: shouldRenderInteractions && /*#__PURE__*/ jsx(DialogInteractions, {
				store,
				parentContext: parentStore?.context,
				isDrawer
			}),
			children,
			payload
		})
	});
}
//#endregion
export { DialogPopupDataAttributes_exports as a, useDialogRootContext as c, dialogStateAttributesMapping as i, createNullDialogStore as n, useDialogPopupKeyDown as o, DialogPortal as r, useDialogPortalContext as s, useRenderDialogRoot as t };
