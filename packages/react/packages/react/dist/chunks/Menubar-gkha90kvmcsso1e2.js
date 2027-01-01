"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { U as ownerDocument } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import "./reason-parts-obo7xu8zj57hocn5.js";
import { f as pressableTriggerOpenStateMapping, i as usePopupNodeId, o as usePopupTree, r as PopupTreeNode, t as PopupTree } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as useFocus } from "./useFocus-gr2ijprma03fh4k5.js";
import { t as CompositeRoot } from "./CompositeRoot-hxpuxg2qbj4dcayy.js";
import { t as useCompositeItem } from "./useCompositeItem-lyu5b2yrpb1w9lzz.js";
import { n as getMenuTreeEvents, t as MenubarContext } from "./MenubarContext-jizrv7vv1chy835y.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menubar/MenubarTrigger.mjs
function MenubarTrigger(props) {
	const { store, focusEnabled, state, refs, getProps } = props;
	const { compositeProps, compositeRef } = useCompositeItem();
	const focusProps = useFocus(store, { enabled: focusEnabled });
	const ignoreClickRef = React$1.useRef(false);
	const triggerProps = getProps({
		role: "menuitem",
		onMouseDown(event) {
			if (!state.open) {
				ignoreClickRef.current = true;
				ownerDocument(event.currentTarget).addEventListener("click", () => {
					ignoreClickRef.current = false;
				}, { once: true });
			}
		},
		onClick(event) {
			if (ignoreClickRef.current) {
				ignoreClickRef.current = false;
				event.preventBaseUIHandler();
			}
		}
	});
	return useRenderElement("button", props, {
		state,
		ref: [compositeRef, ...refs],
		props: [
			compositeProps,
			focusProps.reference,
			...triggerProps
		],
		stateAttributesMapping: pressableTriggerOpenStateMapping
	});
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menubar/MenubarDataAttributes.mjs
var MenubarDataAttributes_exports = /* @__PURE__ */ __exportAll({
	hasSubmenuOpen: () => hasSubmenuOpen,
	modal: () => modal,
	orientation: () => orientation
});
/**
* Present when the corresponding menubar is modal.
*/
const modal = "data-modal";
/**
* Determines the orientation of the menubar.
* @type {'horizontal' | 'vertical'}
*/
const orientation = "data-orientation";
/**
* Present when any submenu within the menubar is open.
*/
const hasSubmenuOpen = "data-has-submenu-open";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/menubar/Menubar.mjs
const menubarStateAttributesMapping = { hasSubmenuOpen(value) {
	return value ? { [hasSubmenuOpen]: "" } : null;
} };
/**
* The container for menus.
*
* Documentation: [Base UI Menubar](https://base-ui.com/react/components/menubar)
*/
const Menubar = /*#__PURE__*/ React$1.forwardRef(function Menubar(props, forwardedRef) {
	const { orientation = "horizontal", loopFocus = true, render, className, modal = true, disabled = false, id: idProp, style, ...elementProps } = props;
	const [contentElement, setContentElement] = React$1.useState(null);
	const [hasSubmenuOpen, setHasSubmenuOpen] = React$1.useState(false);
	const id = useBaseUiId(idProp);
	const state = {
		orientation,
		modal,
		hasSubmenuOpen
	};
	const allowMouseUpTriggerRef = React$1.useRef(false);
	const context = React$1.useMemo(() => ({
		Trigger: MenubarTrigger,
		parent: {
			type: "menubar",
			context: {
				contentElement,
				setContentElement,
				setHasSubmenuOpen,
				hasSubmenuOpen,
				modal,
				disabled,
				orientation,
				allowMouseUpTriggerRef,
				rootId: id
			}
		}
	}), [
		contentElement,
		hasSubmenuOpen,
		modal,
		disabled,
		orientation,
		id
	]);
	return /*#__PURE__*/ jsx(MenubarContext.Provider, {
		value: context,
		children: /*#__PURE__*/ jsx(PopupTree, { children: /*#__PURE__*/ jsx(MenubarContent, {
			setHasSubmenuOpen,
			children: /*#__PURE__*/ jsx(CompositeRoot, {
				render,
				className,
				style,
				state,
				stateAttributesMapping: menubarStateAttributesMapping,
				refs: [forwardedRef, setContentElement],
				props: [{
					role: "menubar",
					id,
					"aria-orientation": orientation
				}, elementProps],
				orientation,
				loopFocus,
				enableHomeAndEndKeys: true,
				highlightItemOnHover: hasSubmenuOpen
			})
		}) })
	});
});
Menubar.displayName = "Menubar";
function MenubarContent(props) {
	const { setHasSubmenuOpen } = props;
	const nodeId = usePopupNodeId();
	const menuEvents = getMenuTreeEvents(usePopupTree());
	React$1.useEffect(() => {
		function onSubmenuOpenChange(details) {
			if (!details.nodeId || details.parentNodeId !== nodeId) return;
			if (details.open) setHasSubmenuOpen(true);
			else if (details.reason !== "sibling-open" && details.reason !== "list-navigation") setHasSubmenuOpen(false);
		}
		menuEvents.on("nodeOpenChange", onSubmenuOpenChange);
		return () => {
			menuEvents.off("nodeOpenChange", onSubmenuOpenChange);
		};
	}, [
		menuEvents,
		nodeId,
		setHasSubmenuOpen
	]);
	return /*#__PURE__*/ jsx(PopupTreeNode, {
		id: nodeId,
		children: props.children
	});
}
//#endregion
export { MenubarDataAttributes_exports as n, Menubar as t };
