"use client";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@18.3.5_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/utils/usePreviousValue.mjs
/**
* Returns a previous value of its argument.
* @param value Current value.
* @returns Previous value, or null if there is no previous value.
*/
function usePreviousValue(value) {
	const [state, setState] = React$1.useState({
		current: value,
		previous: null
	});
	if (!Object.is(value, state.current)) setState({
		current: value,
		previous: state.current
	});
	return state.previous;
}
//#endregion
export { usePreviousValue as t };
