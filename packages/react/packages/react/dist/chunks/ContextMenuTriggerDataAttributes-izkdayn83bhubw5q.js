"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { H as getTarget, U as ownerDocument, V as contains, j as stopEvent } from "./vendor-utils-fw1gz52dmwdz5ctw.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, P as triggerPress, t as cancelOpen } from "./reason-parts-obo7xu8zj57hocn5.js";
import { f as pressableTriggerOpenStateMapping } from "./PopupTree-ent95ennb1dvdap5.js";
import { f as popupOpen$1, p as pressed$1 } from "./element-frweub583y6y33kh.js";
import { t as useId$1 } from "./useId-oqsxe8jrj562gzaa.js";
import { t as Separator } from "./Separator-ezpz9k808jx2bic4.js";
import { A as useContextMenuRootContext, C as MenuCheckboxItemIndicator, M as MenuRootContext, N as useMenuRootContext, b as MenuGroupLabel, c as MenuRadioItemIndicator, f as MenuPositioner, i as MenuRoot, k as ContextMenuRootContext, l as MenuRadioItem, m as MenuPopup, n as findRootOwnerId, p as MenuPortal, r as MenuSubmenuRoot, t as MenuSubmenuTrigger, u as MenuRadioGroup, v as MenuLinkItem, w as MenuCheckboxItem, x as MenuGroup, y as MenuItem } from "./MenuSubmenuTrigger-ff3u7w74h4ulsjrz.js";
import { m as MenuArrow, p as MenuBackdrop } from "./MenuSubmenuTriggerDataAttributes-gpg1pbobpvd0zo2f.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/context-menu/root/ContextMenuRoot.mjs
/**
* A component that creates a context menu activated by right clicking or long pressing.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Context Menu](https://base-ui.com/react/components/context-menu)
*/
function ContextMenuRoot(props) {
	const [anchor, setAnchor] = React$1.useState({ getBoundingClientRect() {
		return DOMRect.fromRect({
			width: 0,
			height: 0,
			x: 0,
			y: 0
		});
	} });
	const backdropRef = React$1.useRef(null);
	const internalBackdropRef = React$1.useRef(null);
	const actionsRef = React$1.useRef(null);
	const positionerRef = React$1.useRef(null);
	const allowMouseUpTriggerRef = React$1.useRef(true);
	const initialCursorPointRef = React$1.useRef(null);
	const id = useId$1();
	const contextValue = React$1.useMemo(() => ({
		anchor,
		setAnchor,
		actionsRef,
		backdropRef,
		internalBackdropRef,
		positionerRef,
		allowMouseUpTriggerRef,
		initialCursorPointRef,
		rootId: id
	}), [anchor, id]);
	return /*#__PURE__*/ jsx(ContextMenuRootContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ jsx(MenuRootContext.Provider, {
			value: void 0,
			children: /*#__PURE__*/ jsx(MenuRoot, { ...props })
		})
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/context-menu/trigger/ContextMenuTrigger.mjs
const LONG_PRESS_DELAY = 500;
/**
* An area that opens the menu on right click or long press.
* Renders a `<div>` element.
*
* Documentation: [Base UI Context Menu](https://base-ui.com/react/components/context-menu)
*/
const ContextMenuTrigger = /*#__PURE__*/ React$1.forwardRef(function ContextMenuTrigger(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { setAnchor, actionsRef, internalBackdropRef, backdropRef, positionerRef, allowMouseUpTriggerRef, initialCursorPointRef, rootId } = useContextMenuRootContext(false);
	const { store } = useMenuRootContext(false);
	const open = store.useState("open");
	const disabled = store.useState("disabled");
	const triggerRef = React$1.useRef(null);
	const touchPositionRef = React$1.useRef(null);
	const longPressTimeout = useTimeout();
	const allowMouseUpTimeout = useTimeout();
	const allowMouseUpRef = React$1.useRef(false);
	const mouseUpAbortControllerRef = React$1.useRef(null);
	function handleLongPress(x, y, event) {
		const isTouchEvent = event.type.startsWith("touch");
		initialCursorPointRef.current = {
			x,
			y
		};
		setAnchor({ getBoundingClientRect() {
			return DOMRect.fromRect({
				width: isTouchEvent ? 10 : 0,
				height: isTouchEvent ? 10 : 0,
				x,
				y
			});
		} });
		allowMouseUpRef.current = false;
		actionsRef.current?.setOpen(true, createChangeEventDetails(triggerPress, event));
		allowMouseUpTimeout.start(LONG_PRESS_DELAY, () => {
			allowMouseUpRef.current = true;
		});
	}
	function handleContextMenu(event) {
		if (disabled) return;
		allowMouseUpTriggerRef.current = true;
		stopEvent(event);
		handleLongPress(event.clientX, event.clientY, event.nativeEvent);
		const doc = ownerDocument(triggerRef.current);
		mouseUpAbortControllerRef.current?.abort();
		const mouseUpAbortController = new AbortController();
		mouseUpAbortControllerRef.current = mouseUpAbortController;
		doc.addEventListener("mouseup", (mouseEvent) => {
			allowMouseUpTriggerRef.current = false;
			if (!allowMouseUpRef.current) return;
			allowMouseUpTimeout.clear();
			allowMouseUpRef.current = false;
			const mouseUpTarget = getTarget(mouseEvent);
			if (contains(positionerRef.current, mouseUpTarget)) return;
			if (rootId && mouseUpTarget && findRootOwnerId(mouseUpTarget) === rootId) return;
			actionsRef.current?.setOpen(false, createChangeEventDetails(cancelOpen, mouseEvent));
		}, {
			once: true,
			signal: mouseUpAbortController.signal
		});
	}
	function cancelLongPress() {
		longPressTimeout.clear();
		touchPositionRef.current = null;
	}
	function handleTouchStart(event) {
		if (disabled) {
			cancelLongPress();
			return;
		}
		allowMouseUpTriggerRef.current = false;
		if (event.touches.length !== 1) {
			cancelLongPress();
			return;
		}
		event.stopPropagation();
		const touch = event.touches[0];
		const touchPosition = {
			x: touch.clientX,
			y: touch.clientY
		};
		touchPositionRef.current = touchPosition;
		longPressTimeout.start(LONG_PRESS_DELAY, () => {
			handleLongPress(touchPosition.x, touchPosition.y, event.nativeEvent);
		});
	}
	function handleTouchMove(event) {
		if (event.touches.length !== 1) {
			cancelLongPress();
			return;
		}
		if (longPressTimeout.isStarted() && touchPositionRef.current) {
			const touch = event.touches[0];
			const moveThreshold = 10;
			const deltaX = Math.abs(touch.clientX - touchPositionRef.current.x);
			const deltaY = Math.abs(touch.clientY - touchPositionRef.current.y);
			if (deltaX > moveThreshold || deltaY > moveThreshold) cancelLongPress();
		}
	}
	React$1.useEffect(() => () => {
		mouseUpAbortControllerRef.current?.abort();
	}, []);
	React$1.useEffect(() => {
		function handleDocumentContextMenu(event) {
			if (disabled) return;
			const targetElement = getTarget(event);
			if (contains(triggerRef.current, targetElement) || contains(internalBackdropRef.current, targetElement) || contains(backdropRef.current, targetElement)) event.preventDefault();
		}
		const doc = ownerDocument(triggerRef.current);
		return addEventListener(doc, "contextmenu", handleDocumentContextMenu);
	}, [
		backdropRef,
		disabled,
		internalBackdropRef
	]);
	return useRenderElement("div", componentProps, {
		state: { open },
		ref: [triggerRef, forwardedRef],
		props: [{
			onContextMenu: handleContextMenu,
			onTouchStart: handleTouchStart,
			onTouchMove: handleTouchMove,
			onTouchEnd: cancelLongPress,
			onTouchCancel: cancelLongPress,
			style: { WebkitTouchCallout: "none" }
		}, elementProps],
		stateAttributesMapping: pressableTriggerOpenStateMapping
	});
});
ContextMenuTrigger.displayName = "ContextMenuTrigger";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/context-menu/positioner/ContextMenuPositioner.mjs
/**
* Positions the context menu popup against the pointer or a custom anchor.
* Renders a `<div>` element.
*
* Documentation: [Base UI Context Menu](https://base-ui.com/react/components/context-menu)
*/
const ContextMenuPositioner = MenuPositioner;
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/context-menu/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Arrow: () => MenuArrow,
	Backdrop: () => MenuBackdrop,
	CheckboxItem: () => MenuCheckboxItem,
	CheckboxItemIndicator: () => MenuCheckboxItemIndicator,
	Group: () => MenuGroup,
	GroupLabel: () => MenuGroupLabel,
	Item: () => MenuItem,
	LinkItem: () => MenuLinkItem,
	Popup: () => MenuPopup,
	Portal: () => MenuPortal,
	Positioner: () => ContextMenuPositioner,
	RadioGroup: () => MenuRadioGroup,
	RadioItem: () => MenuRadioItem,
	RadioItemIndicator: () => MenuRadioItemIndicator,
	Root: () => ContextMenuRoot,
	Separator: () => Separator,
	SubmenuRoot: () => MenuSubmenuRoot,
	SubmenuTrigger: () => MenuSubmenuTrigger,
	Trigger: () => ContextMenuTrigger
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/context-menu/trigger/ContextMenuTriggerDataAttributes.mjs
var ContextMenuTriggerDataAttributes_exports = /* @__PURE__ */ __exportAll({
	popupOpen: () => popupOpen,
	pressed: () => pressed
});
/**
* Present when the corresponding context menu is open.
*/
const popupOpen = popupOpen$1;
/**
* Present when the corresponding context menu is open.
*/
const pressed = pressed$1;
//#endregion
export { index_parts_exports as n, ContextMenuTriggerDataAttributes_exports as t };
