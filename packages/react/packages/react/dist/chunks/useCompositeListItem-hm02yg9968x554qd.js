"use client";
import { p as useRefWithInit } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { n as useCompositeListContext } from "./CompositeListContext-bnsqlr7q2j2rf74e.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
/**
* Used to register a list item and its index (DOM position) in the `CompositeList`.
*/
function useCompositeListItem(params = {}) {
	const { guess, label, metadata, textRef, index: externalIndex, list } = params;
	const contextList = useCompositeListContext();
	const { register, unregister, guessIndex } = list ?? contextList;
	let guessedIndex = -1;
	const [internalIndex, setInternalIndex] = React$1.useState(externalIndex == null && guess ? () => {
		if (guessedIndex === -1) guessedIndex = guessIndex();
		return guessedIndex;
	} : -1);
	const index = externalIndex ?? internalIndex;
	const handle = useRefWithInit(() => createHandle(internalIndex, setInternalIndex)).current;
	return {
		ref: React$1.useCallback((node) => {
			if (handle.element) unregister(handle.element);
			handle.element = node;
			if (node) register(node, {
				metadata: metadata ?? null,
				index: externalIndex ?? null,
				label,
				textRef,
				setIndex: handle.setIndex
			});
		}, [
			externalIndex,
			register,
			unregister,
			metadata,
			label,
			textRef,
			handle
		]),
		index
	};
}
function createHandle(initialIndex, setInternalIndex) {
	const handle = {
		element: null,
		index: initialIndex,
		setIndex(index) {
			if (handle.index !== index) {
				handle.index = index;
				setInternalIndex(index);
			}
		}
	};
	return handle;
}
//#endregion
export { useCompositeListItem as t };
