"use client";
import { n as useRenderElement, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { b as fastComponentRef, f as FocusGuard } from "./FloatingPortal-fdj3q1055w3n1njr.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { H as getTarget, U as ownerDocument, V as contains } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { t as cancelOpen } from "./reason-parts-obo7xu8zj57hocn5.js";
import { a as usePopupParentNodeId, f as pressableTriggerOpenStateMapping, o as usePopupTree } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { d as useTriggerDataForwarding } from "./store-eklejlcwrtuvzwv5.js";
import { t as usePopupHandleStore } from "./usePopupHandleStore-rleh9ejkxu87asky.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { i as safePolygon, n as useHoverTriggerInteraction } from "./useHoverPopupInteraction-cydu2w2u0vixfji0.js";
import { t as useButton } from "./useButton-ckp6jys92c9jsg0y.js";
import { n as useCompositeRootContext } from "./CompositeRootContext-olylki2uudb5vb7c.js";
import { t as useClick } from "./useClick-cl4dvvc7oiq3tgod.js";
import { t as isMouseWithinBounds } from "./getPseudoElementBounds-eyubswx13s3yal9u.js";
import { N as useMenuRootContext, j as MenuDisabledContext, n as findRootOwnerId } from "./MenuSubmenuTrigger-6zmzopnh3vdqjvui.js";
import { n as getMenuTreeEvents, t as MenubarContext } from "./MenubarContext-jizrv7vv1chy835y.js";
import { t as useTriggerFocusGuards } from "./useTriggerFocusGuards-c1svf0fs3a4zxt90.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
const NO_PARENT = { type: void 0 };
/**
* A button that opens the menu.
* Renders a `<button>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
const MenuTrigger = fastComponentRef(function MenuTrigger(componentProps, forwardedRef) {
	const { render, className, style, disabled: disabledProp = false, nativeButton = true, id: idProp, openOnHover: openOnHoverProp, delay = 100, closeDelay = 0, handle, payload, ...elementProps } = componentProps;
	const rootContext = useMenuRootContext(true);
	const store = usePopupHandleStore(handle) ?? rootContext?.store;
	if (!store) throw new Error(formatErrorMessage(85, "<Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle."));
	const thisTriggerId = useBaseUiId(idProp);
	const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
	const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
	const controlsId = store.useState("triggerControlsId", thisTriggerId);
	const triggerElementRef = React$1.useRef(null);
	const menubar = React$1.useContext(MenubarContext);
	const parent = menubar?.parent ?? NO_PARENT;
	const isInMenubar = parent.type === "menubar";
	const compositeRootContext = useCompositeRootContext(true);
	const tree = usePopupTree();
	const parentNodeId = usePopupParentNodeId();
	const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
		payload,
		closeDelay,
		parent,
		triggerTree: tree,
		triggerParentNodeId: parentNodeId,
		keyboardEventRelay: isInMenubar ? compositeRootContext?.relayKeyboardEvent : void 0
	});
	const storeDisabled = store.useState("disabled");
	const contextDisabled = React$1.useContext(MenuDisabledContext);
	const rootDisabled = rootContext?.store === store ? contextDisabled : storeDisabled;
	const disabled = disabledProp || rootDisabled || isInMenubar && parent.context.disabled;
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	React$1.useEffect(() => {
		if (!isOpenedByThisTrigger && parent.type === void 0) store.context.allowMouseUpTriggerRef.current = false;
	}, [
		store,
		isOpenedByThisTrigger,
		parent.type
	]);
	const allowMouseUpTriggerTimeout = useTimeout();
	const handleDocumentMouseUp = useStableCallback((mouseEvent) => {
		if (!triggerElementRef.current) return;
		allowMouseUpTriggerTimeout.clear();
		store.context.allowMouseUpTriggerRef.current = false;
		const mouseUpTarget = getTarget(mouseEvent);
		if (contains(triggerElementRef.current, mouseUpTarget) || contains(store.select("positionerElement"), mouseUpTarget) || mouseUpTarget === triggerElementRef.current) return;
		if (mouseUpTarget != null && findRootOwnerId(mouseUpTarget) === store.select("rootId")) return;
		if (isMouseWithinBounds(mouseEvent, triggerElementRef.current)) return;
		getMenuTreeEvents(store.select("popupTree")).emit("treeClose", {
			domEvent: mouseEvent,
			reason: cancelOpen
		});
	});
	React$1.useEffect(() => {
		const doc = ownerDocument(triggerElementRef.current);
		if (isOpenedByThisTrigger && store.select("lastOpenChangeReason") === "trigger-hover") {
			doc.addEventListener("mouseup", handleDocumentMouseUp, { once: true });
			return () => {
				doc.removeEventListener("mouseup", handleDocumentMouseUp);
			};
		}
	}, [
		isOpenedByThisTrigger,
		handleDocumentMouseUp,
		store
	]);
	const parentMenubarHasSubmenuOpen = isInMenubar && parent.context.hasSubmenuOpen;
	const hoverProps = useHoverTriggerInteraction(store, {
		enabled: (openOnHoverProp ?? parentMenubarHasSubmenuOpen) && !disabled && (!isInMenubar || parentMenubarHasSubmenuOpen && !isMountedByThisTrigger),
		handleClose: safePolygon({ blockPointerEvents: !isInMenubar }),
		mouseOnly: true,
		move: false,
		restMs: parent.type === void 0 ? delay : void 0,
		delay: { close: closeDelay },
		triggerElementRef,
		isActiveTrigger: isTriggerActive
	});
	const stickIfOpen = useStickIfOpen(isOpenedByThisTrigger, store.select("lastOpenChangeReason"));
	const click = useClick(store, {
		enabled: !disabled,
		event: isOpenedByThisTrigger && isInMenubar ? "click" : "mousedown",
		toggle: true,
		ignoreMouse: false,
		stickIfOpen: parent.type === void 0 ? stickIfOpen : false
	});
	const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
	const filterTriggerProps = store.useState("filterTriggerProps");
	const { handlePreFocusGuardFocus, handleFocusTargetFocus } = useTriggerFocusGuards(store, triggerElementRef);
	const state = {
		disabled,
		open: isOpenedByThisTrigger
	};
	const ref = [
		forwardedRef,
		buttonRef,
		registerTrigger,
		triggerElementRef
	];
	const getProps = (menubarProps) => [
		click.reference,
		hoverProps ?? EMPTY_OBJECT,
		rootTriggerProps,
		{
			"aria-haspopup": "menu",
			"aria-controls": controlsId,
			id: thisTriggerId,
			onMouseDown: (event) => {
				if (store.select("open")) return;
				allowMouseUpTriggerTimeout.start(200, () => {
					store.context.allowMouseUpTriggerRef.current = true;
				});
				ownerDocument(event.currentTarget).addEventListener("mouseup", handleDocumentMouseUp, { once: true });
			}
		},
		filterTriggerProps,
		menubarProps,
		elementProps,
		getButtonProps
	];
	const element = useRenderElement("button", componentProps, {
		enabled: !isInMenubar,
		stateAttributesMapping: pressableTriggerOpenStateMapping,
		state,
		ref,
		props: isInMenubar ? void 0 : getProps()
	});
	if (menubar) return /*#__PURE__*/ jsx(menubar.Trigger, {
		store,
		focusEnabled: !disabled && parentMenubarHasSubmenuOpen,
		render,
		className,
		style,
		state,
		refs: ref,
		getProps
	});
	return /*#__PURE__*/ jsxs(React$1.Fragment, { children: [
		isOpenedByThisTrigger && /*#__PURE__*/ jsx(FocusGuard, {
			ref: store.context.beforeTriggerFocusGuardRef,
			onFocus: handlePreFocusGuardFocus
		}),
		element,
		isOpenedByThisTrigger && /*#__PURE__*/ jsx(FocusGuard, {
			ref: store.context.triggerFocusTargetRef,
			onFocus: handleFocusTargetFocus
		})
	] });
});
MenuTrigger.displayName = "MenuTrigger";
/**
* Determines whether to ignore clicks after a hover-open.
*/
function useStickIfOpen(open, openReason) {
	const stickIfOpenTimeout = useTimeout();
	const [stickIfOpen, setStickIfOpen] = React$1.useState(false);
	useIsoLayoutEffect(() => {
		if (open && openReason === "trigger-hover") {
			setStickIfOpen(true);
			stickIfOpenTimeout.start(500, () => {
				setStickIfOpen(false);
			});
		} else if (!open) {
			stickIfOpenTimeout.clear();
			setStickIfOpen(false);
		}
	}, [
		open,
		openReason,
		stickIfOpenTimeout
	]);
	return stickIfOpen;
}
//#endregion
export { MenuTrigger as t };
