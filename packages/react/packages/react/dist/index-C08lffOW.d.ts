import { n as ButtonProps } from "./button-CkWD-K35.js";
import "./index-CWylyL8R.js";
import { n as PortalContainer } from "./portal-provider-BAqPpq_a.js";
import React from "react";
import { Toast, ToastManagerAddOptions, ToastManagerUpdateOptions, ToastObject } from "@base-ui/react/toast";
//#region src/components/toast/toast.d.ts
/**
 * Toast styling configuration for Figma plugin consumption.
 * Toast has no user-facing variants but documents the styling structure.
 */
declare const KUMO_TOAST_VARIANTS: {
  readonly root: {
    readonly classes: "rounded-lg border border-company-fill bg-company-control p-4 shadow-lg text-company-default";
    readonly description: "Toast container with background, border, and shadow";
  };
  readonly title: {
    readonly classes: "text-[0.975rem] leading-5 font-medium text-company-default";
    readonly description: "Toast title with primary text color";
  };
  readonly description: {
    readonly classes: "text-[0.925rem] leading-5 text-company-subtle";
    readonly description: "Toast description with muted text color";
  };
  readonly close: {
    readonly classes: "absolute top-2 right-2 size-5 rounded text-company-subtle hover:bg-current/15";
    readonly description: "Button-based close control with variant-aware hover tint";
  };
  readonly variant: {
    readonly default: {
      readonly classes: "border-company-fill bg-company-base";
      readonly description: "Default toast style";
    };
    readonly success: {
      readonly classes: "ring-[0.3px] ring-company-success bg-company-base [&_[data-toast-icon]]:text-company-success [&_[data-toast-title]]:text-company-success";
      readonly description: "Success toast for confirmations and positive outcomes";
      readonly icon: import("@phosphor-icons/react").Icon;
    };
    readonly error: {
      readonly classes: "ring-[0.3px] ring-company-danger bg-company-base [&_[data-toast-icon]]:text-company-danger [&_[data-toast-title]]:text-company-danger";
      readonly description: "Error toast for critical issues";
      readonly icon: import("@phosphor-icons/react").Icon;
    };
    readonly warning: {
      readonly classes: "ring-[0.3px] ring-company-warning bg-company-base [&_[data-toast-icon]]:text-company-warning [&_[data-toast-title]]:text-company-warning";
      readonly description: "Warning toast for cautionary messages";
      readonly icon: import("@phosphor-icons/react").Icon;
    };
    readonly info: {
      readonly classes: "ring-[0.3px] ring-company-info bg-company-control [&_[data-toast-icon]]:text-company-info [&_[data-toast-title]]:text-company-info";
      readonly description: "Info toast for neutral informational messages";
      readonly icon: import("@phosphor-icons/react").Icon;
    };
  };
};
type KumoToastVariant = keyof typeof KUMO_TOAST_VARIANTS.variant;
interface KumoToastVariantsProps {
  variant?: KumoToastVariant;
}
/**
 * Toasty component props.
 *
 * Wrap your app with `<Toasty>` to enable toast notifications.
 * Use `Toast.useToastManager().notify(…)` to create toasts.
 *
 * @example
 * ```tsx
 * // 1. Wrap your app
 * <Toasty>
 *   <App />
 * </Toasty>
 *
 * // 2. Show a toast from any child component
 * const toasts = Toast.useToastManager();
 * toasts.notify({ title: "Saved", description: "Changes saved successfully." });
 * ```
 *
 * @example Dispatching toasts from non-React-component code
 * ```tsx
 * // 1. Create a manager at module scope
 * import { createKumoToastManager } from "@company/kumo";
 * export const appToastManager = createKumoToastManager();
 *
 * // 2. Pass it to <Toasty>
 * <Toasty toastManager={appToastManager}>
 *   <App />
 * </Toasty>
 *
 * // 3. Dispatch from anywhere — timers, callbacks, query-cache listeners
 * appToastManager.add({ title: "Saved" });
 * ```
 */
