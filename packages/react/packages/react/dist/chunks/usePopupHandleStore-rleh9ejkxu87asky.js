"use client";
import { c as NOOP } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import * as React$1 from "react";
import { useSyncExternalStore as useSyncExternalStore$1 } from "use-sync-external-store/shim";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
/**
* Reads the store currently exposed by a popup handle and subscribes to store-pointer changes.
* Detached triggers use this to follow a handle as a root attaches or detaches: while no root is
* attached, the handle exposes its fallback store; once a root attaches, subscribers re-render and
* read from the live root store.
*
* Returns `undefined` when no handle is provided so callers can fall back to their root context.
*
* @param handle The popup handle to read from, or `undefined` when the trigger is not handle-bound.
*/
function usePopupHandleStore(handle) {
	const subscribe = React$1.useCallback((listener) => {
		if (handle === void 0) return NOOP;
		return handle.subscribeStore(listener);
	}, [handle]);
	const getSnapshot = React$1.useCallback(() => {
		return handle === void 0 ? void 0 : handle.store;
	}, [handle]);
	return useSyncExternalStore$1(subscribe, getSnapshot, () => handle?.serverStore);
}
//#endregion
export { usePopupHandleStore as t };
