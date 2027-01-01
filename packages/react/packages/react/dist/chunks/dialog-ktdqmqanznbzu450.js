"use client";
import { t as cn } from "./vendor-styling-e6izm8s9u89d5gua.js";
import { t as resolveVariant } from "./resolve-variant-l6x5ksfrjtu4m66l.js";
import { n as usePortalContainer } from "./portal-provider-eveknxf26oudn7pp.js";
import { r as DialogPortal } from "./useRenderDialogRoot-ml14ha4exj77tuak.js";
import { r as DialogBackdrop, t as DialogPopup } from "./DialogPopup-l9evumkfidr07nus.js";
import { i as DialogClose$1, n as DialogTitle$1, r as DialogDescription$1, t as DialogTrigger$1 } from "./DialogTrigger-o2dgopi1s3071rp6.js";
import { t as DialogRoot$1 } from "./DialogRoot-l65q21e5ba94tlg5.js";
import { n as AlertDialogRoot, t as AlertDialogTrigger } from "./AlertDialogTrigger-cz822ms2wuq5uv8x.js";
import { t as LayerCard } from "./layer-card-iln3guf82b25m8pq.js";
import { createContext, useContext } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/dialog/dialog.tsx
/** Dialog size variant definitions mapping sizes to their minimum widths. */
const KUMO_DIALOG_VARIANTS = {
	size: {
		base: {
			classes: "sm:w-96",
			description: "Default dialog width (384px)"
		},
		sm: {
			classes: "sm:w-72",
			description: "Small dialog for simple confirmations (288px)"
		},
		lg: {
			classes: "sm:w-[32rem]",
			description: "Large dialog for complex content (512px)"
		},
		xl: {
			classes: "sm:w-[48rem]",
			description: "Extra large dialog for detailed views (768px)"
		}
	},
	role: {
		dialog: {
			classes: "",
			description: "Standard dialog for general-purpose modals"
		},
		alertdialog: {
			classes: "",
			description: "Alert dialog for confirmation flows requiring explicit user acknowledgment"
		}
	}
};
const KUMO_DIALOG_DEFAULT_VARIANTS = {
	size: "base",
	role: "dialog"
};
const DialogRoleContext = createContext("dialog");
function useDialogRole() {
	return useContext(DialogRoleContext);
}
function dialogVariants({ size = KUMO_DIALOG_DEFAULT_VARIANTS.size } = {}) {
	return cn("shadow-m ring ring-company-line fixed top-8 left-1/2 sm:top-16 w-full max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-6rem)] -translate-x-1/2 overflow-x-hidden overflow-y-auto overscroll-contain *:shrink-0 rounded-xl bg-company-base text-company-default duration-150 data-ending-style:scale-90 data-ending-style:opacity-0 data-starting-style:scale-90 data-starting-style:opacity-0", resolveVariant(KUMO_DIALOG_VARIANTS.size, size, KUMO_DIALOG_DEFAULT_VARIANTS.size).classes);
}
/**
* Modal dialog overlay with backdrop. Compound component with `Dialog.Root`,
* `Dialog.Trigger`, `Dialog.Title`, `Dialog.Description`, and `Dialog.Close`.
*
* @example
* ```tsx
* <Dialog.Root>
*   <Dialog.Trigger render={(p) => <Button {...p}>Delete</Button>} />
*   <Dialog className="p-8">
*     <Dialog.Title>Delete Item</Dialog.Title>
*     <Dialog.Description>This action cannot be undone.</Dialog.Description>
*     <Dialog.Close render={(p) => <Button variant="destructive" {...p}>Delete</Button>} />
*   </Dialog>
* </Dialog.Root>
* ```
*
* @example Alert Dialog for destructive actions
* ```tsx
* <Dialog.Root role="alertdialog">
*   <Dialog.Trigger render={(p) => <Button variant="destructive" {...p}>Delete Project</Button>} />
*   <Dialog className="p-8">
*     <Dialog.Title>Delete Project?</Dialog.Title>
*     <Dialog.Description>This action cannot be undone.</Dialog.Description>
*     <Dialog.Close render={(p) => <Button variant="secondary" {...p}>Cancel</Button>} />
*     <Dialog.Close render={(p) => <Button variant="destructive" {...p}>Delete</Button>} />
*   </Dialog>
* </Dialog.Root>
* ```
*/
function DialogContent({ className, children, style, size = KUMO_DIALOG_DEFAULT_VARIANTS.size, container: containerProp }) {
	const role = useDialogRole();
	const contextContainer = usePortalContainer();
	return /* @__PURE__ */ jsxs(role === "alertdialog" ? DialogPortal : DialogPortal, {
		container: containerProp ?? contextContainer ?? void 0,
		children: [/* @__PURE__ */ jsx(role === "alertdialog" ? DialogBackdrop : DialogBackdrop, { className: "fixed inset-0 bg-company-recessed opacity-80 transition-all duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" }), /* @__PURE__ */ jsx(LayerCard, {
			render: /* @__PURE__ */ jsx(role === "alertdialog" ? DialogPopup : DialogPopup, {}),
			className: cn(dialogVariants({ size }), className),
			style: {
				transitionProperty: "scale, opacity",
				transitionTimingFunction: "var(--default-transition-timing-function)",
				"--tw-shadow": "var(--shadow-company-overlay)",
				...style
			},
			children
		})]
	});
}
function DialogRoot(props) {
	if (props.role === "alertdialog") {
		const { children, role, ...rootProps } = props;
		return /* @__PURE__ */ jsx(DialogRoleContext.Provider, {
			value: role,
			children: /* @__PURE__ */ jsx(AlertDialogRoot, {
				...rootProps,
				children
			})
		});
	}
	const { children, role = KUMO_DIALOG_DEFAULT_VARIANTS.role, ...rootProps } = props;
	return /* @__PURE__ */ jsx(DialogRoleContext.Provider, {
		value: role,
		children: /* @__PURE__ */ jsx(DialogRoot$1, {
			...rootProps,
			children
		})
	});
}
DialogRoot.displayName = "Dialog.Root";
function DialogTrigger({ children, ...props }) {
	if (useDialogRole() === "alertdialog") return /* @__PURE__ */ jsx(AlertDialogTrigger, {
		"data-company-component": "Dialog",
		"data-company-part": "trigger",
		...props,
		children
	});
	return /* @__PURE__ */ jsx(DialogTrigger$1, {
		"data-company-component": "Dialog",
		"data-company-part": "trigger",
		...props,
		children
	});
}
DialogTrigger.displayName = "Dialog.Trigger";
function DialogTitle({ className, ...props }) {
	const BaseTitle = useDialogRole() === "alertdialog" ? DialogTitle$1 : DialogTitle$1;
	return /* @__PURE__ */ jsx(BaseTitle, {
		className,
		...props
	});
}
DialogTitle.displayName = "Dialog.Title";
function DialogDescription({ className, ...props }) {
	const BaseDescription = useDialogRole() === "alertdialog" ? DialogDescription$1 : DialogDescription$1;
	return /* @__PURE__ */ jsx(BaseDescription, {
		className,
		...props
	});
}
DialogDescription.displayName = "Dialog.Description";
function DialogClose({ children, ...props }) {
	const BaseClose = useDialogRole() === "alertdialog" ? DialogClose$1 : DialogClose$1;
	return /* @__PURE__ */ jsx(BaseClose, {
		"data-company-component": "Dialog",
		"data-company-part": "close",
		...props,
		children
	});
}
DialogClose.displayName = "Dialog.Close";
const Dialog = Object.assign(DialogContent, {
	Root: DialogRoot,
	Trigger: DialogTrigger,
	Title: DialogTitle,
	Description: DialogDescription,
	Close: DialogClose
});
//#endregion
export { DialogTitle as a, DialogRoot as i, DialogClose as n, DialogTrigger as o, DialogDescription as r, Dialog as t };
