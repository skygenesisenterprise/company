"use client";
import { o as EMPTY_ARRAY } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { u as POPUP_COLLISION_AVOIDANCE } from "./FloatingPortal-d8c52g07ivt3o0jk.js";
import { r as useAnchorPositioning, t as usePositioner } from "./usePositioner-en8f5abwv9w07ujw.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/popupPositioner.mjs
/**
* The state every popup Positioner shares.
*/
/**
* Runs what every popup Positioner does: it positions the popup against its anchor, registers the
* positioner element, and renders it with the shared state.
* The part adds what is specific to its popup, such as a backdrop or a scroll lock.
*/
function usePopupPositioner(store, componentProps, options) {
	const { render, className, style, anchor, positionMethod, side, align, sideOffset, alignOffset, collisionBoundary, collisionPadding, arrowPadding, sticky, disableAnchorTracking, collisionAvoidance, ...elementProps } = componentProps;
	const { forwardedRef, keepMounted, positioning: positioningOverrides } = options;
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const transitionStatus = store.useState("transitionStatus");
	const instantType = store.useState("instantType");
	const adaptiveOrigin = store.useState("adaptiveOrigin");
	const positioning = useAnchorPositioning({
		anchor,
		interactionStore: store,
		positionMethod,
		mounted,
		side,
		sideOffset,
		align,
		alignOffset,
		arrowPadding,
		collisionBoundary,
		collisionPadding,
		sticky,
		disableAnchorTracking,
		keepMounted,
		collisionAvoidance: collisionAvoidance ?? POPUP_COLLISION_AVOIDANCE,
		adaptiveOrigin,
		...positioningOverrides
	});
	const partState = options.state;
	const partStateValues = partState ? Object.values(partState) : EMPTY_ARRAY;
	const state = React$1.useMemo(() => ({
		open,
		side: positioning.side,
		align: positioning.align,
		anchorHidden: positioning.anchorHidden,
		instant: instantType,
		...partState
	}), [
		open,
		positioning.side,
		positioning.align,
		positioning.anchorHidden,
		instantType,
		...partStateValues
	]);
	return {
		element: usePositioner(componentProps, state, {
			styles: positioning.positionerStyles,
			transitionStatus,
			props: elementProps,
			refs: [forwardedRef, store.useStateSetter("positionerElement")],
			hidden: !mounted,
			inert: options.inert ?? !open
		}),
		positioning,
		open,
		mounted
	};
}
//#endregion
export { usePopupPositioner as t };
