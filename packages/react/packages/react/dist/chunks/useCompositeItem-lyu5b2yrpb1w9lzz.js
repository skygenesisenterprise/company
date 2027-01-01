"use client";
import { f as useMergedRefs } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import { v as isElementDisabled } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { n as useCompositeRootContext } from "./CompositeRootContext-olylki2uudb5vb7c.js";
import { t as useCompositeListItem } from "./useCompositeListItem-hm02yg9968x554qd.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function useCompositeItem(params = {}) {
	const { highlightItemOnHover, highlightedIndex, onHighlightedIndexChange } = useCompositeRootContext();
	const { ref, index } = useCompositeListItem(params);
	const isHighlighted = highlightedIndex === index;
	const itemRef = React$1.useRef(null);
	const mergedRef = useMergedRefs(ref, itemRef);
	return {
		compositeProps: {
			tabIndex: isHighlighted ? 0 : -1,
			onFocus() {
				onHighlightedIndexChange(index);
			},
			onMouseMove() {
				const item = itemRef.current;
				if (!highlightItemOnHover || !item) return;
				if (!isHighlighted && !isElementDisabled(item)) item.focus();
			}
		},
		compositeRef: mergedRef,
		index
	};
}
//#endregion
export { useCompositeItem as t };
