"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect, t as SafeReact } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { b as getComputedStyle } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { H as getTarget, P as webkit, V as contains } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { t as getFiniteAnimations } from "./getFiniteAnimations-k3pttciilodz3tar.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { n as useDirection } from "./DirectionContext-ebufc3h9ifptizhq.js";
import { t as clamp } from "./clamp-gylb47i67fy86qr1.js";
import { n as normalizeScrollOffset } from "./scrollEdges-mu33th05extl4rh3.js";
import { n as styleDisableScrollbar, t as SCROLL_AREA_CONTENT_CLASS_NAME } from "./styles-g17rkf01ycb5g2ta.js";
import { n as useCSPContext } from "./CSPContext-bs5zbymzfrqfdwke.js";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootContext.mjs
const ScrollAreaRootContext = /*#__PURE__*/ React$1.createContext(void 0);
ScrollAreaRootContext.displayName = "ScrollAreaRootContext";
function useScrollAreaRootContext() {
	const context = React$1.useContext(ScrollAreaRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(53, "ScrollAreaRootContext is missing. ScrollArea parts must be placed within <ScrollArea.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/utils/getOffset.mjs
function getOffset(element, prop, axis) {
	if (!element) return 0;
	const styles = getComputedStyle(element);
	const key = `${prop}${axis === "x" ? "Inline" : "Block"}`;
	const start = parseFloat(styles[`${key}Start`]);
	if (axis === "x" && prop === "margin") return start * 2;
	return start + parseFloat(styles[`${key}End`]);
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootDataAttributes.mjs
var ScrollAreaRootDataAttributes_exports = /* @__PURE__ */ __exportAll({
	hasOverflowX: () => hasOverflowX$1,
	hasOverflowY: () => hasOverflowY$1,
	overflowXEnd: () => overflowXEnd$1,
	overflowXStart: () => overflowXStart$1,
	overflowYEnd: () => overflowYEnd$1,
	overflowYStart: () => overflowYStart$1,
	scrolling: () => scrolling$1
});
/**
* Present when the user scrolls inside the scroll area.
*/
const scrolling$1 = "data-scrolling";
/**
* Present when the scroll area content is wider than the viewport.
*/
const hasOverflowX$1 = "data-has-overflow-x";
/**
* Present when the scroll area content is taller than the viewport.
*/
const hasOverflowY$1 = "data-has-overflow-y";
/**
* Present when there is overflow on the horizontal start side.
*/
const overflowXStart$1 = "data-overflow-x-start";
/**
* Present when there is overflow on the horizontal end side.
*/
const overflowXEnd$1 = "data-overflow-x-end";
/**
* Present when there is overflow on the vertical start side.
*/
const overflowYStart$1 = "data-overflow-y-start";
/**
* Present when there is overflow on the vertical end side.
*/
const overflowYEnd$1 = "data-overflow-y-end";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/root/stateAttributes.mjs
const attr = (name) => (value) => value ? { [name]: "" } : null;
const scrollAreaStateAttributesMapping = {
	hasOverflowX: attr(hasOverflowX$1),
	hasOverflowY: attr(hasOverflowY$1),
	overflowXStart: attr(overflowXStart$1),
	overflowXEnd: attr(overflowXEnd$1),
	overflowYStart: attr(overflowYStart$1),
	overflowYEnd: attr(overflowYEnd$1),
	cornerHidden: () => null
};
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootCssVars.mjs
var ScrollAreaRootCssVars_exports = /* @__PURE__ */ __exportAll({
	scrollAreaCornerHeight: () => scrollAreaCornerHeight,
	scrollAreaCornerWidth: () => scrollAreaCornerWidth
});
/**
* The scroll area's corner height.
* @type {number}
*/
const scrollAreaCornerHeight = "--scroll-area-corner-height";
/**
* The scroll area's corner width.
* @type {number}
*/
const scrollAreaCornerWidth = "--scroll-area-corner-width";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarDataAttributes.mjs
var ScrollAreaScrollbarDataAttributes_exports = /* @__PURE__ */ __exportAll({
	hasOverflowX: () => hasOverflowX,
	hasOverflowY: () => hasOverflowY,
	hovering: () => hovering,
	orientation: () => orientation,
	overflowXEnd: () => overflowXEnd,
	overflowXStart: () => overflowXStart,
	overflowYEnd: () => overflowYEnd,
	overflowYStart: () => overflowYStart,
	scrolling: () => scrolling
});
/**
* Indicates the orientation of the scrollbar.
* @type {'horizontal' | 'vertical'}
*/
const orientation = "data-orientation";
/**
* Present when the pointer is over the scroll area.
*/
const hovering = "data-hovering";
/**
* Present when the user scrolls inside the scroll area.
*/
const scrolling = "data-scrolling";
/**
* Present when the scroll area content is wider than the viewport.
*/
const hasOverflowX = "data-has-overflow-x";
/**
* Present when the scroll area content is taller than the viewport.
*/
const hasOverflowY = "data-has-overflow-y";
/**
* Present when there is overflow on the horizontal start side.
*/
const overflowXStart = "data-overflow-x-start";
/**
* Present when there is overflow on the horizontal end side.
*/
const overflowXEnd = "data-overflow-x-end";
/**
* Present when there is overflow on the vertical start side.
*/
const overflowYStart = "data-overflow-y-start";
/**
* Present when there is overflow on the vertical end side.
*/
const overflowYEnd = "data-overflow-y-end";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRoot.mjs
const DEFAULT_COORDS = {
	x: 0,
	y: 0
};
const DEFAULT_SIZE = {
	width: 0,
	height: 0
};
const DEFAULT_OVERFLOW_EDGES = {
	xStart: false,
	xEnd: false,
	yStart: false,
	yEnd: false
};
const DEFAULT_HIDDEN_STATE = {
	x: true,
	y: true,
	corner: true
};
/**
* Groups all parts of the scroll area.
* Renders a `<div>` element.
*
* Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
*/
const ScrollAreaRoot = /*#__PURE__*/ React$1.forwardRef(function ScrollAreaRoot(componentProps, forwardedRef) {
	const { render, className, overflowEdgeThreshold: overflowEdgeThresholdProp, style, ...elementProps } = componentProps;
	const { xStart, xEnd, yStart, yEnd } = normalizeOverflowEdgeThreshold(overflowEdgeThresholdProp);
	const rootId = useBaseUiId();
	const scrollYTimeout = useTimeout();
	const scrollXTimeout = useTimeout();
	const { nonce, disableStyleElements } = useCSPContext();
	const [hovering, setHovering] = React$1.useState(false);
	const [scrollingX, setScrollingX] = React$1.useState(false);
	const [scrollingY, setScrollingY] = React$1.useState(false);
	const [touchModality, setTouchModality] = React$1.useState(false);
	const [hasMeasuredScrollbar, setHasMeasuredScrollbar] = React$1.useState(false);
	const [cornerSize, setCornerSize] = React$1.useState(DEFAULT_SIZE);
	const [thumbSize, setThumbSize] = React$1.useState(DEFAULT_SIZE);
	const [overflowEdges, setOverflowEdges] = React$1.useState(DEFAULT_OVERFLOW_EDGES);
	const [hiddenState, setHiddenState] = React$1.useState(DEFAULT_HIDDEN_STATE);
	const rootRef = React$1.useRef(null);
	const viewportRef = React$1.useRef(null);
	const scrollbarYRef = React$1.useRef(null);
	const scrollbarXRef = React$1.useRef(null);
	const thumbYRef = React$1.useRef(null);
	const thumbXRef = React$1.useRef(null);
	const cornerRef = React$1.useRef(null);
	const activePointerIdRef = React$1.useRef(null);
	const draggingVerticalRef = React$1.useRef(true);
	const startPointerRef = React$1.useRef(0);
	const startScrollRef = React$1.useRef(0);
	const scrollPositionRef = React$1.useRef(DEFAULT_COORDS);
	const savedSnapTypeRef = React$1.useRef(null);
	function startScrolling(vertical) {
		const setScrolling = vertical ? setScrollingY : setScrollingX;
		const timeout = vertical ? scrollYTimeout : scrollXTimeout;
		setScrolling(true);
		timeout.start(500, () => {
			setScrolling(false);
		});
	}
	function getDraggedThumb() {
		return (draggingVerticalRef.current ? thumbYRef : thumbXRef).current;
	}
	const handleScroll = useStableCallback((viewportEl) => {
		const { x, y } = scrollPositionRef.current;
		const { scrollLeft, scrollTop } = viewportEl;
		scrollPositionRef.current = {
			x: scrollLeft,
			y: scrollTop
		};
		if (scrollTop !== y) startScrolling(true);
		if (scrollLeft !== x) startScrolling(false);
	});
	const disableViewportSnap = useStableCallback(() => {
		const viewportEl = viewportRef.current;
		if (viewportEl && savedSnapTypeRef.current === null) {
			savedSnapTypeRef.current = viewportEl.style.scrollSnapType;
			viewportEl.style.scrollSnapType = "none";
		}
	});
	const handlePointerDown = useStableCallback((event) => {
		if (event.button !== 0) return;
		if (activePointerIdRef.current !== null && getDraggedThumb()?.hasPointerCapture(activePointerIdRef.current)) return;
		const vertical = event.currentTarget.getAttribute(orientation) === "vertical";
		activePointerIdRef.current = event.pointerId;
		draggingVerticalRef.current = vertical;
		startPointerRef.current = vertical ? event.clientY : event.clientX;
		const viewportEl = viewportRef.current;
		if (viewportEl) {
			startScrollRef.current = vertical ? viewportEl.scrollTop : viewportEl.scrollLeft;
			disableViewportSnap();
		}
		getDraggedThumb()?.setPointerCapture(event.pointerId);
	});
	const handlePointerUp = useStableCallback((event) => {
		if (event.pointerId !== activePointerIdRef.current) return;
		activePointerIdRef.current = null;
		(draggingVerticalRef.current ? setScrollingY : setScrollingX)(false);
		if (savedSnapTypeRef.current !== null) {
			if (viewportRef.current) viewportRef.current.style.scrollSnapType = savedSnapTypeRef.current;
			savedSnapTypeRef.current = null;
		}
		const thumb = getDraggedThumb();
		if (thumb?.hasPointerCapture(event.pointerId)) thumb.releasePointerCapture(event.pointerId);
	});
	const handlePointerMove = useStableCallback((event) => {
		if (event.pointerId !== activePointerIdRef.current) return;
		if (event.buttons % 2 === 0) {
			handlePointerUp(event);
			return;
		}
		const vertical = draggingVerticalRef.current;
		const viewportEl = viewportRef.current;
		const thumbEl = getDraggedThumb();
		const scrollbarEl = (vertical ? scrollbarYRef : scrollbarXRef).current;
		if (!viewportEl || !thumbEl || !scrollbarEl) return;
		const axis = vertical ? "y" : "x";
		const scrollbarOffset = getOffset(scrollbarEl, "padding", axis);
		const thumbOffset = getOffset(thumbEl, "margin", axis);
		const thumbSizePx = vertical ? thumbEl.offsetHeight : thumbEl.offsetWidth;
		const maxThumbOffset = (vertical ? scrollbarEl.offsetHeight : scrollbarEl.offsetWidth) - thumbSizePx - scrollbarOffset - thumbOffset;
		const delta = (vertical ? event.clientY : event.clientX) - startPointerRef.current;
		const scrollRatio = maxThumbOffset <= 0 ? 0 : delta / maxThumbOffset;
		const scrollableSize = vertical ? viewportEl.scrollHeight : viewportEl.scrollWidth;
		const viewportSize = vertical ? viewportEl.clientHeight : viewportEl.clientWidth;
		const nextScroll = startScrollRef.current + scrollRatio * (scrollableSize - viewportSize);
		if (vertical) viewportEl.scrollTop = nextScroll;
		else viewportEl.scrollLeft = nextScroll;
		event.preventDefault();
		startScrolling(vertical);
	});
	function handleTouchModalityChange(event) {
		setTouchModality(event.pointerType === "touch");
	}
	function handlePointerEnterOrMove(event) {
		handleTouchModalityChange(event);
		if (event.pointerType !== "touch") {
			const isTargetRootChild = contains(rootRef.current, event.target);
			setHovering(isTargetRootChild);
		}
	}
	const state = React$1.useMemo(() => ({
		scrolling: scrollingX || scrollingY,
		hasOverflowX: !hiddenState.x,
		hasOverflowY: !hiddenState.y,
		overflowXStart: overflowEdges.xStart,
		overflowXEnd: overflowEdges.xEnd,
		overflowYStart: overflowEdges.yStart,
		overflowYEnd: overflowEdges.yEnd,
		cornerHidden: hiddenState.corner
	}), [
		scrollingX,
		scrollingY,
		hiddenState.x,
		hiddenState.y,
		hiddenState.corner,
		overflowEdges
	]);
	const props = {
		role: "presentation",
		onPointerEnter: handlePointerEnterOrMove,
		onPointerMove: handlePointerEnterOrMove,
		onPointerDown: handleTouchModalityChange,
		onPointerLeave() {
			setHovering(false);
		},
		style: {
			position: "relative",
			[scrollAreaCornerHeight]: `${cornerSize.height}px`,
			[scrollAreaCornerWidth]: `${cornerSize.width}px`
		}
	};
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [forwardedRef, rootRef],
		props: [props, elementProps],
		stateAttributesMapping: scrollAreaStateAttributesMapping
	});
	const contextValue = React$1.useMemo(() => ({
		handlePointerDown,
		handlePointerMove,
		handlePointerUp,
		handleScroll,
		disableViewportSnap,
		cornerSize,
		setCornerSize,
		thumbSize,
		setThumbSize,
		hasMeasuredScrollbar,
		setHasMeasuredScrollbar,
		touchModality,
		cornerRef,
		scrollingX,
		scrollingY,
		hovering,
		setHovering,
		viewportRef,
		scrollbarYRef,
		scrollbarXRef,
		thumbYRef,
		thumbXRef,
		rootId,
		hiddenState,
		setHiddenState,
		setOverflowEdges,
		viewportState: state,
		overflowEdgeThreshold: {
			xStart,
			xEnd,
			yStart,
			yEnd
		}
	}), [
		handlePointerDown,
		handlePointerMove,
		handlePointerUp,
		handleScroll,
		disableViewportSnap,
		cornerSize,
		thumbSize,
		hasMeasuredScrollbar,
		touchModality,
		scrollingX,
		scrollingY,
		hovering,
		rootId,
		hiddenState,
		state,
		xStart,
		xEnd,
		yStart,
		yEnd
	]);
	return /*#__PURE__*/ jsxs(ScrollAreaRootContext.Provider, {
		value: contextValue,
		children: [!disableStyleElements && styleDisableScrollbar.getElement(nonce), element]
	});
});
ScrollAreaRoot.displayName = "ScrollAreaRoot";
function normalizeOverflowEdgeThreshold(threshold) {
	const thresholds = typeof threshold === "number" ? {
		xStart: threshold,
		xEnd: threshold,
		yStart: threshold,
		yEnd: threshold
	} : threshold;
	return {
		xStart: Math.max(0, thresholds?.xStart || 0),
		xEnd: Math.max(0, thresholds?.xEnd || 0),
		yStart: Math.max(0, thresholds?.yStart || 0),
		yEnd: Math.max(0, thresholds?.yEnd || 0)
	};
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportContext.mjs
/**
* Recomputes the scrollbar measurements from the viewport's current geometry.
*/
const ScrollAreaViewportContext = /*#__PURE__*/ React$1.createContext(void 0);
ScrollAreaViewportContext.displayName = "ScrollAreaViewportContext";
function useScrollAreaViewportContext() {
	const context = React$1.useContext(ScrollAreaViewportContext);
	if (context === void 0) throw new Error(formatErrorMessage(55, "ScrollAreaViewportContext missing. ScrollAreaViewport parts must be placed within <ScrollArea.Viewport>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportCssVars.mjs
var ScrollAreaViewportCssVars_exports = /* @__PURE__ */ __exportAll({
	scrollAreaOverflowXEnd: () => scrollAreaOverflowXEnd,
	scrollAreaOverflowXStart: () => scrollAreaOverflowXStart,
	scrollAreaOverflowYEnd: () => scrollAreaOverflowYEnd,
	scrollAreaOverflowYStart: () => scrollAreaOverflowYStart
});
/**
* The distance from the horizontal start edge in pixels.
* @type {number}
*/
const scrollAreaOverflowXStart = "--scroll-area-overflow-x-start";
/**
* The distance from the horizontal end edge in pixels.
* @type {number}
*/
const scrollAreaOverflowXEnd = "--scroll-area-overflow-x-end";
/**
* The distance from the vertical start edge in pixels.
* @type {number}
*/
const scrollAreaOverflowYStart = "--scroll-area-overflow-y-start";
/**
* The distance from the vertical end edge in pixels.
* @type {number}
*/
const scrollAreaOverflowYEnd = "--scroll-area-overflow-y-end";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarCssVars.mjs
var ScrollAreaScrollbarCssVars_exports = /* @__PURE__ */ __exportAll({
	scrollAreaThumbHeight: () => scrollAreaThumbHeight,
	scrollAreaThumbWidth: () => scrollAreaThumbWidth
});
/**
* The scroll area thumb's height.
* @type {number}
*/
const scrollAreaThumbHeight = "--scroll-area-thumb-height";
/**
* The scroll area thumb's width.
* @type {number}
*/
const scrollAreaThumbWidth = "--scroll-area-thumb-width";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewport.mjs
const OVERFLOW_EDGE_VARS = [
	scrollAreaOverflowXStart,
	scrollAreaOverflowXEnd,
	scrollAreaOverflowYStart,
	scrollAreaOverflowYEnd
];
const useStyleRegistrationEffect = SafeReact.useInsertionEffect ?? useIsoLayoutEffect;
let scrollAreaOverflowVarsRegistered = false;
/**
* Removes inheritance of the scroll area overflow CSS variables, which
* improves rendering performance in complex scroll areas with deep subtrees.
* Instead, each child must manually opt-in to using these properties by
* specifying `inherit`.
* See https://motion.dev/blog/web-animation-performance-tier-list
* under the "Improving CSS variable performance" section.
*/
function removeCSSVariableInheritance() {
	if (scrollAreaOverflowVarsRegistered || webkit) return;
	if (typeof CSS !== "undefined" && "registerProperty" in CSS) OVERFLOW_EDGE_VARS.forEach((name) => {
		try {
			CSS.registerProperty({
				name,
				syntax: "<length>",
				inherits: false,
				initialValue: "0px"
			});
		} catch {}
	});
	scrollAreaOverflowVarsRegistered = true;
}
/**
* The actual scrollable container of the scroll area.
* Renders a `<div>` element.
*
* Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
*/
const ScrollAreaViewport = /*#__PURE__*/ React$1.forwardRef(function ScrollAreaViewport(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { viewportRef, scrollbarYRef, scrollbarXRef, thumbYRef, thumbXRef, cornerRef, cornerSize, setCornerSize, setThumbSize, rootId, setHiddenState, hiddenState, setHasMeasuredScrollbar, handleScroll, touchModality, setHovering, setOverflowEdges, overflowEdgeThreshold, viewportState } = useScrollAreaRootContext();
	const direction = useDirection();
	const programmaticScrollRef = React$1.useRef(true);
	const lastMeasuredViewportMetricsRef = React$1.useRef([]);
	const scrollEndTimeout = useTimeout();
	const waitForAnimationsTimeout = useTimeout();
	const computeThumbPosition = useStableCallback(() => {
		const viewportEl = viewportRef.current;
		if (!viewportEl) return;
		if (lastMeasuredViewportMetricsRef.current.length === 0) {
			if (typeof viewportEl.checkVisibility === "function" && !viewportEl.checkVisibility()) return;
			setHasMeasuredScrollbar(true);
		}
		const metrics = getViewportMetrics(viewportEl);
		const [viewportHeight, contentHeight, viewportWidth, contentWidth] = metrics;
		lastMeasuredViewportMetricsRef.current = metrics;
		if (contentHeight === 0 || contentWidth === 0) return;
		const scrollbarYEl = scrollbarYRef.current;
		const scrollbarXEl = scrollbarXRef.current;
		const nextHiddenState = getHiddenState(viewportEl);
		let nextCornerWidth = 0;
		let nextCornerHeight = 0;
		if (!nextHiddenState.corner) {
			nextCornerWidth = scrollbarYEl?.offsetWidth || 0;
			nextCornerHeight = scrollbarXEl?.offsetHeight || 0;
		}
		const cornerNotYetSized = cornerSize.width === 0 && cornerSize.height === 0;
		const { scrollTop, scrollLeft } = viewportEl;
		const [thumbHeight, scrollTopFromStart, scrollTopFromEnd] = computeAxis(scrollTop, viewportHeight, contentHeight, scrollbarYEl, thumbYRef.current, true, false, nextHiddenState.y, cornerNotYetSized ? nextCornerHeight : 0);
		const [thumbWidth, scrollLeftFromStart, scrollLeftFromEnd] = computeAxis(scrollLeft, viewportWidth, contentWidth, scrollbarXEl, thumbXRef.current, false, direction === "rtl", nextHiddenState.x, cornerNotYetSized ? nextCornerWidth : 0);
		setThumbSize((prevSize) => pickState(prevSize, {
			width: thumbWidth,
			height: thumbHeight
		}));
		const overflowMetricsPx = [
			scrollLeftFromStart,
			scrollLeftFromEnd,
			scrollTopFromStart,
			scrollTopFromEnd
		];
		OVERFLOW_EDGE_VARS.forEach((cssVar, index) => {
			viewportEl.style.setProperty(cssVar, `${overflowMetricsPx[index]}px`);
		});
		if (cornerRef.current) setCornerSize((prevSize) => pickState(prevSize, {
			width: nextCornerWidth,
			height: nextCornerHeight
		}));
		setHiddenState((prevState) => pickState(prevState, nextHiddenState));
		setOverflowEdges((prev) => pickState(prev, {
			xStart: !nextHiddenState.x && scrollLeftFromStart > overflowEdgeThreshold.xStart,
			xEnd: !nextHiddenState.x && scrollLeftFromEnd > overflowEdgeThreshold.xEnd,
			yStart: !nextHiddenState.y && scrollTopFromStart > overflowEdgeThreshold.yStart,
			yEnd: !nextHiddenState.y && scrollTopFromEnd > overflowEdgeThreshold.yEnd
		}));
	});
	useStyleRegistrationEffect(removeCSSVariableInheritance, []);
	useIsoLayoutEffect(() => {
		queueMicrotask(computeThumbPosition);
	}, [
		computeThumbPosition,
		hiddenState,
		direction,
		overflowEdgeThreshold.xStart,
		overflowEdgeThreshold.xEnd,
		overflowEdgeThreshold.yStart,
		overflowEdgeThreshold.yEnd
	]);
	useIsoLayoutEffect(() => {
		if (viewportRef.current?.matches(":hover")) setHovering(true);
	}, [viewportRef, setHovering]);
	useIsoLayoutEffect(() => {
		const viewport = viewportRef.current;
		if (typeof ResizeObserver === "undefined" || !viewport) return;
		let hasInitialized = false;
		const resizeObserver = new ResizeObserver(() => {
			if (hasInitialized || getViewportMetrics(viewport).join() !== lastMeasuredViewportMetricsRef.current.join()) computeThumbPosition();
			hasInitialized = true;
		});
		resizeObserver.observe(viewport);
		waitForAnimationsTimeout.start(0, () => {
			if (typeof viewport.getAnimations !== "function") return;
			const animations = getFiniteAnimations(viewport, { subtree: true });
			if (animations.length === 0) return;
			Promise.allSettled(animations.map((animation) => animation.finished.then(NOOP))).then(computeThumbPosition).catch(() => {});
		});
		return () => {
			resizeObserver.disconnect();
			waitForAnimationsTimeout.clear();
		};
	}, [
		computeThumbPosition,
		viewportRef,
		waitForAnimationsTimeout
	]);
	function handleUserInteraction() {
		programmaticScrollRef.current = false;
	}
	const props = {
		...rootId && { "data-id": `${rootId}-viewport` },
		tabIndex: hiddenState.x && hiddenState.y ? -1 : 0,
		className: styleDisableScrollbar.className,
		style: { overflow: "scroll" },
		onScroll() {
			if (!viewportRef.current) return;
			computeThumbPosition();
			if (touchModality || !programmaticScrollRef.current) handleScroll(viewportRef.current);
			scrollEndTimeout.start(100, () => {
				programmaticScrollRef.current = true;
			});
		},
		onWheel: handleUserInteraction,
		onPointerMove: handleUserInteraction,
		onPointerEnter: handleUserInteraction,
		onKeyDown: handleUserInteraction
	};
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, viewportRef],
		state: viewportState,
		props: [props, elementProps],
		stateAttributesMapping: scrollAreaStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(ScrollAreaViewportContext.Provider, {
		value: computeThumbPosition,
		children: element
	});
});
ScrollAreaViewport.displayName = "ScrollAreaViewport";
function getHiddenState(viewport) {
	const y = viewport.clientHeight >= viewport.scrollHeight;
	const x = viewport.clientWidth >= viewport.scrollWidth;
	return {
		y,
		x,
		corner: y || x
	};
}
function getViewportMetrics(viewportEl) {
	return [
		viewportEl.clientHeight,
		viewportEl.scrollHeight,
		viewportEl.clientWidth,
		viewportEl.scrollWidth
	];
}
/**
* Returns `prev` when `next` is shallow-equal to it so setState bails out and
* scroll-frame updates don't rebuild the root context.
*/
function pickState(prev, next) {
	for (const key in next) if (prev[key] !== next[key]) return next;
	return prev;
}
/**
* Sizes and positions the thumb of one axis. Returns the thumb size followed by the scroll
* distances from the start and end edges, which are 0 while the axis is hidden.
*/
function computeAxis(scroll, viewportSize, contentSize, scrollbarEl, thumbEl, vertical, rtl, hidden, cornerOffset) {
	const axis = vertical ? "y" : "x";
	const trackSize = (vertical ? scrollbarEl?.offsetHeight : scrollbarEl?.offsetWidth) || 0;
	const ratio = viewportSize / contentSize;
	const maxScroll = Math.max(0, contentSize - viewportSize);
	const scrollFromStart = rtl ? -scroll : scroll;
	const fromStart = hidden ? 0 : normalizeScrollOffset(scrollFromStart, maxScroll);
	const fromEnd = hidden ? 0 : maxScroll - fromStart;
	const scrollbarOffset = getOffset(scrollbarEl, "padding", axis);
	const thumbOffset = getOffset(thumbEl, "margin", axis);
	const idealSize = (hidden ? 0 : viewportSize) - scrollbarOffset - thumbOffset;
	const maxSize = scrollbarEl ? Math.min(trackSize - cornerOffset, idealSize) : idealSize;
	const size = Math.max(16, maxSize * ratio);
	if (scrollbarEl && thumbEl) {
		const maxThumbOffset = trackSize - size - scrollbarOffset - thumbOffset;
		const clamped = clamp(scrollFromStart, 0, maxScroll);
		const overscroll = scrollFromStart - clamped;
		const shrunkSize = Math.max(16, size * contentSize / (contentSize + Math.abs(overscroll)));
		thumbEl.style.setProperty(vertical ? scrollAreaThumbHeight : scrollAreaThumbWidth, overscroll ? `${shrunkSize}px` : "");
		const offset = (maxScroll ? clamped / maxScroll * maxThumbOffset : 0) + (overscroll > 0 ? size - shrunkSize : 0);
		const translate = rtl ? -offset : offset;
		thumbEl.style.transform = vertical ? `translate3d(0,${translate}px,0)` : `translate3d(${translate}px,0,0)`;
	}
	return [
		size,
		fromStart,
		fromEnd
	];
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarContext.mjs
const ScrollAreaScrollbarContext = /*#__PURE__*/ React$1.createContext(void 0);
ScrollAreaScrollbarContext.displayName = "ScrollAreaScrollbarContext";
function useScrollAreaScrollbarContext() {
	const context = React$1.useContext(ScrollAreaScrollbarContext);
	if (context === void 0) throw new Error(formatErrorMessage(54, "ScrollAreaScrollbarContext is missing. ScrollAreaScrollbar parts must be placed within <ScrollArea.Scrollbar>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbar.mjs
/**
* A vertical or horizontal scrollbar for the scroll area.
* Renders a `<div>` element.
*
* Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
*/
const ScrollAreaScrollbar = /*#__PURE__*/ React$1.forwardRef(function ScrollAreaScrollbar(componentProps, forwardedRef) {
	const { render, className, orientation = "vertical", keepMounted = false, style, ...elementProps } = componentProps;
	const { hovering, scrollingX, scrollingY, hiddenState, scrollbarYRef, scrollbarXRef, viewportRef, thumbYRef, thumbXRef, handlePointerDown, handlePointerUp, handleScroll, disableViewportSnap, rootId, thumbSize, hasMeasuredScrollbar, viewportState } = useScrollAreaRootContext();
	const vertical = orientation === "vertical";
	const state = {
		...viewportState,
		hovering,
		scrolling: vertical ? scrollingY : scrollingX,
		orientation
	};
	const direction = useDirection();
	const hideTrackUntilMeasured = !hasMeasuredScrollbar && !keepMounted;
	const isHidden = vertical ? hiddenState.y : hiddenState.x;
	const shouldRender = keepMounted || !isHidden;
	React$1.useEffect(() => {
		if (!shouldRender) return;
		const viewportEl = viewportRef.current;
		const scrollbarEl = vertical ? scrollbarYRef.current : scrollbarXRef.current;
		if (!scrollbarEl) return;
		function handleWheel(event) {
			if (!viewportEl || event.ctrlKey) return;
			const horizontal = !vertical;
			const scrollProperty = horizontal ? "scrollLeft" : "scrollTop";
			const delta = horizontal ? event.deltaX : event.deltaY;
			if (delta === 0) return;
			const maxScroll = horizontal ? viewportEl.scrollWidth - viewportEl.clientWidth : viewportEl.scrollHeight - viewportEl.clientHeight;
			const minScroll = horizontal && direction === "rtl" ? -maxScroll : 0;
			const maxScrollValue = horizontal && direction === "rtl" ? 0 : maxScroll;
			const scrollValue = viewportEl[scrollProperty];
			if (scrollValue <= minScroll && delta < 0 || scrollValue >= maxScrollValue && delta > 0) return;
			event.preventDefault();
			viewportEl[scrollProperty] = Math.min(maxScrollValue, Math.max(minScroll, scrollValue + delta));
			handleScroll(viewportEl);
		}
		return addEventListener(scrollbarEl, "wheel", handleWheel, { passive: false });
	}, [
		direction,
		handleScroll,
		vertical,
		scrollbarXRef,
		scrollbarYRef,
		shouldRender,
		viewportRef
	]);
	const props = {
		...rootId && { "data-id": `${rootId}-scrollbar` },
		"aria-hidden": true,
		onPointerDown(event) {
			if (event.button !== 0) return;
			const target = getTarget(event.nativeEvent);
			const thumbEl = vertical ? thumbYRef.current : thumbXRef.current;
			if (thumbEl && contains(thumbEl, target)) return;
			const viewportEl = viewportRef.current;
			if (!viewportEl) return;
			const scrollbarEl = vertical ? scrollbarYRef.current : scrollbarXRef.current;
			if (!thumbEl || !scrollbarEl) return;
			const axis = vertical ? "y" : "x";
			const thumbOffset = getOffset(thumbEl, "margin", axis);
			const scrollbarOffset = getOffset(scrollbarEl, "padding", axis);
			const thumbSizePx = vertical ? thumbEl.offsetHeight : thumbEl.offsetWidth;
			const trackRect = scrollbarEl.getBoundingClientRect();
			const clickPosition = vertical ? event.clientY - trackRect.top - thumbSizePx / 2 - scrollbarOffset + thumbOffset / 2 : event.clientX - trackRect.left - thumbSizePx / 2 - scrollbarOffset + thumbOffset / 2;
			const scrollableSize = vertical ? viewportEl.scrollHeight : viewportEl.scrollWidth;
			const viewportSize = vertical ? viewportEl.clientHeight : viewportEl.clientWidth;
			const maxThumbOffset = (vertical ? scrollbarEl.offsetHeight : scrollbarEl.offsetWidth) - thumbSizePx - scrollbarOffset - thumbOffset;
			if (maxThumbOffset <= 0) return;
			const scrollRatio = clickPosition / maxThumbOffset;
			const maxScrollDistance = scrollableSize - viewportSize;
			disableViewportSnap();
			if (vertical) viewportEl.scrollTop = scrollRatio * maxScrollDistance;
			else if (direction === "rtl") viewportEl.scrollLeft = -(1 - scrollRatio) * maxScrollDistance;
			else viewportEl.scrollLeft = scrollRatio * maxScrollDistance;
			handleScroll(viewportEl);
			handlePointerDown(event);
		},
		onMouseDown(event) {
			event.preventDefault();
		},
		onPointerUp: handlePointerUp,
		onPointerCancel: handlePointerUp,
		style: {
			position: "absolute",
			touchAction: "none",
			WebkitUserSelect: "none",
			userSelect: "none",
			visibility: hideTrackUntilMeasured ? "hidden" : void 0,
			...vertical ? {
				top: 0,
				bottom: `var(${scrollAreaCornerHeight})`,
				insetInlineEnd: 0,
				[scrollAreaThumbHeight]: `${thumbSize.height}px`
			} : {
				insetInlineStart: 0,
				insetInlineEnd: `var(${scrollAreaCornerWidth})`,
				bottom: 0,
				[scrollAreaThumbWidth]: `${thumbSize.width}px`
			}
		}
	};
	const element = useRenderElement("div", componentProps, {
		ref: [forwardedRef, vertical ? scrollbarYRef : scrollbarXRef],
		state,
		props: [props, elementProps],
		stateAttributesMapping: scrollAreaStateAttributesMapping
	});
	if (!shouldRender) return null;
	return /*#__PURE__*/ jsx(ScrollAreaScrollbarContext.Provider, {
		value: orientation,
		children: element
	});
});
ScrollAreaScrollbar.displayName = "ScrollAreaScrollbar";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/content/ScrollAreaContent.mjs
/**
* A container for the content of the scroll area.
* Renders a `<div>` element.
*
* Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
*/
const ScrollAreaContent = /*#__PURE__*/ React$1.forwardRef(function ScrollAreaContent(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const computeThumbPosition = useScrollAreaViewportContext();
	const { hasMeasuredScrollbar, viewportState } = useScrollAreaRootContext();
	const contentWrapperRef = React$1.useRef(null);
	const computeOnInitialResizeRef = React$1.useRef(hasMeasuredScrollbar);
	useIsoLayoutEffect(() => {
		if (typeof ResizeObserver === "undefined") return;
		let hasInitialized = false;
		const resizeObserver = new ResizeObserver(() => {
			if (hasInitialized || computeOnInitialResizeRef.current) computeThumbPosition();
			hasInitialized = true;
		});
		if (contentWrapperRef.current) resizeObserver.observe(contentWrapperRef.current);
		return () => {
			resizeObserver.disconnect();
		};
	}, [computeThumbPosition]);
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, contentWrapperRef],
		state: viewportState,
		stateAttributesMapping: scrollAreaStateAttributesMapping,
		props: [{
			role: "presentation",
			className: SCROLL_AREA_CONTENT_CLASS_NAME,
			style: { minWidth: "fit-content" }
		}, elementProps]
	});
});
ScrollAreaContent.displayName = "ScrollAreaContent";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/scroll-area/thumb/ScrollAreaThumb.mjs
/**
* The draggable part of the scrollbar that indicates the current scroll position.
* Renders a `<div>` element.
*
* Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
*/
const ScrollAreaThumb = /*#__PURE__*/ React$1.forwardRef(function ScrollAreaThumb(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { thumbYRef, thumbXRef, handlePointerDown, handlePointerMove, handlePointerUp, scrollingX, scrollingY, hasMeasuredScrollbar } = useScrollAreaRootContext();
	const orientation = useScrollAreaScrollbarContext();
	const vertical = orientation === "vertical";
	return useRenderElement("div", componentProps, {
		ref: [forwardedRef, vertical ? thumbYRef : thumbXRef],
		state: {
			scrolling: vertical ? scrollingY : scrollingX,
			orientation
		},
		props: [{
			onPointerDown: handlePointerDown,
			onPointerMove: handlePointerMove,
			onPointerUp: handlePointerUp,
			onPointerCancel: handlePointerUp,
			style: {
				visibility: hasMeasuredScrollbar ? void 0 : "hidden",
				...vertical ? { height: "var(--scroll-area-thumb-height)" } : { width: "var(--scroll-area-thumb-width)" }
			}
		}, elementProps]
	});
});
ScrollAreaThumb.displayName = "ScrollAreaThumb";
//#endregion
export { ScrollAreaScrollbarCssVars_exports as a, ScrollAreaScrollbarDataAttributes_exports as c, useScrollAreaRootContext as d, ScrollAreaViewport as i, ScrollAreaRootCssVars_exports as l, ScrollAreaContent as n, ScrollAreaViewportCssVars_exports as o, ScrollAreaScrollbar as r, ScrollAreaRoot as s, ScrollAreaThumb as t, ScrollAreaRootDataAttributes_exports as u };
