"use client";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@18.3.5_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/utils/useForcedRerendering.mjs
/**
* Returns a function that forces a rerender.
*/
function useForcedRerendering() {
	return React$1.useReducer(increment, 0)[1];
}
function increment(count) {
	return count + 1;
}
//#endregion
export { useForcedRerendering as t };
