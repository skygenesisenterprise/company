"use client";
import { n as useRenderElement, s as EMPTY_OBJECT } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { s as DISABLED_TRANSITIONS_STYLE } from "./FloatingPortal-d8c52g07ivt3o0jk.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { T as isElement, _ as getSideAxis, a as size, f as getAlignment, g as getSide, h as getPaddingObject, i as shift, l as clamp, m as getAxisLength, n as limitShift, o as useFloating, p as getAlignmentAxis, r as offset, s as autoUpdate, t as flip, u as evaluate, w as getWindow } from "./vendor-floating-ui-n8obuyhi9bicf8z1.js";
import { u as popupStateMapping } from "./PopupTree-ent95ennb1dvdap5.js";
import { t as useValueAsRef } from "./useValueAsRef-eoxomfz6b9c4vo8o.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/positioning/useFloating.mjs
/**
* Provides data to position a floating element and context to add interactions.
* The caller supplies the root store, which owns the reference and floating elements.
* @see https://floating-ui.com/docs/useFloating
*/
function useBaseUIFloating(options) {
	const { rootStore: store } = options;
	const anchor = store.useState("anchor");
	const positionerElement = store.useState("positionerElement");
	const anchorElement = store.useState("anchorElement");
	const open = store.useState("open");
	const [positionerAnchor, setPositionerAnchor] = React$1.useState(null);
	const tree = store.useState("popupTree");
	const storeElements = React$1.useMemo(() => ({
		reference: anchor,
		floating: positionerElement
	}), [anchor, positionerElement]);
	const position = useFloating({
		...options,
		elements: {
			...storeElements,
			...positionerAnchor && { reference: positionerAnchor }
		}
	});
	const setPositionReference = React$1.useCallback((node) => {
		const computedPositionReference = isElement(node) ? {
			getBoundingClientRect: () => node.getBoundingClientRect(),
			getClientRects: () => node.getClientRects(),
			contextElement: node
		} : node;
		setPositionerAnchor(computedPositionReference);
		position.refs.setReference(computedPositionReference);
	}, [position.refs]);
	const refs = React$1.useMemo(() => ({
		...position.refs,
		setPositionReference
	}), [position.refs, setPositionReference]);
	const elements = React$1.useMemo(() => ({
		...position.elements,
		domReference: anchorElement
	}), [position.elements, anchorElement]);
	const context = React$1.useMemo(() => ({
		...position,
		open,
		refs,
		elements,
		rootStore: store
	}), [
		position,
		refs,
		elements,
		store,
		open
	]);
	useIsoLayoutEffect(() => {
		store.context.positioning = context;
		const node = tree?.getNode(store.select("popupNodeId"));
		if (node) node.context = context;
	});
	return React$1.useMemo(() => ({
		...position,
		context,
		refs,
		elements
	}), [
		position,
		refs,
		elements,
		context
	]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/positioning/arrow.mjs
/**
* Based on Floating UI's arrow middleware. The floating element is always the
* offset parent, and the padding is the same on both ends of the axis.
* @see https://floating-ui.com/docs/arrow
*/
const arrow = (arrowRef, padding) => ({
	name: "arrow",
	options: padding,
	async fn(state) {
		const { placement, rects, platform, elements, middlewareData } = state;
		const element = arrowRef.current;
		const axis = getAlignmentAxis(placement);
		const length = getAxisLength(axis);
		const arrowSize = (await (element && platform.getDimensions(element)))?.[length] ?? 0;
		const endDiff = rects.reference[length] + rects.reference[axis] - state[axis] - rects.floating[length];
		const startDiff = state[axis] - rects.reference[axis];
		const clientSize = elements.floating[axis === "y" ? "clientHeight" : "clientWidth"] || rects.floating[length];
		const centerToReference = endDiff / 2 - startDiff / 2;
		const half = clientSize / 2 - arrowSize / 2;
		const min = Math.min(element ? padding : 0, half - 1);
		const center = half + centerToReference;
		const offset = clamp(min, center, clientSize - arrowSize - min);
		const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset && rects.reference[length] / 2 - min - arrowSize / 2 < 0;
		const alignmentOffset = shouldAddOffset ? center - offset : 0;
		return {
			[axis]: state[axis] + alignmentOffset,
			data: {
				[axis]: offset,
				centerOffset: center - offset - alignmentOffset,
				...shouldAddOffset && { alignmentOffset }
			},
			reset: shouldAddOffset
		};
	}
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/positioning/hideMiddleware.mjs
const hide = {
	name: "hide",
	async fn(state) {
		const { width, height, x, y } = state.rects.reference;
		const anchorHidden = width === 0 && height === 0 && x === 0 && y === 0;
		const overflow = await state.platform.detectOverflow(state, { elementContext: "reference" });
		return { data: { referenceHidden: overflow.top - height >= 0 || overflow.right - width >= 0 || overflow.bottom - height >= 0 || overflow.left - width >= 0 || anchorHidden } };
	}
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/positioning/CommonPositionerCssVars.mjs
/**
* The available width between the trigger and the edge of the viewport.
* @type {number}
*/
const availableWidth = "--available-width";
/**
* The available height between the trigger and the edge of the viewport.
* @type {number}
*/
const availableHeight = "--available-height";
/**
* The anchor's width.
* @type {number}
*/
const anchorWidth = "--anchor-width";
/**
* The anchor's height.
* @type {number}
*/
const anchorHeight = "--anchor-height";
/**
* The coordinates that this element is anchored to. Used for animations and transitions.
* @type {string}
*/
const transformOrigin = "--transform-origin";
/**
* The width of the popup's positioner.
* It is important to set `width` to this value when using CSS to animate size changes.
* @type {number}
*/
const positionerWidth = "--positioner-width";
/**
* The height of the popup's positioner.
* It is important to set `height` to this value when using CSS to animate size changes.
* @type {number}
*/
const positionerHeight = "--positioner-height";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/useAnchorPositioning.mjs
const AVAILABLE_WIDTH_VAR = availableWidth;
const AVAILABLE_HEIGHT_VAR = availableHeight;
function getLogicalSide(sideParam, renderedSide, isRtl) {
	if ((sideParam === "inline-start" || sideParam === "inline-end") && (renderedSide === "right" || renderedSide === "left")) return renderedSide === "right" === isRtl ? "inline-start" : "inline-end";
	return renderedSide;
}
function getPhysicalSide(side, isRtl) {
	if (side === "inline-start") return isRtl ? "right" : "left";
	if (side === "inline-end") return isRtl ? "left" : "right";
	return side;
}
function getOffsetData(state, sideParam, isRtl) {
	const { rects, placement } = state;
	return {
		side: getLogicalSide(sideParam, getSide(placement), isRtl),
		align: getAlignment(placement) || "center",
		anchor: {
			width: rects.reference.width,
			height: rects.reference.height
		},
		positioner: {
			width: rects.floating.width,
			height: rects.floating.height
		}
	};
}
/**
* Provides standardized anchor positioning behavior for floating elements. Wraps Floating UI's
* `useFloating` hook.
*/
function useAnchorPositioning(params) {
	const { anchor, positionMethod = "absolute", side: sideParam = "bottom", sideOffset = 0, align = "center", alignOffset = 0, collisionBoundary = "clipping-ancestors", collisionPadding: collisionPaddingParam = 5, sticky = false, arrowPadding = 5, disableAnchorTracking = false, inline: inlineMiddleware, keepMounted, interactionStore, mounted, collisionAvoidance, shift: shift$1, adaptiveOrigin, lazyFlip } = params;
	const collisionAvoidanceSide = collisionAvoidance.side || "flip";
	const collisionAvoidanceAlign = collisionAvoidance.align || "flip";
	const collisionAvoidanceFallbackAxisSide = collisionAvoidance.fallbackAxisSide || "end";
	const shiftCrossAxis = shift$1?.crossAxis;
	const shiftRootBoundary = shift$1?.rootBoundary;
	const anchorDep = typeof anchor === "function" ? true : anchor;
	const latest = useValueAsRef({
		anchor,
		mounted,
		sideOffset,
		alignOffset
	});
	const isRtl = useDirection() === "rtl";
	const [mountPlacement, setMountPlacement] = React$1.useState(null);
	if (!mounted && mountPlacement !== null) setMountPlacement(null);
	const lockAlign = lazyFlip === "placement";
	const mountSide = mountPlacement ? getSide(mountPlacement) : null;
	const mountAlign = mountPlacement && lockAlign ? getAlignment(mountPlacement) || "center" : null;
	const side = mountSide || getPhysicalSide(sideParam, isRtl);
	const placementAlign = mountAlign || align;
	const placement = placementAlign === "center" ? side : `${side}-${placementAlign}`;
	const collisionPadding = getPaddingObject(0);
	const flipPadding = getPaddingObject(0);
	function setPadding(edge, opposite) {
		const padding = typeof collisionPaddingParam === "number" ? collisionPaddingParam : collisionPaddingParam[edge] || 0;
		collisionPadding[edge] = padding;
		flipPadding[edge] = padding + 1 + (sideParam === opposite ? 1 : 0);
	}
	setPadding("top", "bottom");
	setPadding("right", "left");
	setPadding("bottom", "top");
	setPadding("left", "right");
	const commonCollisionProps = {
		boundary: collisionBoundary === "clipping-ancestors" ? "clippingAncestors" : collisionBoundary,
		padding: collisionPadding
	};
	const arrowElementRef = React$1.useRef(null);
	const sideOffsetDep = typeof sideOffset !== "function" ? sideOffset : 0;
	const alignOffsetDep = typeof alignOffset !== "function" ? alignOffset : 0;
	const middleware = [];
	if (inlineMiddleware) middleware.push(inlineMiddleware);
	middleware.push(offset((state) => {
		let { sideOffset: mainAxis, alignOffset: crossAxis } = latest.current;
		if (typeof mainAxis === "function" || typeof crossAxis === "function") {
			const data = getOffsetData(state, sideParam, isRtl);
			mainAxis = evaluate(mainAxis, data);
			crossAxis = evaluate(crossAxis, data);
		}
		return {
			mainAxis,
			crossAxis,
			alignmentAxis: crossAxis
		};
	}, [
		sideOffsetDep,
		alignOffsetDep,
		isRtl,
		sideParam
	]));
	const shiftDisabled = collisionAvoidanceAlign === "none" && collisionAvoidanceSide !== "shift";
	const crossAxisShiftEnabled = !shiftDisabled && (sticky || shiftCrossAxis || collisionAvoidanceSide === "shift");
	const flipOptions = {
		...commonCollisionProps,
		padding: flipPadding,
		mainAxis: !shiftCrossAxis && collisionAvoidanceSide === "flip",
		crossAxis: collisionAvoidanceAlign === "flip" ? "alignment" : false,
		fallbackAxisSideDirection: collisionAvoidanceFallbackAxisSide
	};
	const flipMiddleware = collisionAvoidanceSide === "none" ? null : flip(({ middlewareData }) => middlewareData.size ? {
		...flipOptions,
		padding: collisionPadding
	} : flipOptions, [flipOptions]);
	const shiftMiddleware = shiftDisabled ? null : shift({
		...commonCollisionProps,
		rootBoundary: shiftRootBoundary,
		mainAxis: collisionAvoidanceAlign !== "none",
		crossAxis: crossAxisShiftEnabled,
		limiter: sticky || shiftCrossAxis ? void 0 : limitShift((limitData) => {
			if (!arrowElementRef.current) return {};
			const { width, height } = arrowElementRef.current.getBoundingClientRect();
			const sideAxis = getSideAxis(limitData.placement);
			const arrowSize = sideAxis === "y" ? width : height;
			const offsetAmount = sideAxis === "y" ? collisionPadding.left + collisionPadding.right : collisionPadding.top + collisionPadding.bottom;
			return { offset: arrowSize / 2 + offsetAmount / 2 };
		})
	}, [
		commonCollisionProps,
		sticky,
		shiftCrossAxis,
		shiftRootBoundary,
		collisionPadding,
		collisionAvoidanceAlign
	]);
	if (collisionAvoidanceSide === "shift" || collisionAvoidanceAlign === "shift" || placementAlign === "center") middleware.push(shiftMiddleware, flipMiddleware);
	else middleware.push(flipMiddleware, shiftMiddleware);
	middleware.push(size({
		...commonCollisionProps,
		apply({ elements: { floating }, availableWidth, availableHeight, rects }) {
			if (!latest.current.mounted) return;
			const floatingStyle = floating.style;
			floatingStyle.setProperty(AVAILABLE_WIDTH_VAR, `${availableWidth}px`);
			floatingStyle.setProperty(AVAILABLE_HEIGHT_VAR, `${availableHeight}px`);
			const dpr = getWindow(floating).devicePixelRatio || 1;
			const { x, y, width, height } = rects.reference;
			const anchorWidth$1 = (Math.round((x + width) * dpr) - Math.round(x * dpr)) / dpr;
			const anchorHeight$1 = (Math.round((y + height) * dpr) - Math.round(y * dpr)) / dpr;
			floatingStyle.setProperty(anchorWidth, `${anchorWidth$1}px`);
			floatingStyle.setProperty(anchorHeight, `${anchorHeight$1}px`);
		}
	}), arrow(arrowElementRef, arrowPadding), {
		name: "transformOrigin",
		fn(state) {
			const { elements: { floating }, middlewareData, placement: renderedPlacement, platform, rects, y } = state;
			const renderedSide = getSide(renderedPlacement);
			const renderedAlign = getAlignment(renderedPlacement);
			const crossAxis = getAlignmentAxis(renderedPlacement);
			const isVertical = crossAxis === "x";
			const arrowEl = arrowElementRef.current;
			const sideOffsetValue = typeof sideOffset === "function" ? sideOffset(getOffsetData(state, sideParam, isRtl)) : sideOffset;
			let crossOrigin;
			if (!arrowEl && renderedAlign && Math.abs(middlewareData.shift?.[crossAxis] || 0) <= 1) crossOrigin = renderedAlign === "start" === (isVertical && platform.isRTL?.(floating) === true) ? "100%" : "0%";
			else crossOrigin = `${(middlewareData.arrow?.[crossAxis] || 0) + (arrowEl?.[isVertical ? "clientWidth" : "clientHeight"] || 0) / 2}px`;
			let sideOrigin = renderedSide === "top" || renderedSide === "left" ? `calc(100% + ${sideOffsetValue}px)` : `${-sideOffsetValue}px`;
			if (crossAxisShiftEnabled && isVertical && Math.abs(middlewareData.shift?.y || 0) > sideOffsetValue) sideOrigin = `${rects.reference.y + rects.reference.height / 2 - y}px`;
			floating.style.setProperty(transformOrigin, isVertical ? `${crossOrigin} ${sideOrigin}` : `${sideOrigin} ${crossOrigin}`);
			return {};
		}
	}, hide, adaptiveOrigin);
	useIsoLayoutEffect(() => {
		if (!mounted) interactionStore.clearPositioning();
	}, [mounted, interactionStore]);
	const autoUpdateOptions = React$1.useMemo(() => ({
		ancestorScroll: !disableAnchorTracking,
		elementResize: !disableAnchorTracking && typeof ResizeObserver !== "undefined",
		layoutShift: !disableAnchorTracking && typeof IntersectionObserver !== "undefined"
	}), [disableAnchorTracking]);
	const { refs, elements, x, y, middlewareData, update, placement: renderedPlacement, context, isPositioned, floatingStyles: originalFloatingStyles } = useBaseUIFloating({
		rootStore: interactionStore,
		open: keepMounted ? mounted : void 0,
		placement,
		middleware,
		strategy: positionMethod,
		whileElementsMounted: keepMounted ? void 0 : (...args) => autoUpdate(...args, autoUpdateOptions)
	});
	const refresh = useStableCallback(update);
	const arrowRef = useStableCallback((element) => {
		arrowElementRef.current = element;
		if (isPositioned) queueMicrotask(refresh);
	});
	const adaptiveStyles = middlewareData.adaptiveOrigin;
	const resolvedPosition = isPositioned ? positionMethod : "fixed";
	const floatingStyles = React$1.useMemo(() => {
		let base;
		if (!isPositioned) base = {
			position: resolvedPosition,
			top: 0,
			left: 0
		};
		else if (adaptiveOrigin) base = {
			position: resolvedPosition,
			...adaptiveStyles ?? {
				left: x,
				top: y
			}
		};
		else base = {
			...originalFloatingStyles,
			position: resolvedPosition
		};
		base[AVAILABLE_WIDTH_VAR] = "100vw";
		base[AVAILABLE_HEIGHT_VAR] = "100vh";
		if (!isPositioned) base.opacity = 0;
		return base;
	}, [
		adaptiveOrigin,
		resolvedPosition,
		adaptiveStyles,
		x,
		y,
		originalFloatingStyles,
		isPositioned
	]);
	const registeredPositionReferenceRef = React$1.useRef(null);
	useIsoLayoutEffect(() => {
		if (!mounted) return;
		const anchorValue = latest.current.anchor;
		const resolvedAnchor = typeof anchorValue === "function" ? anchorValue() : anchorValue;
		const finalAnchor = (isRef(resolvedAnchor) ? resolvedAnchor.current : resolvedAnchor) || null;
		if (finalAnchor !== registeredPositionReferenceRef.current) {
			refs.setPositionReference(finalAnchor);
			registeredPositionReferenceRef.current = finalAnchor;
		}
	}, [
		mounted,
		refs,
		anchorDep,
		latest
	]);
	React$1.useEffect(() => {
		if (!mounted) return;
		const anchorValue = latest.current.anchor;
		if (typeof anchorValue === "function") return;
		if (isRef(anchorValue) && anchorValue.current !== registeredPositionReferenceRef.current) {
			refs.setPositionReference(anchorValue.current);
			registeredPositionReferenceRef.current = anchorValue.current;
		}
	}, [
		mounted,
		refs,
		anchorDep,
		latest
	]);
	React$1.useEffect(() => {
		if (keepMounted && mounted && elements.reference && elements.floating) return autoUpdate(elements.reference, elements.floating, update, autoUpdateOptions);
	}, [
		keepMounted,
		mounted,
		elements,
		update,
		autoUpdateOptions
	]);
	const renderedSide = getSide(renderedPlacement);
	const logicalRenderedSide = getLogicalSide(sideParam, renderedSide, isRtl);
	const renderedAlign = getAlignment(renderedPlacement) || "center";
	const anchorHidden = Boolean(middlewareData.hide?.referenceHidden);
	useIsoLayoutEffect(() => {
		if (lazyFlip && mounted && isPositioned && (renderedSide !== side || lockAlign && renderedAlign !== placementAlign)) setMountPlacement(renderedPlacement);
	}, [
		lazyFlip,
		lockAlign,
		mounted,
		isPositioned,
		renderedPlacement,
		renderedSide,
		renderedAlign,
		side,
		placementAlign
	]);
	const arrowStyles = React$1.useMemo(() => ({
		position: "absolute",
		top: middlewareData.arrow?.y,
		left: middlewareData.arrow?.x
	}), [middlewareData.arrow]);
	const arrowUncentered = middlewareData.arrow?.centerOffset !== 0;
	return React$1.useMemo(() => ({
		positionerStyles: floatingStyles,
		arrowStyles,
		arrowRef,
		arrowUncentered,
		side: logicalRenderedSide,
		align: renderedAlign,
		physicalSide: renderedSide,
		anchorHidden,
		refs,
		context,
		isPositioned,
		update
	}), [
		floatingStyles,
		arrowStyles,
		arrowRef,
		arrowUncentered,
		logicalRenderedSide,
		renderedAlign,
		renderedSide,
		anchorHidden,
		refs,
		context,
		isPositioned,
		update
	]);
}
function isRef(param) {
	return param != null && "current" in param;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function getDisabledMountTransitionStyles(transitionStatus) {
	return transitionStatus === "starting" ? DISABLED_TRANSITIONS_STYLE : EMPTY_OBJECT;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/positioning/usePositioner.mjs
/**
* Renders the shared outer Positioner element used by popup components.
* Applies the common role, hidden state, transition styles, state attributes, and optional inert styling.
*/
function usePositioner(componentProps, state, { styles, transitionStatus, props, refs, hidden, inert = false }) {
	const style = { ...styles };
	if (inert) style.pointerEvents = "none";
	return useRenderElement("div", componentProps, {
		state,
		ref: refs,
		props: [
			{
				role: "presentation",
				hidden,
				style
			},
			getDisabledMountTransitionStyles(transitionStatus),
			props
		],
		stateAttributesMapping: popupStateMapping
	});
}
//#endregion
export { availableWidth as a, availableHeight as i, getDisabledMountTransitionStyles as n, positionerHeight as o, useAnchorPositioning as r, positionerWidth as s, usePositioner as t };
