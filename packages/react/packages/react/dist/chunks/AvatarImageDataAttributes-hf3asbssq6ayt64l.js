"use client";
import { t as __exportAll } from "./rolldown-runtime-hi7ti5xiuxsegr96.js";
import { c as NOOP, n as useRenderElement } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as formatErrorMessage } from "./formatErrorMessage-gf560gwii25t61bw.js";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { n as endingStyle$1, r as startingStyle$1, t as transitionStatusMapping } from "./stateAttributesMapping-enalslka8i5zlcf8.js";
import { t as useTransitionStatus } from "./useTransitionStatus-gb2r34ip86flkiv1.js";
import { t as useOpenChangeComplete } from "./useOpenChangeComplete-eg8t9mhh8cj8y6el.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/root/AvatarRootContext.mjs
const AvatarRootContext = /*#__PURE__*/ React$1.createContext(void 0);
AvatarRootContext.displayName = "AvatarRootContext";
function useAvatarRootContext() {
	const context = React$1.useContext(AvatarRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(13, "AvatarRootContext is missing. Avatar parts must be placed within <Avatar.Root>."));
	return context;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/root/stateAttributesMapping.mjs
const avatarStateAttributesMapping = { imageLoadingStatus: () => null };
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/root/AvatarRoot.mjs
/**
* Displays a user's profile picture, initials, or fallback icon.
* Renders a `<span>` element.
*
* Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
*/
const AvatarRoot = /*#__PURE__*/ React$1.forwardRef(function AvatarRoot(componentProps, forwardedRef) {
	const { className, render, style, ...elementProps } = componentProps;
	const [imageLoadingStatus, setImageLoadingStatus] = React$1.useState("idle");
	const state = { imageLoadingStatus };
	const contextValue = React$1.useMemo(() => ({
		imageLoadingStatus,
		setImageLoadingStatus
	}), [imageLoadingStatus, setImageLoadingStatus]);
	const element = useRenderElement("span", componentProps, {
		state,
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: avatarStateAttributesMapping
	});
	return /*#__PURE__*/ jsx(AvatarRootContext.Provider, {
		value: contextValue,
		children: element
	});
});
AvatarRoot.displayName = "AvatarRoot";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/image/useImageLoadingStatus.mjs
function useImageLoadingStatus(src, { referrerPolicy, crossOrigin, sizes, srcSet }, enabled) {
	const state = React$1.useState("idle");
	const setLoadingStatus = state[1];
	useIsoLayoutEffect(() => {
		if (!enabled) return NOOP;
		if (!src && !srcSet) {
			setLoadingStatus("error");
			return NOOP;
		}
		let isMounted = true;
		const image = new window.Image();
		const updateStatus = (status) => () => {
			if (!isMounted) return;
			setLoadingStatus(status);
		};
		setLoadingStatus("loading");
		image.onload = updateStatus("loaded");
		image.onerror = updateStatus("error");
		if (referrerPolicy) image.referrerPolicy = referrerPolicy;
		image.crossOrigin = crossOrigin ?? null;
		if (sizes) image.sizes = sizes;
		if (srcSet) image.srcset = srcSet;
		if (src) image.src = src;
		if (image.complete) setLoadingStatus(image.naturalWidth > 0 ? "loaded" : "error");
		return () => {
			isMounted = false;
		};
	}, [
		enabled,
		src,
		srcSet,
		sizes,
		crossOrigin,
		referrerPolicy,
		setLoadingStatus
	]);
	return state;
}
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/image/AvatarImage.mjs
const stateAttributesMapping = {
	...avatarStateAttributesMapping,
	...transitionStatusMapping
};
/**
* The image to be displayed in the avatar.
* Renders an `<img>` element.
*
* Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
*/
const AvatarImage = /*#__PURE__*/ React$1.forwardRef(function AvatarImage(componentProps, forwardedRef) {
	const { className, render, onLoadingStatusChange: onLoadingStatusChangeProp, keepMounted = false, style, sizes, srcSet, src, ...elementProps } = componentProps;
	const { setImageLoadingStatus: setRootImageLoadingStatus } = useAvatarRootContext();
	const [imageLoadingStatus, setImageLoadingStatus] = useImageLoadingStatus(src, componentProps, !keepMounted);
	const isVisible = imageLoadingStatus === "loaded";
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(isVisible);
	const imageRef = React$1.useRef(null);
	const initialCommitRef = React$1.useRef(true);
	useIsoLayoutEffect(() => {
		if (!keepMounted) return;
		const isInitialCommit = initialCommitRef.current;
		initialCommitRef.current = false;
		const image = imageRef.current;
		if (!image) return;
		if (!image.complete) {
			setImageLoadingStatus("loading");
			return;
		}
		const status = image.naturalWidth > 0 ? "loaded" : "error";
		setImageLoadingStatus(status);
		if (status === "loaded" && isInitialCommit) setMounted(true);
	}, [
		keepMounted,
		src,
		srcSet,
		sizes,
		elementProps.crossOrigin,
		elementProps.referrerPolicy,
		render,
		setImageLoadingStatus,
		setMounted
	]);
	const renderedStatusProps = keepMounted ? {
		"data-loading": imageLoadingStatus === "loading" ? "" : void 0,
		"data-error": imageLoadingStatus === "error" ? "" : void 0,
		"aria-hidden": imageLoadingStatus !== "loaded" || void 0,
		onLoad() {
			setImageLoadingStatus("loaded");
		},
		onError() {
			setImageLoadingStatus("error");
		}
	} : void 0;
	const handleLoadingStatusChange = useStableCallback((status) => {
		onLoadingStatusChangeProp?.(status);
		setRootImageLoadingStatus(status);
	});
	useIsoLayoutEffect(() => {
		if (imageLoadingStatus !== "idle") handleLoadingStatusChange(imageLoadingStatus);
	}, [imageLoadingStatus, handleLoadingStatusChange]);
	useIsoLayoutEffect(() => {
		return () => setRootImageLoadingStatus("idle");
	}, [setRootImageLoadingStatus]);
	useOpenChangeComplete({
		enabled: !isVisible,
		open: isVisible,
		ref: imageRef,
		onComplete() {
			if (!isVisible) setMounted(false);
		}
	});
	const state = {
		imageLoadingStatus,
		transitionStatus: keepMounted && transitionStatus === "ending" ? void 0 : transitionStatus
	};
	const sourceProps = {};
	if (sizes !== void 0) sourceProps.sizes = sizes;
	if (srcSet !== void 0) sourceProps.srcSet = srcSet;
	if (src !== void 0) sourceProps.src = src;
	return useRenderElement("img", componentProps, {
		state,
		ref: [forwardedRef, imageRef],
		props: [
			renderedStatusProps,
			elementProps,
			sourceProps
		],
		stateAttributesMapping,
		enabled: keepMounted || mounted
	});
});
AvatarImage.displayName = "AvatarImage";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/fallback/AvatarFallback.mjs
/**
* Rendered when the image fails to load or when no image is provided.
* Renders a `<span>` element.
*
* Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
*/
const AvatarFallback = /*#__PURE__*/ React$1.forwardRef(function AvatarFallback(componentProps, forwardedRef) {
	const { className, render, delay = 0, style, ...elementProps } = componentProps;
	const { imageLoadingStatus } = useAvatarRootContext();
	const [delayPassed, setDelayPassed] = React$1.useState(delay === 0);
	const timeout = useTimeout();
	React$1.useEffect(() => {
		if (delay > 0) timeout.start(delay, () => setDelayPassed(true));
		else setDelayPassed(true);
		return timeout.clear;
	}, [timeout, delay]);
	return useRenderElement("span", componentProps, {
		state: { imageLoadingStatus },
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: avatarStateAttributesMapping,
		enabled: imageLoadingStatus !== "loaded" && (delay === 0 || delayPassed)
	});
});
AvatarFallback.displayName = "AvatarFallback";
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/index.parts.mjs
var index_parts_exports = /* @__PURE__ */ __exportAll({
	Fallback: () => AvatarFallback,
	Image: () => AvatarImage,
	Root: () => AvatarRoot
});
//#endregion
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/avatar/image/AvatarImageDataAttributes.mjs
var AvatarImageDataAttributes_exports = /* @__PURE__ */ __exportAll({
	endingStyle: () => endingStyle,
	error: () => error,
	loading: () => loading,
	startingStyle: () => startingStyle
});
/**
* Present while the image is loading.
*/
const loading = "data-loading";
/**
* Present when the image failed to load.
*/
const error = "data-error";
/**
* Present when the image begins animating in.
*/
const startingStyle = startingStyle$1;
/**
* Present when the image is animating out.
*/
const endingStyle = endingStyle$1;
//#endregion
export { index_parts_exports as n, AvatarImageDataAttributes_exports as t };
