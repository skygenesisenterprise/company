"use client";
import { n as useIsoLayoutEffect } from "./safeReact-4jejpc7s0trdhdzo.js";
import { t as useBaseUiId } from "./useBaseUiId-girvlxcbx61cy5r5.js";
import { t as resolveRenderedId } from "./resolveRenderedId-egds846thz46m55u.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function useRegisteredLabelId(props, setLabelId) {
	const defaultId = useBaseUiId(props.id);
	const id = resolveRenderedId(props, defaultId) || void 0;
	useIsoLayoutEffect(() => {
		if (id === void 0) return;
		setLabelId(id);
		return () => {
			setLabelId((currentId) => currentId === id ? void 0 : currentId);
		};
	}, [id, setLabelId]);
	return id;
}
//#endregion
export { useRegisteredLabelId as t };
