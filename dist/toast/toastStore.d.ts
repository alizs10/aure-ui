import { type ReactNode } from "react";
export type ToastStatus = "entering" | "front" | "pushing-back" | "back" | "pulling-front" | "exiting";
export interface ToastAction {
    label: string;
    onClick: () => void;
}
export interface ToastOptions {
    action?: ToastAction;
    duration?: number;
    id?: string;
}
export interface Toast {
    id: string;
    icon?: ReactNode;
    message: string;
    status: ToastStatus;
    action?: ToastAction;
    duration?: number;
}
export declare function addToast(message: string, icon?: ReactNode, options?: ToastOptions): string;
export declare function exitToast(id: string): void;
/**
 * Zero-dependency React hook subscribing to the active toast queue.
 */
export declare function useToasts(): Toast[];
export declare const toast: ((message: string, icon?: ReactNode, options?: ToastOptions) => string) & {
    success: (message: string, options?: ToastOptions) => string;
    error: (message: string, options?: ToastOptions) => string;
    info: (message: string, options?: ToastOptions) => string;
    warning: (message: string, options?: ToastOptions) => string;
    loading: (message: string, options?: ToastOptions) => string;
    dismiss: (id?: string) => void;
    promise: <T>(promise: Promise<T>, msgs: {
        loading: string;
        success: string | ((data: T) => string);
        error: string | ((err: unknown) => string);
    }, options?: ToastOptions) => Promise<T>;
};
//# sourceMappingURL=toastStore.d.ts.map