"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { t as resolveVariant } from "./resolve-variant-l6x5ksfrjtu4m66l.js";
import { a as TooltipTrigger, c as TooltipRoot, i as TooltipPortal, n as TooltipPositioner, t as TooltipPopup } from "./TooltipPopup-cw8mu2xm5vqrmv0b.js";
import { t as TooltipProvider } from "./TooltipProvider-i2j4jkkl6c4v9tdk.js";
import { t as Button } from "./button-c7pt8xhn06prvlti.js";
import { a as ToastDescription, c as ToastRoot, f as ToastViewport, m as ToastProvider, n as useToastManager, r as ToastPositioner, t as createToastManager } from "./createToastManager-juhf3lez1hhop7n9.js";
import { r as inputVariants } from "./input-otbynstx8z4nvsxl.js";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { CheckIcon, CopyIcon, EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
//#region src/components/clipboard-text/clipboard-text.tsx
const clipboardToastManager = createToastManager();
const COPIED_FEEDBACK_MS = 1500;
/** ClipboardText size variant definitions mapping sizes to their Tailwind classes. */
const KUMO_CLIPBOARD_TEXT_VARIANTS = { size: {
	sm: {
		classes: "text-xs",
		buttonSize: "sm",
		description: "Small clipboard text for compact UIs"
	},
	base: {
		classes: "text-sm",
		buttonSize: "base",
		description: "Default clipboard text size"
	},
	lg: {
		classes: "text-sm",
		buttonSize: "lg",
		description: "Large clipboard text for prominent display"
	}
} };
const KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS = { size: "lg" };
const clipboardTextAnimations = { slide: {
	initial: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 translate-y-full",
	animate: "translate-y-0 opacity-100",
	end: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 -translate-y-full"
} };
function clipboardTextVariants({ size = KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size } = {}) {
	return cn("flex items-center gap-0 overflow-hidden bg-notploy-base px-0 font-mono", resolveVariant(KUMO_CLIPBOARD_TEXT_VARIANTS.size, size, KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size).classes);
}
/**
* Anchored toasts viewport - renders "Copied" toasts anchored to buttons
*/
function AnchoredToasts() {
	const { toasts } = useToastManager();
	return /* @__PURE__ */ jsx(ToastViewport, {
		className: "pointer-events-none fixed inset-0 isolate",
		children: toasts.map((toast) => {
			const updateKey = toast.updateKey ?? 0;
			return /* @__PURE__ */ jsx(ToastPositioner, {
				toast,
				className: "absolute",
				children: /* @__PURE__ */ jsx(ToastRoot, {
					toast,
					className: cn("flex origin-[var(--transform-origin)] flex-col rounded-md bg-notploy-base px-3 py-1.5 font-sans text-xs text-notploy-default", "shadow-lg outline outline-notploy-line", updateKey > 0 && "notploy-animate-clipboard-toast-bump"),
					children: /* @__PURE__ */ jsx(ToastDescription, {})
				}, updateKey)
			}, toast.id);
		})
	});
}
/**
* Internal wrapper that provides Toast context when tooltip is enabled.
*/
function TooltipWrapper({ children }) {
	return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs(ToastProvider, {
		toastManager: clipboardToastManager,
		children: [/* @__PURE__ */ jsx(AnchoredToasts, {}), children]
	}) });
}
/**
* Read-only text field with a one-click copy-to-clipboard button.
*
* @example
* ```tsx
* <ClipboardText text="0c239dd2" />
* ```
*/
const ClipboardText = forwardRef(({ text, textToCopy, masked = false, className, size = KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size, onCopy, tooltip, labels: { copyAction = "Copy to clipboard", revealAction = "Reveal value", hideAction = "Hide value" } = {} }, ref) => {
	const [copied, setCopied] = useState(false);
	const [revealed, setRevealed] = useState(false);
	const buttonRef = useRef(null);
	const resetTimeoutRef = useRef(null);
	const toastIdRef = useRef(null);
	const sizeConfig = resolveVariant(KUMO_CLIPBOARD_TEXT_VARIANTS.size, size, KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size);
	const { text: tooltipText = "Copy", copiedText = "Copied", side: tooltipSide = "top" } = tooltip ?? {};
	useEffect(() => {
		return () => {
			if (resetTimeoutRef.current !== null) clearTimeout(resetTimeoutRef.current);
		};
	}, []);
	const scheduleCopiedReset = useCallback(() => {
		if (resetTimeoutRef.current !== null) clearTimeout(resetTimeoutRef.current);
		resetTimeoutRef.current = setTimeout(() => {
			setCopied(false);
			resetTimeoutRef.current = null;
		}, COPIED_FEEDBACK_MS);
	}, []);
	const copyToClipboard = useCallback(async () => {
		try {
			if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") await navigator.clipboard.writeText(textToCopy ?? text);
			else if (typeof document !== "undefined") {
				const textarea = document.createElement("textarea");
				textarea.value = textToCopy ?? text;
				textarea.setAttribute("readonly", "");
				textarea.style.position = "absolute";
				textarea.style.left = "-9999px";
				document.body.appendChild(textarea);
				const selection = document.getSelection();
				const previousRange = selection?.rangeCount ? selection.getRangeAt(0) : null;
				textarea.select();
				try {
					document.execCommand("copy");
				} finally {
					document.body.removeChild(textarea);
					if (previousRange) {
						selection?.removeAllRanges();
						selection?.addRange(previousRange);
					}
				}
			}
			setCopied(true);
			if (tooltip) toastIdRef.current = clipboardToastManager.add({
				id: toastIdRef.current ?? void 0,
				description: copiedText,
				positionerProps: {
					anchor: buttonRef.current,
					side: tooltipSide,
					sideOffset: 8
				},
				timeout: COPIED_FEEDBACK_MS,
				onClose() {
					toastIdRef.current = null;
					setCopied(false);
				}
			});
			else scheduleCopiedReset();
			onCopy?.();
		} catch (error) {
			console.warn("Clipboard copy failed", error);
		}
	}, [
		text,
		textToCopy,
		onCopy,
		tooltip,
		copiedText,
		tooltipSide,
		scheduleCopiedReset
	]);
	const copyButton = /* @__PURE__ */ jsxs(Button, {
		ref: buttonRef,
		size: sizeConfig.buttonSize,
		variant: "ghost",
		className: cn("relative isolate overflow-hidden rounded-l-none rounded-r-[inherit] border-l! border-notploy-line! px-3 transition-all duration-200", "focus:ring-notploy-focus/50 focus:ring-inset", "focus-visible:ring-2 focus-visible:ring-notploy-brand focus-visible:ring-inset"),
		onClick: copyToClipboard,
		"aria-label": copyAction,
		children: [/* @__PURE__ */ jsx("span", {
			className: cn("flex items-center gap-1 transition-all duration-200", copied ? clipboardTextAnimations.slide.animate : clipboardTextAnimations.slide.initial),
			children: /* @__PURE__ */ jsx(CheckIcon, {})
		}), /* @__PURE__ */ jsx("span", {
			className: cn("flex items-center justify-center transition-all duration-200", copied ? clipboardTextAnimations.slide.end : clipboardTextAnimations.slide.animate),
			children: /* @__PURE__ */ jsx(CopyIcon, {})
		})]
	});
	const visibilityButton = masked ? /* @__PURE__ */ jsx(Button, {
		size: sizeConfig.buttonSize,
		variant: "ghost",
		className: cn("rounded-none border-l! border-notploy-line! px-3", "focus:ring-notploy-focus/50 focus:ring-inset", "focus-visible:ring-2 focus-visible:ring-notploy-brand focus-visible:ring-inset"),
		onClick: () => setRevealed((value) => !value),
		"aria-label": revealed ? hideAction : revealAction,
		"aria-pressed": revealed,
		children: revealed ? /* @__PURE__ */ jsx(EyeSlashIcon, {}) : /* @__PURE__ */ jsx(EyeIcon, {})
	}) : null;
	return /* @__PURE__ */ jsxs("div", {
		ref,
		className: cn(inputVariants({ size: sizeConfig.buttonSize }), clipboardTextVariants({ size }), className),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "grow truncate ps-4 pe-2",
				children: masked && !revealed ? "••••••••" : text
			}),
			visibilityButton,
			tooltip ? /* @__PURE__ */ jsx(TooltipWrapper, { children: /* @__PURE__ */ jsxs(TooltipRoot, {
				disabled: copied,
				onOpenChange: (open, eventDetails) => {
					if (eventDetails.reason === "trigger-press") eventDetails.cancel();
				},
				children: [/* @__PURE__ */ jsx(TooltipTrigger, { render: copyButton }), /* @__PURE__ */ jsx(TooltipPortal, { children: /* @__PURE__ */ jsx(TooltipPositioner, {
					side: tooltipSide,
					sideOffset: 8,
					children: /* @__PURE__ */ jsx(TooltipPopup, {
						className: cn("flex origin-[var(--transform-origin)] flex-col rounded-md bg-notploy-base px-3 py-1.5 text-xs text-notploy-default", "shadow-md outline outline-notploy-line"),
						children: tooltipText
					})
				}) })]
			}) }) : copyButton,
			/* @__PURE__ */ jsx("span", {
				className: "sr-only",
				"aria-live": "polite",
				children: copied ? copiedText : ""
			})
		]
	});
});
ClipboardText.displayName = "ClipboardText";
//#endregion
export { ClipboardText as t };