interface ToastyProps extends KumoToastVariantsProps {
  /** Application content. Toasts render via a portal above this. */
  children: React.ReactNode;
  /**
   * Container element for the portal. Use this to render toasts inside
   * a Shadow DOM or custom container. Overrides `KumoPortalProvider` context.
   * @default document.body (or KumoPortalProvider container if set)
   */
  container?: PortalContainer;
  /**
   * Optional toast manager created by `createKumoToastManager()`. When
   * provided, allows code outside the React tree (timers, module-load
   * callbacks, query-cache listeners) to dispatch toasts via the same
   * dedupe-aware manager that `useKumoToastManager()` returns inside the
   * tree.
   *
   * Forwarded to the underlying `@base-ui/react/toast` `Toast.Provider`
   * `toastManager` prop — see
   * https://base-ui.com/react/components/toast for the upstream primitive.
   */
  toastManager?: ReturnType<typeof createKumoToastManager>;
}
type KumoToastOptionsBase = {
  variant?: KumoToastVariant;
  content?: React.ReactNode;
  actions?: Array<ButtonProps>;
  bump?: boolean;
};
type KumoToastOptions<Data extends object> = ToastObject<Data> & KumoToastOptionsBase;
type KumoToastManagerAddOptions<Data extends object> = ToastManagerAddOptions<Data> & KumoToastOptionsBase;
type KumoToastManagerUpdateOptions<Data extends object> = ToastManagerUpdateOptions<Data> & KumoToastOptionsBase;
declare const useKumoToastManager: () => {
  toasts: Array<KumoToastOptions<any>>;
  add: (<T extends any = any>(options: ToastManagerAddOptions<T>) => string) & ((options: KumoToastManagerAddOptions<any>) => any);
  close: (toastId?: string) => void;
  update: (<T extends any = any>(toastId: string, options: ToastManagerUpdateOptions<T> | ((prevToast: ToastObject<T>) => ToastManagerUpdateOptions<T>)) => void) & ((id: string, options: KumoToastManagerUpdateOptions<any> | ((prevToast: KumoToastOptions<any>) => KumoToastManagerUpdateOptions<any>)) => any);
  promise: (<Value, T extends any = any>(promise: Promise<Value>, options: import("@base-ui/react").ToastManagerPromiseOptions<Value, T>) => Promise<Value>) & (<T>(promise: Promise<T>, options: {
    loading: KumoToastManagerAddOptions<any>;
    success: KumoToastManagerAddOptions<any> | ((data: T) => KumoToastManagerAddOptions<any>);
    error: KumoToastManagerAddOptions<any> | ((error: Error) => KumoToastManagerAddOptions<any>);
  }) => any);
};
declare const createKumoToastManager: () => import("@base-ui/react").ToastManager<any> & {
  add: (options: KumoToastManagerAddOptions<any>) => any;
  update: (id: string, options: KumoToastManagerUpdateOptions<any> | ((prevToast: KumoToastOptions<any>) => KumoToastManagerUpdateOptions<any>)) => any;
  promise: <T>(promise: Promise<T>, options: {
    loading: KumoToastManagerAddOptions<any>;
    success: KumoToastManagerAddOptions<any> | ((data: T) => KumoToastManagerAddOptions<any>);
    error: KumoToastManagerAddOptions<any> | ((error: Error) => KumoToastManagerAddOptions<any>);
  }) => any;
};
/**
 * Toasty — toast notification provider and viewport.
 *
 * Renders a `Toast.Provider` with a fixed-position viewport in the bottom-right corner.
 * Toasts stack with smooth enter/exit animations, swipe-to-dismiss, and expand-on-hover.
 *
 * Built on `@base-ui/react/toast`.
 *
 * @example
 * ```tsx
 * <Toasty>
 *   <App />
 * </Toasty>
 * ```
 */
declare function Toasty({ children, container: containerProp, toastManager }: ToastyProps): import("react/jsx-runtime").JSX.Element;
/** Alias for Toasty — provided for discoverability when migrating from other libraries */
declare const ToastProvider: typeof Toasty;
//#endregion
export { Toasty as a, ToastProvider as i, KumoToastManagerAddOptions as n, createKumoToastManager as o, KumoToastOptions as r, useKumoToastManager as s, Toast as t };