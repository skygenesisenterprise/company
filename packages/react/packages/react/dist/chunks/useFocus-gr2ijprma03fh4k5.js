"use client";
import { t as addEventListener } from "./addEventListener-ji7cbc3ikrchq4oo.js";
import { E as isHTMLElement, T as isElement, w as getWindow } from "./vendor-floating-ui-o3astp8dkvj2rxwt.js";
import { H as getTarget, P as webkit, R as mac, U as ownerDocument, V as contains, z as activeElement } from "./vendor-utils-o2hmbljbd7q3eboo.js";
import { t as mergeCleanups } from "./mergeCleanups-krc2kpwtm4pci3mu.js";
import { n as useTimeout } from "./useTimeout-gts3c1mh43lb7u0x.js";
import { L as createChangeEventDetails, M as triggerFocus } from "./reason-parts-obo7xu8zj57hocn5.js";
import { x as createAttribute } from "./PopupTree-dmkkjk0jf5miyztl.js";
import { c as isTypeableElement, l as matchesFocusVisible, o as isTargetInsideEnabledTrigger } from "./element-k80ketbe1h0qw4wf.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/popups/interactions/useFocus.mjs
const isMacSafari = mac && webkit;
/**
* Opens the floating element while the reference element has focus, like CSS
* `:focus`.
* @see https://floating-ui.com/docs/useFocus
*/
function useFocus(store, props = {}) {
	const { enabled = true, delay } = props;
	const storeContext = store.context;
	const { events } = storeContext;
	const blockFocusRef = React$1.useRef(false);
	const blockedReferenceRef = React$1.useRef(null);
	const keyboardModalityRef = React$1.useRef(true);
	const timeout = useTimeout();
	React$1.useEffect(() => {
		const domReference = store.select("anchorElement");
		if (!enabled) return;
		const win = getWindow(domReference);
		function onBlur() {
			const currentDomReference = store.select("anchorElement");
			if (!store.select("open") && isHTMLElement(currentDomReference) && currentDomReference === activeElement(ownerDocument(currentDomReference))) {
				blockFocusRef.current = true;
				blockedReferenceRef.current = currentDomReference;
			}
		}
		function onKeyDown() {
			keyboardModalityRef.current = true;
		}
		function onPointerDown() {
			keyboardModalityRef.current = false;
		}
		return mergeCleanups(addEventListener(win, "blur", onBlur), isMacSafari && addEventListener(win, "keydown", onKeyDown, true), isMacSafari && addEventListener(win, "pointerdown", onPointerDown, true));
	}, [store, enabled]);
	React$1.useEffect(() => {
		if (!enabled) return;
		function onOpenChangeLocal(details) {
			if (details.reason === "trigger-press" || details.reason === "escape-key") {
				const referenceElement = store.select("anchorElement");
				if (isElement(referenceElement)) {
					blockedReferenceRef.current = referenceElement;
					blockFocusRef.current = true;
				}
			}
		}
		events.on("openChange", onOpenChangeLocal);
		return () => {
			events.off("openChange", onOpenChangeLocal);
		};
	}, [
		events,
		enabled,
		store
	]);
	const reference = React$1.useMemo(() => {
		function resetBlockedFocus() {
			blockFocusRef.current = false;
			blockedReferenceRef.current = null;
		}
		return {
			onMouseLeave() {
				resetBlockedFocus();
			},
			onFocus(event) {
				const focusTarget = event.currentTarget;
				if (blockFocusRef.current) {
					if (blockedReferenceRef.current === focusTarget) return;
					resetBlockedFocus();
				}
				const target = getTarget(event.nativeEvent);
				if (isElement(target)) {
					if (isMacSafari && !event.relatedTarget) {
						if (!keyboardModalityRef.current && !isTypeableElement(target)) return;
					} else if (!matchesFocusVisible(target)) return;
				}
				const movedFromOtherEnabledTrigger = isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements);
				const { nativeEvent, currentTarget } = event;
				if (store.select("open") && movedFromOtherEnabledTrigger || !delay) {
					store.setOpen(true, createChangeEventDetails(triggerFocus, nativeEvent, currentTarget));
					return;
				}
				timeout.start(delay, () => {
					if (blockFocusRef.current) return;
					store.setOpen(true, createChangeEventDetails(triggerFocus, nativeEvent, currentTarget));
				});
			},
			onBlur(event) {
				resetBlockedFocus();
				const relatedTarget = event.relatedTarget;
				const nativeEvent = event.nativeEvent;
				const movedToFocusGuard = isElement(relatedTarget) && relatedTarget.hasAttribute(createAttribute("focus-guard")) && relatedTarget.getAttribute("data-type") === "outside";
				timeout.start(0, () => {
					const domReference = store.select("anchorElement");
					const activeEl = activeElement(ownerDocument(domReference));
					if (!relatedTarget && activeEl === domReference) return;
					if (contains(storeContext.positioning?.refs.floating.current, activeEl) || contains(domReference, activeEl) || movedToFocusGuard) return;
					if (isTargetInsideEnabledTrigger(relatedTarget ?? activeEl, store.context.triggerElements)) return;
					store.setOpen(false, createChangeEventDetails(triggerFocus, nativeEvent));
				});
			}
		};
	}, [
		storeContext,
		delay,
		store,
		timeout
	]);
	return React$1.useMemo(() => enabled ? { reference } : {}, [enabled, reference]);
}
//#endregion
export { useFocus as t };
