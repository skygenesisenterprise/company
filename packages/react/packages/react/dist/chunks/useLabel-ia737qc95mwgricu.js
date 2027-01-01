"use client";
import { t as useStableCallback } from "./useStableCallback-oig18pyilm3bj0n4.js";
import { A as isShadowRoot, E as isHTMLElement } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { B as closest, H as getTarget, U as ownerDocument } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { t as useRegisteredLabelId } from "./useRegisteredLabelId-dd36ywd6yvbg8nje.js";
import { n as useLabelableContext } from "./LabelableContext-ixa3nhoahmj2wmej.js";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/labelable-provider/useLabel.mjs
function useLabel(params = {}) {
	const { id: idProp, render, fallbackControlId, native = false, setLabelId: setLabelIdProp, focusControl: focusControlProp, labelsFieldControl = true } = params;
	const { controlId: contextControlId, setLabelId: setContextLabelId } = useLabelableContext();
	const syncLabelId = useStableCallback((nextLabelId) => {
		if (labelsFieldControl) setContextLabelId(nextLabelId);
		setLabelIdProp?.(nextLabelId);
	});
	const id = useRegisteredLabelId({
		id: idProp,
		render
	}, syncLabelId);
	const resolvedControlId = contextControlId ?? fallbackControlId;
	function focusControl(event) {
		if (focusControlProp) {
			focusControlProp(event, resolvedControlId);
			return;
		}
		if (!resolvedControlId) return;
		const controlElement = getControlById(event.currentTarget, resolvedControlId);
		if (isHTMLElement(controlElement)) focusElementWithVisible(controlElement);
	}
	function handleInteraction(event) {
		const target = getTarget(event.nativeEvent);
		if (closest(target, "button,input,select,textarea")) return;
		if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
		if (native) return;
		focusControl(event);
	}
	return native ? {
		id,
		htmlFor: resolvedControlId,
		onMouseDown: handleInteraction
	} : {
		id,
		onClick: handleInteraction,
		onPointerDown(event) {
			event.preventDefault();
		}
	};
}
function getControlById(label, id) {
	let root = label.getRootNode();
	while (isShadowRoot(root)) {
		const element = root.getElementById(id);
		if (element) return element;
		root = root.host.getRootNode();
	}
	return ownerDocument(label).getElementById(id);
}
function focusElementWithVisible(element) {
	element.focus({ focusVisible: true });
}
//#endregion
export { getControlById as n, useLabel as r, focusElementWithVisible as t };
