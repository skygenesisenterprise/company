"use client";
import { g as getSide, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/positioning/adaptiveOriginMiddleware.mjs
const adaptiveOrigin = {
	name: "adaptiveOrigin",
	fn({ x, y, placement, rects, elements: { floating } }) {
		const win = getWindow(floating);
		const dpr = win.devicePixelRatio || 1;
		const left = Math.round(x * dpr) / dpr;
		const top = Math.round(y * dpr) / dpr;
		const side = getSide(placement);
		const duration = (side === "left" || side === "top") && win.getComputedStyle(floating).transitionDuration;
		let data;
		if (!duration || duration === "0s") data = {
			left,
			top
		};
		else data = side === "left" ? {
			right: `calc(100% - ${left + rects.floating.width}px)`,
			top
		} : {
			left,
			bottom: `calc(100% - ${top + rects.floating.height}px)`
		};
		return {
			x: left,
			y: top,
			data
		};
	}
};
//#endregion
export { adaptiveOrigin as t };
