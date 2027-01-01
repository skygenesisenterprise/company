"use client";
import { h as ReactStore } from "./FloatingPortal-fdj3q1055w3n1njr.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/NullStore.mjs
/**
* An inert popup `ReactStore` whose state and context are frozen and whose mutators (including
* `setOpen`) are no-ops.
*
* Used as a fallback store while detached from the component root; context values may still hold
* mutable refs or maps.
*/
var NullStore = class extends ReactStore {
	constructor(state, context, selectors) {
		super(Object.freeze(state), Object.freeze(context), selectors);
	}
	setOpen() {}
	setState(_newState) {}
	update(_changes) {}
	set(_key, _value) {}
	notifyAll() {}
};
//#endregion
export { NullStore as t };
